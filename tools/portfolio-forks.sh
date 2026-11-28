#!/usr/bin/env bash
# Fork vetted candidates with their upstream history and licenses intact.
set -euo pipefail
mode=${1:---plan}
case "$mode" in --plan|--apply) ;; *) echo "Usage: bash tools/portfolio-forks.sh [--plan|--apply]" >&2; exit 2;; esac
command -v gh >/dev/null || { echo 'GitHub CLI is required.' >&2; exit 1; }
owner=HRPTechAdvisor
account=$(gh api user --jq .login)
[[ "${account,,}" == "${owner,,}" ]] || { echo "Wrong GitHub account: $account" >&2; exit 1; }
while IFS='|' read -r upstream target expected; do
  [[ -n "$upstream" ]] || continue
  license=$(gh api "repos/$upstream" --jq '.license.spdx_id // "UNKNOWN"')
  archived=$(gh api "repos/$upstream" --jq '.archived')
  if [[ "$license" != "$expected" || "$archived" != false ]]; then
    echo "SKIP $upstream: license changed or archived ($license)"
    continue
  fi
  if gh repo view "$owner/$target" --json nameWithOwner >/dev/null 2>&1; then
    echo "EXISTS $owner/$target; not modifying"
    continue
  fi
  echo "$mode $upstream -> $owner/$target ($license)"
  if [[ "$mode" == --apply ]]; then
    gh repo fork "$upstream" --fork-name "$target" --clone=false --remote=false --default-branch-only
    echo "Fork requested: https://github.com/$owner/$target"
    sleep 3
  fi
done <<'HRP_CANDIDATES'
langflow-ai/langflow|HRP-Intelligence-Foundation|MIT
hoppscotch/hoppscotch|HRP-DevSuite-Foundation|MIT
apache/superset|HRP-Analytics-Foundation|Apache-2.0
kestra-io/kestra|HRP-Automation-Foundation|Apache-2.0
excalidraw/excalidraw|HRP-Canvas-Foundation|MIT
node-red/node-red|HRP-IoT-Foundation|Apache-2.0
godotengine/godot|HRP-GameEngine-Foundation|MIT
jitsi/jitsi-meet|HRP-Meet-Foundation|Apache-2.0
HRP_CANDIDATES
echo 'Done. Check your repository list. Forks are public upstream foundations, not finished or exclusive HRP products.'
