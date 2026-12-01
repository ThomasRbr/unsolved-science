# Maintainer Anonymity & Maintenance-vs-Contribution Separation Audit

Date: 2026-12-01  
Baseline commit: `01f52c67` (`main`)

## Scope
Audit of `web/` (HTML, JS, CSS, JSON, `agent.txt`, `llms.txt`, `_headers`, `404.html`), `scripts/build_community.py`, `web/assets/live-feed.js`, and the last 50 commits on `main` to verify strict separation between repository maintenance and public community contributor metrics.

Note: Repository URLs (`github.com/<owner>/unsolved-science`) are expected and excluded from findings. Personal names and private handles are intentionally omitted from this committed report.

---

## 1. Public Site (`web/`) & Data Findings

| File | Line(s) | Issue | Proposed Fix |
|---|---|---|---|
| `web/data/verified.json` | 19, 27 | Maintainer account appeared as `"handle"` and clickable `"handle_url"` profile link on `ARXC-30003`. | Route through `web/data/maintainers.json`: display `"handle": "the maintainers"` and `"handle_url": null`. |
| `scripts/build_community.py` | `contributor_entries()` | Maintainer account could appear as a scored contributor on the public leaderboard from `submissions/solutions/ARXC-30003/okidoki9903-lean4-conjecture-8-formalization.json`. | Exclude all accounts listed in `web/data/maintainers.json` from `contributor_entries()`. External contributor scores are unchanged. |
| `scripts/build_community.py` | `verified_showcase()` | Emitted raw maintainer handle and GitHub profile URL for maintainer-authored entries. | Replace maintainer handles with `"the maintainers"` and set `handle_url = None`. |
| `web/assets/live-feed.js` | 433, 510, 626 | Live gauges (*Contributors*, *Open PRs*, *Verified & Merged*) and *"Someone is working on this problem right now"* badges counted maintenance/bot PRs alongside community submissions. | Fetch `/data/maintainers.json` as the single source of truth and filter excluded accounts via `communityPulls()`. |
| `web/` (all other files) | — | Zero occurrences of personal names or private handles found outside repository URLs (`github.com/<owner>/unsolved-science`). | Add `tests/test_anonymity.py` in CI reading forbidden strings from workflow env (`ANONYMITY_FORBIDDEN_STRINGS`) rather than hardcoding them in code. |

---

## 2. Historical Git Commits (Last 50 on `main` — Listed Only, Never Rewritten)

- **Author field:** Recent maintenance commits are authored `Unsolved Maintainer <maintainers@unsolved.science>`.
- **Committer field finding:** All 50 recent commits merged through GitHub's rebase-merge API carry the authenticated GitHub account's display name and GitHub noreply address in the **Git committer** header (GitHub's rebase-merge button rewrites the committer header to the merging GitHub account).
- **No history rewrite performed.** Going forward, this can be avoided by either (a) merging from a dedicated maintainer/organization account whose GitHub profile name is neutral, or (b) performing fast-forward merges locally with `git config user.name "Unsolved Maintainer"` and `git config user.email "maintainers@unsolved.science"`.
