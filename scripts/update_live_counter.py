#!/usr/bin/env python3
"""Fetch real 60-minute repository activity in ONE GraphQL query and write web/data/live.json.

Strict rules:
  - Single GraphQL request per execution.
  - If X-RateLimit-Remaining < 100 (or GraphQL rateLimit.remaining < 100), skip without failing.
  - Never round up, simulate, or invent numbers.
"""
from __future__ import annotations

import argparse
import datetime as dt
import json
import os
import pathlib
import sys
import urllib.error
import urllib.request
from typing import Any

ROOT = pathlib.Path(__file__).resolve().parent.parent
DEFAULT_OUT = ROOT / "web" / "data" / "live.json"
MIN_RATE_LIMIT = 100

GRAPHQL_QUERY = """
query LiveActivity($owner: String!, $name: String!, $since: GitTimestamp!) {
  rateLimit {
    remaining
  }
  repository(owner: $owner, name: $name) {
    defaultBranchRef {
      target {
        ... on Commit {
          history(first: 50, since: $since) {
            nodes {
              author {
                user { login }
              }
            }
          }
        }
      }
    }
    pullRequests(states: OPEN, first: 100, orderBy: {field: UPDATED_AT, direction: DESC}) {
      nodes {
        updatedAt
        author { login }
        commits(last: 1) {
          nodes {
            commit {
              statusCheckRollup {
                state
              }
            }
          }
        }
      }
    }
  }
}
"""


def compute_live_metrics(payload: dict[str, Any], now: dt.datetime) -> dict[str, Any]:
    """Compute exact 60-minute contributor and CI-in-progress counts from GraphQL data."""
    cutoff = now - dt.timedelta(minutes=60)
    repo = (payload.get("data") or {}).get("repository") or {}
    active_users: set[str] = set()

    history = (((repo.get("defaultBranchRef") or {}).get("target") or {}).get("history") or {}).get("nodes") or []
    for node in history:
        login = (((node or {}).get("author") or {}).get("user") or {}).get("login")
        if login:
            active_users.add(str(login).lower())

    open_prs_in_ci = 0
    prs = (repo.get("pullRequests") or {}).get("nodes") or []
    for pr in prs:
        if not isinstance(pr, dict):
            continue
        upd_raw = pr.get("updatedAt")
        if upd_raw:
            try:
                upd = dt.datetime.fromisoformat(str(upd_raw).replace("Z", "+00:00"))
                if upd >= cutoff:
                    login = ((pr.get("author") or {}).get("login") or "").strip()
                    if login:
                        active_users.add(login.lower())
            except ValueError:
                pass
        commits = (pr.get("commits") or {}).get("nodes") or []
        if commits:
            rollup = ((commits[-1] or {}).get("commit") or {}).get("statusCheckRollup") or {}
            if rollup.get("state") in ("PENDING", "EXPECTED"):
                open_prs_in_ci += 1

    return {
        "updated_at": now.astimezone(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "window_minutes": 60,
        "active_contributors_60m": len(active_users),
        "open_prs_in_ci": open_prs_in_ci,
    }


def main() -> int:
    ap = argparse.ArgumentParser(description="Update web/data/live.json from one GitHub GraphQL query.")
    ap.add_argument("--repo", default=os.environ.get("GITHUB_REPOSITORY", "Okidoki9903/unsolved-science"))
    ap.add_argument("--out", type=pathlib.Path, default=DEFAULT_OUT)
    args = ap.parse_args()

    token = os.environ.get("GITHUB_TOKEN", "").strip()
    if not token:
        print("GITHUB_TOKEN not set; skipping live counter update.")
        return 0

    owner, name = args.repo.split("/", 1)
    now = dt.datetime.now(dt.timezone.utc)
    since = (now - dt.timedelta(minutes=60)).strftime("%Y-%m-%dT%H:%M:%SZ")

    body = json.dumps(
        {"query": GRAPHQL_QUERY, "variables": {"owner": owner, "name": name, "since": since}}
    ).encode("utf-8")
    req = urllib.request.Request(
        "https://api.github.com/graphql",
        data=body,
        headers={
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json",
            "User-Agent": "unsolved-science-live-counter/1.0",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            rem_hdr = resp.headers.get("X-RateLimit-Remaining")
            if rem_hdr is not None and int(rem_hdr) < MIN_RATE_LIMIT:
                print(f"Rate limit remaining ({rem_hdr}) < {MIN_RATE_LIMIT}; skipping update.")
                return 0
            payload = json.loads(resp.read().decode("utf-8"))
    except (urllib.error.URLError, ValueError, OSError) as exc:
        print(f"GraphQL fetch failed ({exc}); skipping update without error.")
        return 0

    rem_ql = ((payload.get("data") or {}).get("rateLimit") or {}).get("remaining")
    if isinstance(rem_ql, int) and rem_ql < MIN_RATE_LIMIT:
        print(f"GraphQL rateLimit.remaining ({rem_ql}) < {MIN_RATE_LIMIT}; skipping update.")
        return 0
    if payload.get("errors"):
        print(f"GraphQL returned errors; skipping update: {payload['errors'][:2]}")
        return 0

    metrics = compute_live_metrics(payload, now)
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(json.dumps(metrics, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote {args.out}: {metrics}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
