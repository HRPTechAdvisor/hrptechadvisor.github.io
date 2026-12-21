# Luxury Life Tycoon — native Unreal foundation
Separate single-player prototype; does not replace the Roblox Luau edition or browser preview. Open LuxuryLifeTycoon.uproject in Unreal 5.8 with the C++ toolchain installed, rebuild, then Play in Editor. Uses an engine blank map and generates a city on game start. If the engine blank map is not available, create and save an empty level and set it in Project Settings > Maps & Modes.

Controls: WASD, mouse, Space jump, E interact, C craft, B build. Start with $1,000; acquire stores for $250; receive $25 every five seconds per store. Gather wood and stone; craft bricks; place construction blocks. Graybox meshes are engine-provided placeholders. Local session only; no saves, multiplayer, vehicle physics, mobile support, final art, monetization or published build.

References (not vendored dependencies): Roblox Unreal migration guide https://create.roblox.com/docs/unreal ; Epic gameplay framework https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-framework-quick-reference-in-unreal-engine ; GeeksforGeeks https://www.geeksforgeeks.org/ for algorithm study, subject to https://www.geeksforgeeks.org/legal/terms-of-use/ . No third-party code copied; use separately verified permissive licenses and retain notices before integrating external code/assets.

Existing browser preview: https://hrptechadvisor.github.io/luxury-life-tycoon/city/index.html

Verification required: Unreal build, PIE startup, movement, light and camera, resource and purchase interactions, craft/build occupancy, 5-second income, performance and packaging. No Unreal execution verified by this source-only change.
