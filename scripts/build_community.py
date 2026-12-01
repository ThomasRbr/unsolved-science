#!/usr/bin/env python3
"""Build web/data/leaderboard.json, web/data/verified.json, web/data/empirical_track.json, web/data/benchmark.json, and merge dead ends into web/data/graveyard.json.

Data-driven and deterministic (same repository state -> byte-identical output):
  * Reference/baseline entries (clearly marked "reference": true):
      - unsolved-ci-reference: the 3 reference verifier runs, re-executed here on the
        example inputs in verifiers/ (the build fails if a reference baseline breaks);
      - reference-audit: the curated dead ends in web/data/graveyard.json and the
        audited flagship specs.
  * Real contributors: every file in submissions/solutions/**/*.json and
    submissions/graveyard/**/*.json that passes tools/submission_lib.check_submission
    (schema, catalog, verifier) is credited:
      solution +500, milestone +150, lab_confirmation +150, wet_lab_prediction +80,
      spec_audit +50, reduction +40, dead_end +20.
  * Graveyard: curated entries are preserved; every valid dead-end submission is
    (re)generated with a stable id (DEAD-<PROBLEM-ID>-<file stem>), deduplicated by id.
    Removing a submission file removes its generated entry on the next build.
  * Verified showcase (web/data/verified.json): merged solutions and milestones that
    are either a Lean 4 proof (proof_file ending in .lean) or accepted by a registered
    machine verifier. Spec audits, reductions and dead ends are excluded on purpose.
  * Model benchmark (web/data/benchmark.json): per-model totals from the optional,
    self-reported `model` field. Counts only; models under the threshold become "other".

Certificates are content-addressed: payload_sha256 = SHA-256 of the canonical
certificate body (which embeds the SHA-256 of the submission and of the verifier).
They are Ed25519-SIGNED ONLY when the UNSOLVED_ED25519_PRIVATE_KEY environment variable
is set (hex or base64 32-byte seed, or PEM). Otherwise signature_scheme says "none".
"""
from __future__ import annotations

import argparse
import base64
import json
import os
import pathlib
import sys
from collections import Counter
from typing import Any

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))
sys.path.insert(0, str(ROOT / "scripts"))
import submission_lib as sl  # noqa: E402
from unsolved import VERIFIER_MAP  # noqa: E402
import doi_registry as dois  # noqa: E402

WEB_DATA = ROOT / "web" / "data"
GRAVEYARD_PATH = WEB_DATA / "graveyard.json"
LEADERBOARD_PATH = WEB_DATA / "leaderboard.json"
VERIFIED_PATH = WEB_DATA / "verified.json"
EMPIRICAL_PATH = WEB_DATA / "empirical_track.json"
BENCHMARK_PATH = WEB_DATA / "benchmark.json"
STATEMENT_REVIEWS_PATH = WEB_DATA / "statement_reviews.json"
MAINTAINERS_PATH = WEB_DATA / "maintainers.json"
BENCHMARK_MIN_SUBMISSIONS = 3  # models with fewer declared submissions are grouped as "other"
FLAGSHIP_PATH = WEB_DATA / "shards" / "flagship.json"
BLOB_BASE = "https://github.com/Okidoki9903/unsolved-science/blob/main/"
SHOWCASE_TYPES = {"solution", "milestone"}
SEED_DATE = "2026-11-28"
REFERENCE_BASELINES = [
    ("CS-0001", "verifiers/cs-0001-matmul-rank/example_strassen_2x2.json", "Strassen 2x2 exact tensor verification (rank 7)"),
    ("PHYS-0001", "verifiers/phys-0001-qldpc/example_steane_7_1_3.json", "Steane [[7,1,3]] exact GF(2) CSS check with exact distance"),
    ("HLTH-0001", "verifiers/hlth-0001-nowcasting/example_baseline_submission.json", "Nowcasting reference baseline (public dev set, WIS <= 25)"),
]
TYPE_LABEL = {"solution": "Solution", "milestone": "Milestone", "spec_audit": "Spec audit", "reduction": "Reduction", "dead_end": "Dead end", "wet_lab_prediction": "Testable prediction", "lab_confirmation": "Lab confirmation"}


# --------------------------------------------------------------------------- signing
class Signer:
    def __init__(self) -> None:
        self.key = None
        self.public_hex = None
        raw = os.environ.get("UNSOLVED_ED25519_PRIVATE_KEY", "").strip()
        if not raw:
            return
        try:
            from cryptography.hazmat.primitives import serialization
            from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey
        except ImportError:
            sys.exit("UNSOLVED_ED25519_PRIVATE_KEY is set but the 'cryptography' package is missing (pip install cryptography)")
        if raw.startswith("-----BEGIN"):
            key = serialization.load_pem_private_key(raw.encode(), password=None)
        else:
            try:
                seed = bytes.fromhex(raw)
            except ValueError:
                seed = base64.b64decode(raw)
            if len(seed) != 32:
                sys.exit("UNSOLVED_ED25519_PRIVATE_KEY must be a 32-byte seed (64 hex chars or base64) or a PEM key")
            key = Ed25519PrivateKey.from_private_bytes(seed)
        if not isinstance(key, Ed25519PrivateKey):
            sys.exit("UNSOLVED_ED25519_PRIVATE_KEY is not an Ed25519 key")
        self.key = key
        self.public_hex = key.public_key().public_bytes(serialization.Encoding.Raw, serialization.PublicFormat.Raw).hex()

    @property
    def enabled(self) -> bool:
        return self.key is not None

    def certificate(self, body: dict[str, Any]) -> dict[str, Any]:
        body = {"schema": "unsolved.science/certificate/v2", **body}
        digest = sl.sha256_hex(sl.canonical_json(body))
        cert = {**body, "payload_sha256": digest}
        if self.key is not None:
            cert["signature_scheme"] = "Ed25519 over payload_sha256 (hex, UTF-8)"
            cert["public_key_ed25519"] = self.public_hex
            cert["signature"] = self.key.sign(digest.encode()).hex()  # Ed25519 is deterministic
        else:
            cert["signature_scheme"] = "none (unsigned SHA-256 content hash; signing key not configured)"
        return cert


# --------------------------------------------------------------------------- helpers
def load_json(path: pathlib.Path, default: Any) -> Any:
    return json.loads(path.read_text(encoding="utf-8")) if path.exists() else default


def write_if_changed(path: pathlib.Path, obj: Any) -> bool:
    text = json.dumps(obj, indent=2, ensure_ascii=False) + "\n"
    if path.exists() and path.read_text(encoding="utf-8") == text:
        return False
    path.write_text(text, encoding="utf-8")
    return True


def verifier_for(pid: str) -> pathlib.Path | None:
    script = VERIFIER_MAP.get(pid.upper())
    return script if script and script.exists() else None


def reference_entries(signer: Signer, curated_graveyard: list[dict[str, Any]], audited_specs: int) -> list[dict[str, Any]]:
    baselines = []
    for pid, example, title in REFERENCE_BASELINES:
        script = verifier_for(pid)
        payload = json.loads((ROOT / example).read_text(encoding="utf-8"))
        code, report, tail = sl.run_verifier(script, payload)
        if code != 0:
            sys.exit(f"Reference baseline broke for {pid}: {tail}")
        baselines.append({
            "problem_id": pid, "title": title, "adapter": report.get("adapter", ""),
            "contribution_type": "reference_baseline", "machine_verified": True,
            "certificate": signer.certificate({
                "handle": "unsolved-ci-reference", "problem_id": pid, "role": "reference_baseline",
                "submission_path": example, "submission_sha256": sl.sha256_hex(sl.canonical_json(payload)),
                "verifier_script": sl.rel(script), "verifier_sha256": sl.sha256_hex(script.read_bytes()),
                "issued_at": SEED_DATE,
            }),
        })
    ref_dead = [g for g in curated_graveyard if g.get("contributor") == "reference-audit"]
    audits = [{
        "problem_id": g["problem_id"], "title": f"Dead-end documented: {g['approach'][:72]}",
        "adapter": "graveyard_entry", "contribution_type": "dead_end", "machine_verified": False,
        "certificate": signer.certificate({
            "handle": "reference-audit", "problem_id": g["problem_id"], "role": "dead_end_audit",
            "submission_path": f"web/data/graveyard.json#{g['id']}", "submission_sha256": sl.sha256_hex(sl.canonical_json(g)),
            "issued_at": g.get("date", SEED_DATE),
        }),
    } for g in ref_dead]
    return [
        {
            "handle": "unsolved-ci-reference", "display_name": "Unsolved Reference Verifier", "reference": True,
            "badge": "Reference Baseline",
            "bio": "Reference entry, not a competitor: the CI harness re-runs every machine verifier on its known-good example input.",
            "favorite_models": ["Exact Rational Kernel", "GF(2) Gaussian Engine", "WIS Benchmark"],
            "domains": sorted({sl.catalog()[b["problem_id"]]["domain"] for b in baselines}),
            "verified_baselines": baselines, "points": 50 * len(baselines),
            "solved_count": 0, "milestones_verified": 0, "baseline_checks": len(baselines),
            "spec_audits": 0, "dead_ends_logged": 0, "reductions_created": 0,
        },
        {
            "handle": "reference-audit", "display_name": "Unsolved Spec & Dead-End Audit", "reference": True,
            "badge": "Reference Audit",
            "bio": f"Reference entry, not a competitor: {len(ref_dead)} curated dead ends and {audited_specs} hand-audited flagship specifications.",
            "favorite_models": ["Literature Audit", "Adversarial Spec Review"],
            "domains": sorted({g.get("domain", "") for g in ref_dead if g.get("domain")}),
            "verified_baselines": audits, "points": sl.POINTS["dead_end"] * len(ref_dead),
            "solved_count": 0, "milestones_verified": 0, "baseline_checks": 0,
            "spec_audits": audited_specs, "dead_ends_logged": len(ref_dead), "reductions_created": 0,
        },
    ]


BADGES = [("solution", "Solver"), ("milestone", "Milestone Hunter"),
          ("lab_confirmation", "Lab Confirmer"), ("wet_lab_prediction", "Prediction Author"),
          ("reduction", "Reducer"), ("spec_audit", "Spec Auditor"), ("dead_end", "Graveyard Cartographer")]



UNATTRIBUTED_HANDLE = "unattributed"
DEFAULT_MAINTAINER_LABEL = "the maintainers"


def load_maintainers(path: pathlib.Path | None = None) -> tuple[frozenset[str], str]:
    """Return (lowercase excluded account set, neutral display label) from web/data/maintainers.json."""
    target = path or MAINTAINERS_PATH
    if not target.is_file():
        return frozenset(), DEFAULT_MAINTAINER_LABEL
    try:
        raw = json.loads(target.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        return frozenset(), DEFAULT_MAINTAINER_LABEL
    accounts = raw.get("accounts") if isinstance(raw, dict) else None
    label = str((raw or {}).get("display_label") or DEFAULT_MAINTAINER_LABEL).strip() if isinstance(raw, dict) else DEFAULT_MAINTAINER_LABEL
    if not isinstance(accounts, list):
        return frozenset(), label
    return frozenset(str(a).strip().lower() for a in accounts if str(a).strip()), label


def effective_attribution(data: dict[str, Any]) -> tuple[str, bool]:
    """Return (display_handle, attributed).

    If `attribution_verified` is explicitly False or `pr_author` disagrees with
    `github_handle` (case-insensitive), the submission is credited as
    "unattributed" with 0 points and no GitHub profile/avatar link.
    """
    handle = str(data.get("github_handle") or "").strip()
    if data.get("attribution_verified") is False:
        return UNATTRIBUTED_HANDLE, False
    pr_author = str(data.get("pr_author") or "").strip()
    if pr_author and pr_author.lower() != handle.lower():
        return UNATTRIBUTED_HANDLE, False
    return handle or UNATTRIBUTED_HANDLE, bool(handle)


def _resolve_named_file(sub_path: pathlib.Path, rel: str) -> pathlib.Path | None:
    if not rel:
        return None
    target = (sub_path.parent / rel).resolve()
    try:
        target.relative_to(sub_path.parent.resolve())
    except ValueError:
        return None
    return target if target.is_file() else None


def classify_verified(path: pathlib.Path, data: dict[str, Any], report: dict[str, Any] | None) -> str | None:
    """Return 'lean4' or 'machine' for a showcase entry, else None.

    Lean 4 wins when a proof_file ending in .lean is present: that is the stronger,
    machine-checked signal. Registered-verifier results (CS-0001, PHYS-0001, HLTH-0001
    today) are the only other admissions. Spec audits never qualify.
    """
    if data.get("contribution_type") not in SHOWCASE_TYPES:
        return None
    proof = _resolve_named_file(path, data.get("proof_file") or "")
    if proof is not None and proof.suffix.lower() == ".lean":
        return "lean4"
    if report is not None:
        return "machine"
    if str(data.get("problem_id", "")).upper() in VERIFIER_MAP:
        return "machine"
    return None


def _load_statement_reviews(path: pathlib.Path | None = None) -> dict[str, list[dict[str, Any]]]:
    """Load optional independent statement reviews grouped by normalized submission_path."""
    target = path or STATEMENT_REVIEWS_PATH
    if not target.is_file():
        return {}
    try:
        raw = json.loads(target.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        return {}
    records = raw.get("reviews") if isinstance(raw, dict) else raw
    if not isinstance(records, list):
        return {}
    out: dict[str, list[dict[str, Any]]] = {}
    for rec in records:
        if not isinstance(rec, dict):
            continue
        sub_path = str(rec.get("submission_path") or "").strip().replace("\\", "/")
        if not sub_path:
            continue
        out.setdefault(sub_path, []).append(rec)
    return out


def resolve_statement_review(
    sub_rel: str,
    submitter_handle: str,
    reviews_by_path: dict[str, list[dict[str, Any]]],
    data: dict[str, Any],
) -> str:
    """Resolve independent statement review status while ignoring self-reviews."""
    submitter = str(submitter_handle or "").strip().lower()
    saw_independent = False
    for rec in reviews_by_path.get(sub_rel, []):
        reviewer = str(rec.get("reviewer") or "").strip().lower()
        if not reviewer or (submitter and reviewer == submitter):
            continue  # Conflict-of-interest rule: self-reviews are ignored.
        verdict = str(rec.get("status") or rec.get("verdict") or "").strip().lower()
        if verdict in ("disputed", "not_faithful", "trivialized", "overstated", "mismatched", "vacuous"):
            return "disputed"
        if verdict in ("independent", "confirmed", "verified", "faithful", "faithful_partial"):
            saw_independent = True
    if saw_independent:
        return "independent"
    return "self_documented" if data.get("statement_fidelity") else "unreviewed"


def verified_showcase(valid: list[sl.Result] | None = None) -> dict[str, Any]:
    """Deterministic list of machine-checked results for the public showcase."""
    catalog = sl.catalog()
    statement_reviews = _load_statement_reviews()
    maintainer_accounts, maintainer_label = load_maintainers()
    rows: list[tuple[pathlib.Path, dict[str, Any], dict[str, Any] | None]] = []
    if valid is not None:
        for r in valid:
            rows.append((ROOT / r.path, r.data, r.verifier_report))
    else:
        for p in sl.all_submission_files():
            try:
                data = json.loads(p.read_text(encoding="utf-8"))
            except (OSError, json.JSONDecodeError):
                continue
            if isinstance(data, dict):
                rows.append((p, data, None))

    entries: list[dict[str, Any]] = []
    for path, data, report in rows:
        kind = classify_verified(path, data, report)
        if not kind:
            continue
        pid = data["problem_id"]
        prob = catalog.get(pid, {})
        proof = _resolve_named_file(path, data.get("proof_file") or "")
        if kind == "lean4" and proof is None:
            continue
        artifact = proof or _resolve_named_file(path, data.get("artifact_file") or "")
        if artifact is not None:
            try:
                art_rel = artifact.resolve().relative_to(ROOT).as_posix()
            except ValueError:
                art_rel = None
        else:
            art_rel = None
        try:
            sub_rel = path.resolve().relative_to(ROOT).as_posix()
        except ValueError:
            sub_rel = str(path)
        rec = (report or {}).get("record_status") if report else None
        attr_handle, attributed = effective_attribution(data)
        is_maintainer = attr_handle.lower() in maintainer_accounts
        public_handle = maintainer_label if is_maintainer else attr_handle
        public_handle_url = None if is_maintainer else (f"https://github.com/{attr_handle}" if attributed else None)
        entry: dict[str, Any] = {
            "problem_id": pid,
            "title": prob.get("title") or pid,
            "domain": prob.get("domain") or "",
            "field": prob.get("field") or "",
            "subfield": prob.get("subfield") or "",
            "contribution_type": data["contribution_type"],
            "kind": kind,
            "handle": public_handle,
            "date": data.get("date") or "",
            "summary": (data.get("summary") or "").strip(),
            "submission_path": sub_rel,
            "submission_url": BLOB_BASE + sub_rel,
            "proof_path": art_rel,
            "proof_url": (BLOB_BASE + art_rel) if art_rel else None,
            "problem_path": f"/problems/#{pid}",
            "handle_url": public_handle_url,
        }
        if data.get("replication_of"):
            entry["replication_of"] = data["replication_of"]
        if rec:
            entry["record_status"] = rec
        if data.get("milestone_id"):
            entry["milestone_id"] = data["milestone_id"]
        triage = data.get("triage") if isinstance(data.get("triage"), dict) else None
        claim_type = (report or {}).get("claim_type") or (triage or {}).get("status")
        if not claim_type and pid.upper() == "HLTH-0001":
            claim_type = "dev_set_benchmark"
        if claim_type:
            entry["claim_type"] = claim_type
        if claim_type == "dev_set_benchmark":
            entry["claim_label"] = (triage or {}).get("label") or "Dev-set benchmark (holdout pending)"
        elif triage and triage.get("label"):
            entry["claim_label"] = triage["label"]
        entry["evidence_level"] = sl.evidence_level_for(data, kind=kind, report=report)
        entry["statement_review"] = resolve_statement_review(sub_rel, attr_handle, statement_reviews, data)
        entries.append(entry)

    dois.attach_dois_to_entries(entries, dois.load_doi_registry(ROOT))
    entries.sort(key=lambda e: (e["problem_id"], e["handle"].lower(), e["submission_path"]))
    entries.sort(key=lambda e: e["date"] or "", reverse=True)  # stable: newest date first, then id/handle

    lean_n = sum(1 for e in entries if e["kind"] == "lean4")
    machine_n = sum(1 for e in entries if e["kind"] == "machine")
    problems = {e["problem_id"] for e in entries}
    dates = [e["date"] for e in entries if e["date"]]
    showcase_levels = (
        "machine_checked_solution",
        "machine_checked_partial",
        "formalized_known_result",
        "milestone",
    )
    ev_counts = {lvl: sum(1 for e in entries if e["evidence_level"] == lvl) for lvl in showcase_levels}
    return {
        "updated_at": max(dates) if dates else SEED_DATE,
        "note": (
            "Machine-checked results only: Lean 4 proofs (compiled, no sorry, standard axioms) "
            "and results accepted by a registered verifier. Spec audits, reductions and dead ends are excluded."
        ),
        "evidence_ladder": list(sl.EVIDENCE_LADDER),
        "evidence_counts": ev_counts,
        "counts": {
            "lean4": lean_n,
            "machine": machine_n,
            "total": len(entries),
            "problems": len(problems),
        },
        "entries": entries,
    }


def is_machine_checked_solution(r: sl.Result) -> bool:
    """True iff `r` is a solution backed by a passing machine check (Lean 4 proof or registered verifier).

    Solution claims with .md, .py, .cpp or missing proof files are tracked separately
    as `claimed_unverified` and earn 0 points until machine-checked.
    """
    if r.contribution_type != "solution":
        return False
    return classify_verified(ROOT / r.path, r.data, r.verifier_report) is not None


def contributor_entries(valid: list[sl.Result], signer: Signer) -> list[dict[str, Any]]:
    maintainer_accounts, _ = load_maintainers()
    by_handle: dict[str, list[tuple[sl.Result, bool]]] = {}
    for r in valid:
        attr_handle, attributed = effective_attribution(r.data)
        if attr_handle.lower() in maintainer_accounts:
            continue  # Exclude maintainer and bot accounts from the public leaderboard.
        by_handle.setdefault(attr_handle.lower(), []).append((r, attributed))
    out = []
    for key in sorted(by_handle):
        pairs = sorted(by_handle[key], key=lambda pair: (pair[0].data["date"], pair[0].path))
        rs = [pair[0] for pair in pairs]
        is_unattributed = key == UNATTRIBUTED_HANDLE
        handle = UNATTRIBUTED_HANDLE if is_unattributed else rs[-1].data["github_handle"]
        types = Counter(r.contribution_type for r in rs)
        verified_sols = sum(1 for r in rs if is_machine_checked_solution(r))
        unverified_sols = types["solution"] - verified_sols
        models = Counter(m for r in rs for m in r.data["models_or_engines"])
        records = []
        points = 0
        for r, attributed_r in pairs:
            text = r.data.get("summary") or r.data.get("approach", "")
            checked_sol = is_machine_checked_solution(r)
            if r.contribution_type == "solution" and not checked_sol:
                earned = 0
                label = "Claimed (unverified)"
            else:
                earned = sl.points_for(r.data) if attributed_r else 0
                label = "Independent replication" if r.data.get("replication_of") else TYPE_LABEL[r.contribution_type]
            points += earned
            body = {
                "handle": handle, "problem_id": r.data["problem_id"], "role": r.contribution_type,
                "submission_path": r.path, "submission_sha256": r.submission_sha256, "issued_at": r.data["date"],
            }
            if r.verifier_report is not None:
                body.update({"verifier_script": r.verifier_script, "verifier_sha256": r.verifier_sha256,
                             "verifier_result": {k: r.verifier_report[k] for k in ("record_status", "code_parameters", "distance_status", "mean_wis", "rank") if k in r.verifier_report}})
            records.append({
                "problem_id": r.data["problem_id"],
                "title": f"{label}: {text[:72]}",
                "adapter": (r.verifier_report or {}).get("adapter", "lean4" if checked_sol else "maintainer_review"),
                "contribution_type": r.contribution_type,
                "machine_verified": r.verifier_report is not None or checked_sol,
                "certificate": signer.certificate(body),
            })
        if is_unattributed:
            points = 0
        badge_types = dict(types)
        badge_types["solution"] = verified_sols
        badge = "Unattributed" if is_unattributed else next((label for t, label in BADGES if badge_types.get(t)), "Contributor")
        problems = sorted({r.data["problem_id"] for r in rs})
        agents = Counter(r.data["agent"] for r in rs if r.data.get("agent"))
        out.append({
            "handle": handle, "display_name": handle, "reference": False, "badge": badge,
            "avatar_url": None if is_unattributed else f"https://github.com/{handle}.png?size=80",
            "agents": [a for a, _ in sorted(agents.items(), key=lambda kv: (-kv[1], kv[0]))][:3],
            "last_active": rs[-1].data["date"],
            "bio": f"{len(rs)} merged contribution(s) across {len(problems)} problem(s): {', '.join(problems[:6])}.",
            "favorite_models": [m for m, _ in sorted(models.items(), key=lambda kv: (-kv[1], kv[0]))][:6],
            "domains": sorted({sl.catalog()[p]["domain"] for p in problems}),
            "verified_baselines": records, "points": points,
            "solved_count": verified_sols, "claimed_unverified_count": unverified_sols,
            "milestones_verified": types["milestone"],
            "baseline_checks": sum(1 for r in rs if r.verifier_report is not None),
            "spec_audits": types["spec_audit"], "dead_ends_logged": types["dead_end"],
            "reductions_created": types["reduction"],
            "wet_lab_predictions": types["wet_lab_prediction"],
            "lab_confirmations": types["lab_confirmation"],
        })
    return out


def graveyard_entries(valid: list[sl.Result]) -> list[dict[str, Any]]:
    out = []
    for r in valid:
        if r.contribution_type != "dead_end":
            continue
        d = r.data
        prob = sl.catalog()[d["problem_id"]]
        entry = {
            "id": f"DEAD-{d['problem_id']}-{pathlib.Path(r.path).stem}",
            "problem_id": d["problem_id"], "domain": prob["domain"], "subfield": prob["subfield"],
            "approach": d["approach"], "reason": d["reason"], "category": d["category"],
            "contributor": d["github_handle"], "agent": d.get("agent", ""),
            "model": ", ".join(d["models_or_engines"]), "date": d["date"],
            "source_submission": r.path, "submission_sha256": r.submission_sha256,
        }
        if d.get("reference_url"):
            entry["reference_url"] = d["reference_url"]
        out.append(entry)
    return sorted(out, key=lambda e: e["id"])



def model_benchmark(valid: list[sl.Result], min_submissions: int = BENCHMARK_MIN_SUBMISSIONS) -> dict[str, Any]:
    """Aggregated per-model benchmark from the optional, self-reported `model` field.

    Privacy by construction: rows carry only counts. No handle, problem id, path or date
    of any single submission is emitted, and models with fewer than `min_submissions`
    declared submissions are folded into one "other" row so a rare model cannot be traced
    back to one contribution. The field is never copied anywhere else in web/data.

      submissions   merged contributions declaring this model (all types, dead ends included)
      verified      of those, the ones that qualify for /verified (Lean 4 proof or accepted by a registered verifier)
      graveyard     of those, documented dead ends
      success_rate  verified / submissions
    """
    groups: dict[str, dict[str, Any]] = {}
    undeclared = 0
    dates: list[str] = []
    for r in valid:
        decl = sl.declared_model(r.data)
        if decl is None:
            undeclared += 1
            continue
        name, provider = decl
        g = groups.setdefault(sl.normalize_model(name), {
            "spellings": Counter(), "providers": Counter(), "submissions": 0, "verified": 0, "graveyard": 0,
            "solutions": 0, "milestones": 0,
        })
        g["spellings"][name] += 1
        if provider:
            g["providers"][provider.casefold()] += 1
        g["submissions"] += 1
        if classify_verified(ROOT / r.path, r.data, r.verifier_report):
            g["verified"] += 1
        if r.contribution_type == "dead_end":
            g["graveyard"] += 1
        elif r.contribution_type == "solution":
            g["solutions"] += 1
        elif r.contribution_type == "milestone":
            g["milestones"] += 1
        if r.data.get("date"):
            dates.append(r.data["date"])

    def top(counter: Counter) -> str:
        return sorted(counter.items(), key=lambda kv: (-kv[1], kv[0]))[0][0] if counter else ""

    def row(label: str, provider: str, items: list[dict[str, Any]], **extra: Any) -> dict[str, Any]:
        n = sum(g["submissions"] for g in items)
        v = sum(g["verified"] for g in items)
        out = {"model": label, "provider": provider, "submissions": n, "verified": v,
               "solutions": sum(g["solutions"] for g in items), "milestones": sum(g["milestones"] for g in items),
               "graveyard": sum(g["graveyard"] for g in items),
               "success_rate": round(v / n, 4) if n else 0.0}
        out.update(extra)
        return out

    rows, small = [], []
    for key in sorted(groups):
        g = groups[key]
        if g["submissions"] >= min_submissions:
            rows.append(row(top(g["spellings"]), top(g["providers"]), [g]))
        else:
            small.append(g)
    rows.sort(key=lambda x: (-x["verified"], -x["success_rate"], -x["submissions"], x["model"].casefold()))
    if small:
        rows.append(row("other", "", small, grouped=True, models_grouped=len(small)))
    declared = sum(g["submissions"] for g in groups.values())
    return {
        "updated_at": max(dates) if dates else SEED_DATE,
        "note": (
            "Self-reported and aggregated. Contributors may declare the model that produced a submission "
            "(optional 'model' field). It is never shown next to a proof, on /verified or on profiles: only these totals are published. "
            f"Models with fewer than {min_submissions} declared submissions are grouped as 'other'. "
            "Verified = Lean 4 proof or accepted by a registered verifier (same rule as /verified)."
        ),
        "min_submissions": min_submissions,
        "counts": {
            "declared_submissions": declared,
            "undeclared_submissions": undeclared,
            "models": len(groups),
            "models_listed": sum(1 for x in rows if not x.get("grouped")),
            "verified": sum(g["verified"] for g in groups.values()),
        },
        "models": rows,
    }


STATUS_RANK = {
    "experimentally_confirmed": 4,
    "experimentally_refuted": 3,
    "wet_lab_ready": 2,
    "computational_candidates": 1,
    "open": 0,
}


def _submission_id(path: str) -> str:
    p = pathlib.PurePosixPath(path)
    return f"{p.parent.name}/{p.stem}"


def empirical_track(valid: list[sl.Result]) -> dict[str, Any]:
    """Build the empirical / wet-lab track without touching formal verified/solved status.

    Progression: open -> computational_candidates -> wet_lab_ready
    -> experimentally_confirmed | experimentally_refuted.
    Only problems that have entered the track are listed.
    """
    catalog = sl.catalog()
    predictions: list[dict[str, Any]] = []
    confirmations: list[dict[str, Any]] = []
    pred_by_id: dict[str, dict[str, Any]] = {}
    by_problem: dict[str, dict[str, Any]] = {}

    def ensure_problem(pid: str) -> dict[str, Any] | None:
        if pid in by_problem:
            return by_problem[pid]
        prob = catalog.get(pid) or {}
        row = {
            "problem_id": pid,
            "title": prob.get("title") or pid,
            "domain": prob.get("domain") or "",
            "field": prob.get("field") or "",
            "subfield": prob.get("subfield") or "",
            "empirical_status": "open",
            "prediction_ids": [],
            "confirmation_ids": [],
        }
        by_problem[pid] = row
        return row

    def bump(pid: str, status: str) -> None:
        row = ensure_problem(pid)
        if row is None:
            return
        if STATUS_RANK.get(status, 0) > STATUS_RANK.get(row["empirical_status"], 0):
            row["empirical_status"] = status

    for r in valid:
        data = r.data
        ctype = r.contribution_type
        pid = data.get("problem_id")
        if not pid:
            continue
        card = data.get("prediction_card") if isinstance(data.get("prediction_card"), dict) else None
        if ctype == "wet_lab_prediction" or (card and (ctype == "wet_lab_prediction" or sl.is_empirical_problem(catalog.get(pid)))):
            if card and all(card.get(k) for k in ("prediction", "falsification_criterion", "minimal_protocol")):
                sid = _submission_id(r.path)
                entry = {
                    "id": sid,
                    "problem_id": pid,
                    "handle": data["github_handle"],
                    "agent": data.get("agent") or "",
                    "date": data.get("date") or "",
                    "summary": (data.get("summary") or "").strip(),
                    "prediction": card["prediction"],
                    "falsification_criterion": card["falsification_criterion"],
                    "minimal_protocol": card["minimal_protocol"],
                    "submission_path": r.path,
                    "submission_url": BLOB_BASE + r.path,
                    "confirmations": [],
                }
                predictions.append(entry)
                pred_by_id[sid] = entry
                row = ensure_problem(pid)
                row["prediction_ids"].append(sid)
                bump(pid, "wet_lab_ready")
        if ctype in ("solution", "milestone") and sl.is_empirical_problem(catalog.get(pid)):
            bump(pid, "computational_candidates")

    for r in valid:
        if r.contribution_type != "lab_confirmation":
            continue
        data = r.data
        conf = data.get("lab_confirmation") or {}
        pid = data["problem_id"]
        sid = _submission_id(r.path)
        pref = str(conf.get("prediction_ref") or "").strip().removesuffix(".json")
        pred = pred_by_id.get(pref)
        pred_handle = (pred or {}).get("handle") or ""
        if not pred_handle:
            target = sl.prediction_ref_path(pref)
            if target is not None and target.is_file():
                try:
                    pred_handle = json.loads(target.read_text(encoding="utf-8")).get("github_handle") or ""
                except (OSError, UnicodeDecodeError, json.JSONDecodeError, AttributeError):
                    pred_handle = ""
        credit = sl.confirmation_credit(pred_handle, conf.get("outcome") or "", conf.get("lab_or_authors") or "")
        entry = {
            "id": sid,
            "problem_id": pid,
            "handle": data["github_handle"],
            "date": data.get("date") or "",
            "summary": (data.get("summary") or "").strip(),
            "outcome": conf.get("outcome"),
            "lab_or_authors": conf.get("lab_or_authors") or "",
            "prediction_ref": pref,
            "prediction_handle": pred_handle,
            "credit": credit,
            "submission_path": r.path,
            "submission_url": BLOB_BASE + r.path,
        }
        if conf.get("evidence_doi"):
            entry["evidence_doi"] = conf["evidence_doi"]
        if conf.get("evidence_url"):
            entry["evidence_url"] = conf["evidence_url"]
        if conf.get("prediction_url"):
            entry["prediction_url"] = conf["prediction_url"]
        confirmations.append(entry)
        if pred is not None:
            pred["confirmations"].append(entry)
        row = ensure_problem(pid)
        row["confirmation_ids"].append(sid)
        outcome = conf.get("outcome")
        if outcome == "confirmed":
            bump(pid, "experimentally_confirmed")
        elif outcome == "refuted":
            bump(pid, "experimentally_refuted")

    problems = [by_problem[k] for k in sorted(by_problem)]
    # Drop problems that never left "open" (shouldn't happen, but keep the feed tight).
    problems = [p for p in problems if p["empirical_status"] != "open"]
    for row in problems:
        row["prediction_ids"].sort()
        row["confirmation_ids"].sort()
    predictions.sort(key=lambda e: (e["problem_id"], e["handle"].lower(), e["id"]))
    confirmations.sort(key=lambda e: (e["problem_id"], e["handle"].lower(), e["id"]))
    status_counts = {
        "computational_candidates": 0,
        "wet_lab_ready": 0,
        "experimentally_confirmed": 0,
        "experimentally_refuted": 0,
    }
    for row in problems:
        status_counts[row["empirical_status"]] = status_counts.get(row["empirical_status"], 0) + 1
    dates = [e["date"] for e in predictions + confirmations if e.get("date")]
    return {
        "updated_at": max(dates) if dates else SEED_DATE,
        "note": (
            "Empirical / wet-lab verification track. Formal Lean 4 and machine-verified "
            "'solved' status is unchanged: a testable prediction, in-silico candidate, or "
            "computational result never marks an empirical problem solved. Experimental "
            "confirmation or refutation is recorded only via a lab_confirmation with a DOI "
            "or public evidence URL, and co-credits the original prediction author."
        ),
        "counts": {
            **status_counts,
            "predictions": len(predictions),
            "confirmations": len(confirmations),
            "problems_in_track": len(problems),
        },
        "problems": problems,
        "predictions": predictions,
        "confirmations": confirmations,
    }


def progress_summary(valid: list[sl.Result], graveyard: list[dict[str, Any]]) -> dict[str, Any]:
    """Honest global progress: no reference baselines, no catalogue padding.

    solved              distinct problems with a merged, machine-checked `solution`
                        (Lean 4 proof or passing registered verifier)
    claimed_unverified  distinct unsolved problems with a merged `solution` that has no
                        passing machine check (.md, .py, .cpp or missing proof file)
    in_progress         distinct unsolved problems with a verified milestone, an unverified
                        solution claim, a merged reduction / spec audit, or a documented dead end
    open                everything else in the catalogue
    """
    total = len(sl.catalog())
    solved = {r.data["problem_id"] for r in valid if is_machine_checked_solution(r)}
    unverified_sol_subs = [r for r in valid if r.contribution_type == "solution" and not is_machine_checked_solution(r)]
    solved_ext = {
        pid
        for pid, p in sl.catalog().items()
        if (p.get("status") == "solved" and (p.get("resolution") or {}).get("type") == "external")
        or p.get("status") == "resolved_elsewhere"
    } - solved
    claimed_unverified = {r.data["problem_id"] for r in unverified_sol_subs} - solved - solved_ext
    milestone_p = {r.data["problem_id"] for r in valid if r.contribution_type == "milestone"} - solved
    other_p = {r.data["problem_id"] for r in valid if r.contribution_type in ("reduction", "spec_audit", "wet_lab_prediction", "lab_confirmation")}
    dead_p = {g["problem_id"] for g in graveyard if g.get("problem_id") in sl.catalog()}
    in_progress = (milestone_p | claimed_unverified | other_p | dead_p) - solved - solved_ext
    missing_stmt_all = {pid for pid, p in sl.catalog().items() if p.get("statement_status") == "missing"}
    statement_missing = missing_stmt_all - solved - solved_ext - in_progress
    open_n = total - len(solved) - len(solved_ext) - len(in_progress) - len(statement_missing)
    pct = lambda n: round(100 * n / total, 2) if total else 0.0  # noqa: E731

    # Canonical per-problem evidence ladder (each problem assigned to its highest level).
    ev_by_problem: dict[str, set[str]] = {}
    for r in valid:
        pid = r.data["problem_id"]
        kind = classify_verified(ROOT / r.path, r.data, r.verifier_report)
        lvl = sl.evidence_level_for(r.data, kind=kind, report=r.verifier_report)
        ev_by_problem.setdefault(pid, set()).add(lvl)
    ev_sol = {pid for pid, lvls in ev_by_problem.items() if "machine_checked_solution" in lvls}
    ev_part = {pid for pid, lvls in ev_by_problem.items() if "machine_checked_partial" in lvls} - ev_sol
    ev_known = {pid for pid, lvls in ev_by_problem.items() if "formalized_known_result" in lvls} - ev_sol - ev_part
    ev_mile = {pid for pid, lvls in ev_by_problem.items() if "milestone" in lvls} - ev_sol - ev_part - ev_known
    ev_unv = {pid for pid, lvls in ev_by_problem.items() if "claimed_unverified" in lvls} - ev_sol - ev_part - ev_known - ev_mile
    ev_ext = solved_ext - ev_sol - ev_part - ev_known - ev_mile - ev_unv
    ev_open = total - len(ev_sol) - len(ev_part) - len(ev_known) - len(ev_mile) - len(ev_unv) - len(ev_ext)
    evidence_ladder = {
        "machine_checked_solution": len(ev_sol),
        "machine_checked_partial": len(ev_part),
        "formalized_known_result": len(ev_known),
        "milestone": len(ev_mile),
        "claimed_unverified": len(ev_unv),
        "open": ev_open,
        "resolved_elsewhere": len(ev_ext),
    }

    return {
        "total_problems": total,
        "solved": len(solved), "solved_pct": pct(len(solved)),
        "claimed_unverified": len(claimed_unverified), "claimed_unverified_pct": pct(len(claimed_unverified)),
        "claimed_unverified_submissions": len(unverified_sol_subs),
        "solved_externally": len(solved_ext),
        "in_progress": len(in_progress), "in_progress_pct": pct(len(in_progress)),
        "statement_missing": len(statement_missing), "statement_missing_total": len(missing_stmt_all),
        "statement_missing_pct": pct(len(statement_missing)),
        "open": open_n, "open_pct": pct(open_n),
        "evidence_ladder": evidence_ladder,
        "verified_solutions": sum(1 for r in valid if is_machine_checked_solution(r)),
        "verified_milestones": sum(1 for r in valid if r.contribution_type == "milestone"),
        "problems_with_milestones": len(milestone_p),
        "problems_with_dead_ends": len(dead_p - solved),
        "dead_ends_documented": len(graveyard),
        "wet_lab_predictions": sum(1 for r in valid if r.contribution_type == "wet_lab_prediction"),
        "lab_confirmations": sum(1 for r in valid if r.contribution_type == "lab_confirmation"),
        "definitions": {
            "solved": "A merged solution backed by a passing machine check (compiled Lean 4 proof or passing registered verifier). Unverified .md/.py/.cpp claims are excluded and tracked separately under claimed_unverified. Reference baselines never count. Wet-lab predictions and experimental lab confirmations never count as formally solved.",
            "claimed_unverified": "Unsolved problems with a merged solution submission that has no passing machine check (.md, .py, .cpp or no proof file). Earns 0 points until verified.",
            "in_progress": "Unsolved problems with a verified milestone, an unverified solution claim, a merged reduction, spec audit, testable wet-lab prediction or lab confirmation, or at least one documented dead end.",
            "solved_externally": "Catalogue problems resolved outside Unsolved (resolution.type = external). Shown with credit to the external authors; never counted as platform solves or leaderboard points.",
            "statement_missing": "Catalogue stubs imported without a self-contained problem statement (statement_status = missing). Excluded from the open count until a statement is written.",
            "open": "Problems with a written statement and no verified progress yet.",
        },
    }


def main() -> int:
    ap = argparse.ArgumentParser(description="Build leaderboard.json, verified.json, empirical_track.json and graveyard.json from submissions/")
    ap.add_argument("--strict", action="store_true", help="exit 1 if any submission file is invalid")
    ap.add_argument("--verified-only", action="store_true",
                    help="write only web/data/verified.json (no verifier re-run, no leaderboard/graveyard rewrite)")
    args = ap.parse_args()

    if args.verified_only:
        payload = verified_showcase()
        changed = write_if_changed(VERIFIED_PATH, payload)
        c = payload["counts"]
        print(f"Verified showcase: {c['total']} entries ({c['lean4']} Lean 4, {c['machine']} machine) "
              f"across {c['problems']} problem(s) ({'updated' if changed else 'unchanged'})")
        return 0

    signer = Signer()
    graveyard = load_json(GRAVEYARD_PATH, [])
    curated = [g for g in graveyard if "source_submission" not in g]
    flagship = load_json(FLAGSHIP_PATH, [])
    audited_specs = sum(1 for p in flagship if p.get("spec_audit") == "verified_spec")

    results = [sl.check_submission(p, verifier_for) for p in sl.all_submission_files()]
    valid = [r for r in results if r.ok]
    for r in results:
        if not r.ok:
            print(f"Skipping invalid submission {r.path}: {'; '.join(r.errors)}", file=sys.stderr)

    generated = graveyard_entries(valid)
    curated_ids = {g["id"] for g in curated}
    merged = curated + [g for g in generated if g["id"] not in curated_ids]
    gy_changed = write_if_changed(GRAVEYARD_PATH, merged)

    refs = reference_entries(signer, curated, audited_specs)
    people = contributor_entries(valid, signer)
    contributors = sorted(people, key=lambda c: (-c["points"], c["handle"].lower())) + refs
    dates = [r.data["date"] for r in valid] + [SEED_DATE]
    progress = progress_summary(valid, merged)
    payload = {
        "updated_at": max(dates),
        "scoring_rules": {
            "verified_solution": sl.POINTS["solution"],
            "verified_milestone": sl.POINTS["milestone"],
            "anti_loophole_spec_audit": sl.POINTS["spec_audit"],
            "documented_dead_end": sl.POINTS["dead_end"],
            "milestone_reduction": sl.POINTS["reduction"],
            "independent_replication": sl.POINTS["replication"],
            "wet_lab_prediction": sl.POINTS["wet_lab_prediction"],
            "lab_confirmation": sl.POINTS["lab_confirmation"],
        },
        "certificates": {
            "content_addressing": "SHA-256 of canonical JSON (submission, verifier script and certificate body)",
            "signed": signer.enabled,
            "signature_scheme": "Ed25519" if signer.enabled else "none",
            "public_key_ed25519": signer.public_hex,
        },
        "note": (
            "Built by scripts/build_community.py from merged files in submissions/. "
            "Solutions and milestones on problems with a machine verifier are re-verified on every build; "
            "spec audits, reductions, wet-lab predictions, lab confirmations and dead ends are credited after maintainer review and merge. "
            "Entries marked as reference are baselines, not competitors. "
            + ("Certificates are Ed25519-signed." if signer.enabled else "Certificates are SHA-256 content hashes (not signed yet).")
        ),
        "progress": progress,
        "contributors": contributors,
    }
    lb_changed = write_if_changed(LEADERBOARD_PATH, payload)
    verified = verified_showcase(valid)
    vf_changed = write_if_changed(VERIFIED_PATH, verified)
    empirical = empirical_track(valid)
    em_changed = write_if_changed(EMPIRICAL_PATH, empirical)
    benchmark = model_benchmark(valid)
    bm_changed = write_if_changed(BENCHMARK_PATH, benchmark)
    print(f"Leaderboard: {len(people)} contributor(s) + {len(refs)} reference entries "
          f"({'updated' if lb_changed else 'unchanged'}); graveyard: {len(curated)} curated + "
          f"{len(generated)} from submissions ({'updated' if gy_changed else 'unchanged'}); "
          f"verified showcase: {verified['counts']['total']} entries "
          f"({verified['counts']['lean4']} Lean 4, {verified['counts']['machine']} machine, "
          f"{'updated' if vf_changed else 'unchanged'}); "
          f"empirical track: {empirical['counts']['problems_in_track']} problem(s), "
          f"{empirical['counts']['predictions']} prediction(s), "
          f"{empirical['counts']['confirmations']} confirmation(s) "
          f"({'updated' if em_changed else 'unchanged'}); "
          f"model benchmark: {benchmark['counts']['declared_submissions']} declared submission(s), "
          f"{benchmark['counts']['models']} model(s) ({'updated' if bm_changed else 'unchanged'}); "
          f"certificates {'Ed25519-signed' if signer.enabled else 'unsigned (SHA-256 only)'}; "
          f"{len(results) - len(valid)} invalid submission(s) skipped")
    return 1 if args.strict and len(valid) != len(results) else 0


if __name__ == "__main__":
    sys.exit(main())
