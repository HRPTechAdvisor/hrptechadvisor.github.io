#!/usr/bin/env bash
# Read-only source acquisition. No installation, execution, forks or live trading.
set -euo pipefail
mode=${1:---plan}
[[ "$mode" == --plan || "$mode" == --apply ]] || { echo 'Use --plan or --apply'; exit 2; }
root="${HRP_QUANT_WORKSPACE:-$HOME/hrp-quant-foundations}"
if [[ "$mode" == --apply ]]; then mkdir -p "$root"; fi
while IFS='|' read -r upstream rev; do
  name="${upstream//\//-}"
  target="$root/$name"
  echo "$mode $upstream @ $rev -> $target"
  [[ "$mode" == --apply ]] || continue
  if [[ -e "$target" ]]; then echo 'Existing directory; unchanged'; continue; fi
  mkdir "$target"
  git -C "$target" init -q
  git -C "$target" remote add origin "https://github.com/$upstream.git"
  git -C "$target" fetch --depth=1 origin "$rev"
  git -C "$target" checkout --detach FETCH_HEAD
  [[ "$(git -C "$target" rev-parse HEAD)" == "$rev" ]]
done <<'HRP_SOURCES'
QuantConnect/Lean|c1c7ef32ed2cbcf65c7b81ad73d7f70bce97a3fb
microsoft/qlib|54355232463878d2eebb91fe0ee5fa7fa1f5976c
nkaz001/hftbacktest|5f3ec40b2afb764e0fea112f941ed85523ef4e88
hummingbot/hummingbot|3351adad0a09f6a57a202219d3e52fe794672421
microsoft/RD-Agent|484776c211e4fbbeef03e0ec00d6bbee7362a4f4
HRP_SOURCES
echo 'Source evaluation only. No upstream software executed. Review licenses and dependencies before use.'
