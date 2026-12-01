#!/usr/bin/env python3
"""CI anonymity and maintainer/contributor separation tests.

- Forbidden personal/brand strings are NEVER hardcoded in this file; they are supplied
  via the ANONYMITY_FORBIDDEN_STRINGS environment variable (comma-separated) from a
  GitHub Actions repository variable or secret.
- Always verifies that web/data/maintainers.json is valid, that no maintainer account
  appears as a clickable GitHub profile link in web/ (outside repo URLs), and that
  build_community.py excludes maintainers from the public leaderboard.
"""
from __future__ import annotations

import json
import os
import pathlib
import re
import sys
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
WEB = ROOT / "web"
sys.path.insert(0, str(ROOT / "tools"))
sys.path.insert(0, str(ROOT / "scripts"))

import build_community as bc  # noqa: E402
import submission_lib as sl  # noqa: E402

REPO_URL_RE = re.compile(
    r"https?://(?:raw\.githubusercontent\.com|github\.com)/[^/\s\"'<>)]+/unsolved-science[^\s\"'<>)]*",
    re.IGNORECASE,
)
TEXT_SUFFIXES = {".html", ".js", ".css", ".json", ".txt", ".xml", ".md", ""}


class AnonymityGuardTests(unittest.TestCase):
    def test_maintainers_json_exists_and_loads(self) -> None:
        accounts, label = bc.load_maintainers()
        self.assertGreater(len(accounts), 0)
        self.assertEqual(label, "the maintainers")

    def test_no_maintainer_profile_links_in_web(self) -> None:
        accounts, _ = bc.load_maintainers()
        violations: list[str] = []
        for p in sorted(WEB.rglob("*")):
            if not p.is_file() or p.suffix.lower() not in TEXT_SUFFIXES:
                continue
            if p.name == "maintainers.json":
                continue
            text = p.read_text(encoding="utf-8", errors="replace")
            scrubbed = REPO_URL_RE.sub("", text).lower()
            for acc in accounts:
                if f"github.com/{acc}" in scrubbed:
                    violations.append(f"{p.relative_to(ROOT).as_posix()}: profile link for excluded account")
        self.assertEqual(violations, [], "\n".join(violations))

    def test_env_forbidden_strings_absent_from_web(self) -> None:
        raw = os.environ.get("ANONYMITY_FORBIDDEN_STRINGS", "").strip()
        if not raw:
            return
        terms = [t.strip().lower() for t in raw.split(",") if t.strip()]
        violations: list[str] = []
        for p in sorted(WEB.rglob("*")):
            if not p.is_file() or p.suffix.lower() not in TEXT_SUFFIXES:
                continue
            if p.name == "maintainers.json":
                continue
            text = p.read_text(encoding="utf-8", errors="replace")
            scrubbed = REPO_URL_RE.sub("", text).lower()
            for term in terms:
                if term in scrubbed:
                    violations.append(f"{p.relative_to(ROOT).as_posix()}: matched forbidden term")
        self.assertEqual(violations, [], "\n".join(violations))

    def test_leaderboard_and_showcase_exclude_maintainer_accounts(self) -> None:
        accounts, label = bc.load_maintainers()
        sample_account = next(iter(sorted(accounts)))
        fake = sl.Result(
            path="submissions/solutions/CS-0001/maint-test.json",
            ok=True,
            data={
                "problem_id": "CS-0001",
                "contribution_type": "milestone",
                "milestone_id": "CS-0001.M1",
                "github_handle": sample_account,
                "date": "2026-12-01",
                "summary": "synthetic maintainer test",
                "models_or_engines": ["lean4"],
            },
        )
        people = bc.contributor_entries([fake], bc.Signer())
        self.assertEqual(people, [])

        showcase = bc.verified_showcase()
        for entry in showcase["entries"]:
            self.assertNotIn(str(entry.get("handle", "")).lower(), accounts, entry["submission_path"])
            if entry.get("handle") == label:
                self.assertIsNone(entry.get("handle_url"))


if __name__ == "__main__":
    unittest.main()
