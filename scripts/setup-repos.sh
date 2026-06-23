#!/usr/bin/env bash
#
# setup-repos.sh
# --------------
# Creates the four project repos from the project-template, sets up the
# develop branch, and applies branch protection to main.
#
# PREREQUISITES (you do these once, manually):
#   1. GitHub Organization already created in the web UI.
#   2. `gh` CLI installed and authenticated:  gh auth login
#   3. `project-template` repo already pushed and marked as a Template
#      repository (Settings -> check "Template repository").
#
# USAGE:
#   ORG=your-org ./setup-repos.sh
#
set -euo pipefail

ORG="${ORG:?Set ORG=your-github-org before running}"
TEMPLATE="$ORG/project-template"
REPOS=(dingleandscat dinner-tonight fridgefairy glowlonggolf)

for repo in "${REPOS[@]}"; do
  echo "==> Creating $ORG/$repo from template..."
  gh repo create "$ORG/$repo" \
    --template "$TEMPLATE" \
    --private \
    --clone

  cd "$repo"

  echo "    Creating develop branch..."
  git checkout -b develop
  git push -u origin develop

  echo "    Applying branch protection to main..."
  gh api -X PUT "repos/$ORG/$repo/branches/main/protection" \
    --input - << JSON
{
  "required_status_checks": null,
  "enforce_admins": false,
  "required_pull_request_reviews": { "required_approving_review_count": 1 },
  "restrictions": null
}
JSON

  echo "    Done with $repo."
  cd ..
done

echo ""
echo "All repos created. Remaining manual steps:"
echo "  - Set secret values:  gh secret set VERCEL_TOKEN --repo $ORG/<repo>"
echo "  - Connect Lovable to each repo in Lovable's project settings."
