# AURUM Social — V3000 release candidate
## Scope
Free-play simulated casino; adults only by self-declaration. Eight local games. No payments, prizes, sweepstakes or redemption. No claim of certified randomness or regulatory approval. Original raster artwork was generated with procedural 3D geometry and lighting. It is not licensed photography, and visual parity with commercial products is unverified.
## Build and test
From this folder: node --test engine.test.mjs release.test.mjs; node --check game.mjs; node --check sw.js. Serve locally using a static HTTP server and test on Safari and Chromium. Test offline after the initial full load. Native scaffolding is in native/. Use Node 22+ and the Capacitor 8 setup instructions. In native/: npm install; npm run add:ios (macOS/Xcode), npm run add:android (Android Studio), npm run sync. Run the projects and generate real store artifacts with authorized signing credentials. No native package has been compiled or signed by this change. Verify actual dependency versions and lockfile; review dependencies and native security before distribution. The package identifier is provisional. Apple may reject a simple web wrapper under minimum functionality guidelines; native feature set and app-specific review evidence must be validated.
## Release gates — do not mark complete without evidence
- Real device tests: iPhone and iPad where supported, representative Android phones/tablets, rotation, small viewport, offline, storage blocked, accessibility, performance, cold launch, suspend/resume.
- Test every game and state transition including empty credits, active blackjack hand, reset, session limit and reload. Independently verify all math and odds.
- Produce and review final app icons, native splash screens, screenshots, store descriptions, age ratings (simulated gambling), privacy disclosures, app support URL and applicable policy compliance. Verify trademark and asset rights.
- Sign and archive iOS app; build signed Android App Bundle; use TestFlight and Play testing tracks; satisfy applicable account-specific testing and submission requirements. Confirm all store metadata, real support contact, policy review and approval. No real-money feature without separate licensing/legal review and infrastructure.
## Official references
Apple: https://developer.apple.com/app-store/review/guidelines/
Apple age ratings: https://developer.apple.com/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions
Google: https://support.google.com/googleplay/android-developer/answer/9877032
Google testing: https://support.google.com/googleplay/android-developer/answer/14151465
Capacitor: https://capacitorjs.com/docs/getting-started

## Browser regression suite
Run `cd qa && npm install && npx playwright install --with-deps chromium webkit && npm test` from the project folder. The suite targets both browser engines, all eight game rounds, navigation, search, layout overflow, adult confirmation, session pause/resume, persisted settings and Chromium offline gameplay. Native-device verification remains separate. Candidate icon sizes 180, 192, 512 and 1024 are provided in icons/; final native artwork and platform asset catalogs are not yet validated.

## Signature game experience (V1000000000)
Art-led game library, redesigned cards with rank and suit, pip-rendered dice, original reel symbols and a numbered European wheel with actual selected outcome highlighted. Gameplay mathematics and no-real-value limits are unchanged. Source integration validated; browser, physical-device and commercial artwork comparison require evidence. Version name is a consolidated milestone, not a count of separate releases.

## Casino Floor edition
Original synthesized card slide, dice rattle, mechanical reel and wheel sounds, opt-in audio, adjustable volume, local preference, quiet neutral settlement cue for every outcome, and no background audio or copied casino sounds. Result animations show only engine-generated results; reduced motion is honored. No real-money functionality, new prize rules, or fabricated wins. Sound policy unit tests and UI tests included; actual acoustic quality, iOS/Android sound behavior and visual comparison to Potawatomi casino machines remain unverified.

## Studio collection — 20261128
Implemented a shelf-based lobby with a distinct violet/gold identity, locally bundled public-domain playing-card sprite, CC0 table art, chips, gem illustrations and Kenney recorded foley with synthesized fallback. See ASSET-CREDITS.html. Eight playable titles retained; game math unchanged. This is a visual and audio candidate, not parity with the 1,500+ titles advertised by HelloMillions. Source-level integration only; browser rendering, audio quality and release approval require independent verification.
