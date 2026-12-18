#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO="https://github.com/anjalipv97/habit_tracker.git"
BRANCH="capstone-final"
command -v git >/dev/null || { echo "Install Git first."; exit 1; }
command -v rsync >/dev/null || { echo "Install rsync first."; exit 1; }
echo "Target: $REPO"
echo "Branch: $BRANCH (new branch; no force push and no main/master overwrite)"
read -r -p "Continue to clone and stage changes? [y/N] " answer
[[ "$answer" =~ ^[yY]$ ]] || exit 0
TMP="$(mktemp -d "${TMPDIR:-/tmp}/habitt-release.XXXXXX")"
echo "Review clone: $TMP"
git clone "$REPO" "$TMP/repo"
cd "$TMP/repo"
if git show-ref --verify --quiet "refs/remotes/origin/$BRANCH"; then
  echo "Remote $BRANCH already exists. Review it manually; this script does not overwrite branches."
  exit 1
fi
git checkout -b "$BRANCH"
rsync -a --exclude='.git/' --exclude='node_modules/' --exclude='.expo/' --exclude='dist/' --exclude='.env*' --exclude='*.jks' --exclude='*.p8' --exclude='*.p12' --exclude='*.mobileprovision' --exclude='.DS_Store' --exclude='android/' --exclude='ios/' "$ROOT/" "$TMP/repo/"
git add -A
git status --short
git diff --cached --stat
read -r -p "Commit these staged changes and publish the new branch? [y/N] " publish
[[ "$publish" =~ ^[yY]$ ]] || { echo "Not pushed. Staged clone: $TMP/repo"; exit 0; }
git commit -m "Complete Habitt mobile capstone implementation and documentation"
git push -u origin "$BRANCH"
echo "Published: https://github.com/anjalipv97/habit_tracker/tree/$BRANCH"
echo "Open the branch in GitHub to verify it and optionally merge via pull request."
echo "Local review clone retained: $TMP/repo"
