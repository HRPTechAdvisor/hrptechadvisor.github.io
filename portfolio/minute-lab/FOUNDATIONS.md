# Quantitative foundation evaluation
These are real upstream repositories, pinned to inspected branch revisions for evaluation. Source-level license metadata is not complete commercial clearance. Retain upstream notices, check dependencies and data permissions, and never claim the inherited code as exclusively original. Full engines are not installed or executed. The new GitHub Actions workflow acquires pinned Git objects and root notices, then integrates Qlib's exact risk_analysis function in a narrow namespace on synthetic MinuteLab results. Verification is pending until CI completes. No credentials, live orders, or automatic funding. Evaluate LEAN event replay, Qlib held-out ML baselines, HftBacktest order-book execution realism, Hummingbot's offline/paper execution architecture, and RD-Agent experiment reproducibility on authorized/synthetic inputs. Reject any candidate without reproducible after-cost evidence. Trading volume, gross rewards and simulated performance are not net profit.

## QuantConnect/Lean
- Revision: c1c7ef32ed2cbcf65c7b81ad73d7f70bce97a3fb
- License metadata: Apache-2.0
- Intended use: Event-driven backtesting and brokerage modeling
- Evidence: Provider documents live deployment and hedge-fund use, not independently audited strategy profit.
- Source: https://www.quantconnect.com/

## microsoft/qlib
- Revision: 54355232463878d2eebb91fe0ee5fa7fa1f5976c
- License metadata: MIT
- Intended use: Machine-learning quantitative research
- Evidence: Published model benchmarks and research workflows, not verified real-money returns.
- Source: https://github.com/microsoft/qlib

## nkaz001/hftbacktest
- Revision: 5f3ec40b2afb764e0fea112f941ed85523ef4e88
- License metadata: MIT
- Intended use: Queue and latency-aware order-book backtesting
- Evidence: Real-world crypto examples; profitability not independently verified.
- Source: https://github.com/nkaz001/hftbacktest

## hummingbot/hummingbot
- Revision: 3351adad0a09f6a57a202219d3e52fe794672421
- License metadata: Apache-2.0
- Intended use: Market-making engine
- Evidence: Project reported $640k+ in gross liquidity-mining rewards to 2,000+ users in Q2 2021 roadmap; not net profits.
- Source: https://hummingbot.org/blog/hummingbot-roadmap---q2-2021/

## microsoft/RD-Agent
- Revision: 484776c211e4fbbeef03e0ec00d6bbee7362a4f4
- License metadata: MIT
- Intended use: Automated research experimentation
- Evidence: Research automation framework; no independent net-profit evidence.
- Source: https://github.com/microsoft/RD-Agent

## Automated integration
The workflow verifies revisions, retains upstream notices, runs only the inspected Qlib function (MIT) with explicit N=1 and arithmetic accumulation, independently checks mean, sample standard deviation, realized drawdown, and normalized total P/L, then uploads machine-readable evidence. It does not claim full Qlib integration, use a brokerage adapter or download market data. The other four are acquisition and evaluation candidates, not integrated trading engines. No credentials or deployment services are required.
