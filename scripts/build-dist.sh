#!/usr/bin/env bash
set -euo pipefail

rm -rf .dist
mkdir -p .dist/assets/css .dist/assets/js .dist/assets/images

cp *.html robots.txt sitemap.xml CNAME _headers _routes.json _redirects .dist/
cp assets/css/* .dist/assets/css/
cp assets/js/* .dist/assets/js/
find assets/images -maxdepth 1 -type f -exec cp {} .dist/assets/images/ \;
