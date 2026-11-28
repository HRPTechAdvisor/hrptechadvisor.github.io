# HRP Challenge Lab
Six original, independent browser prototypes inspired by common product categories, not copied contest submissions. No third-party code or game assets included. Public browser code is inspectable. Commercial readiness requires rights review, customer validation, accessibility and device QA; no billing or competition submission. No claim that they meet any current competition requirements.
| Product | Problem / proof | Commercial hypothesis |
|---|---|---|
| DealScope | Filter, rank and deduplicate sample/imported offers; no live verification | Merchant catalog analytics, subject to authorized feeds |
| Turkey Dash | Original runner, jump/restart/score/local record | Licensed arcade mini-game |
| PixelPress | Recompress static PNG IDAT, verify bytes, preserve metadata, never increase size | Local image pipeline tool; no benchmark supremacy claimed |
| Diff Studio | Exact bounded line edit script, reconstruct both sides | Developer utilities bundle |
| BlockForge | Original top-down terrain sandbox with mining/placement/inventory/save | Small game license; not Minecraft or 3D |
| Household Ledger | Add/remove monthly income and expenses, save/export locally | Privacy-first budget tool |
No prices, paying customers, prize eligibility or profitability established. Browser storage is not encrypted. Test with `node --test portfolio/challenge-lab/core.test.mjs`.

## Release candidate improvements
Responsive interface, local offer persistence and export, minimum discount filtering, budget category breakdown and JSON restore, downloadable line diff, sample PNG and before/after previews, block export and scrollable touch world, runner start/pause/visibility handling, scoped CSP. CI adds desktop and phone-size Chromium functional checks for all six products. Browser test dependencies are development-only. Browser checks are not physical-device QA or security certification. No real-money commerce, live feeds, 3D engine or AAA certification. The current public preview remains free.
