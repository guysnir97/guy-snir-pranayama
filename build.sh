#!/bin/sh
# Copies only the files the live site needs into dist/ (no README, no dev settings).
# Upload the dist folder, or point the host's "publish directory" at it.
set -e
cd "$(dirname "$0")"
rm -rf dist
mkdir -p dist
cp -R index.html 404.html robots.txt _headers css js img dist/
echo "Ready: $(find dist -type f | wc -l | tr -d ' ') files in dist/ ($(du -sh dist | cut -f1))"
