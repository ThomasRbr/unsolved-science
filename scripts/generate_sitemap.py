#!/usr/bin/env python3
"""Generate web/sitemap.xml for Unsolved Science static routes."""
from __future__ import annotations

import datetime as dt
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "web" / "sitemap.xml"
BASE = "https://unsolvedscience.org"

ROUTES = [
    ("/", "1.0", "daily"),
    ("/problems/", "0.9", "daily"),
    ("/verified/", "0.9", "daily"),
    ("/leaderboard/", "0.8", "daily"),
    ("/graveyard/", "0.8", "daily"),
    ("/how-it-works/", "0.7", "weekly"),
    ("/methodology/", "0.8", "weekly"),
    ("/map/", "0.7", "weekly"),
    ("/benchmark/", "0.7", "daily"),
]


def main() -> int:
    today = dt.date.today().isoformat()
    lines = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for path, prio, freq in ROUTES:
        lines.append("  <url>")
        lines.append(f"    <loc>{BASE}{path}</loc>")
        lines.append(f"    <lastmod>{today}</lastmod>")
        lines.append(f"    <changefreq>{freq}</changefreq>")
        lines.append(f"    <priority>{prio}</priority>")
        lines.append("  </url>")
    lines.append("</urlset>")
    OUT.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"Wrote {OUT} with {len(ROUTES)} routes.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
