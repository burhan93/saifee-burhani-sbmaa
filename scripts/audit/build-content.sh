#!/usr/bin/env bash
# Rebuild src/content/pages/*.json from the audited legacy snapshots (docs/audit/content/*.md).
set -euo pipefail
cd "$(dirname "$0")/../.."
python3 scripts/audit/md-to-blocks.py docs/audit/content src/content/pages
python3 scripts/audit/patch-blocks.py
# Legacy URLs that are redirected or hand-built have no generic content page.
rm -f src/content/pages/{home-v2,home-v3,privacy-policy,author__sfbmasa,category__past-events}.json
