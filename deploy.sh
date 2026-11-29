#!/usr/bin/env bash
set -e

cd "$(dirname "$0")"

echo "=== 1. Checking git identity ==="
git config user.name "Baswaraj Patil"
git config user.email "jayshrienterprises2014@gmail.com"

echo "=== 2. Staging all files ==="
git add -A

echo "=== 3. Committing files to main ==="
if git rev-parse --verify HEAD >/dev/null 2>&1; then
  echo "Commit already exists on HEAD."
else
  git commit -m "Initial website release for Jayshri Enterprises"
fi

git branch -M main

echo "=== 4. Configuring remote origin ==="
if git remote | grep -q origin; then
  git remote set-url origin https://github.com/jayshrienterprises/jayshrienterprises.github.io.git
else
  git remote add origin https://github.com/jayshrienterprises/jayshrienterprises.github.io.git
fi

echo "=== 5. Pushing to GitHub (origin main) ==="
git push -u origin main

echo "=== 6. Enabling GitHub Pages & Custom Domain ==="
gh api -X POST repos/jayshrienterprises/jayshrienterprises.github.io/pages -f build_type=legacy -f 'source[branch]=main' -f 'source[path]=/' 2>/dev/null || true
gh api -X PUT repos/jayshrienterprises/jayshrienterprises.github.io/pages -f cname=jayshrienterprises.in

echo ""
echo "=== Deployment Succeeded! ==="
echo "Your website will be live at: https://jayshrienterprises.in"
