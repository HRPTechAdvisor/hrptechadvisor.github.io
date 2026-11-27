# Production roadmap and acceptance gates

Platform strategy: use City Sample on Windows for the console-grade visual baseline, then build a separate optimized Android content/cook profile. Mobile deferred Vulkan, baked/probe lighting, simplified materials, LODs, reduced crowd density, texture streaming. Desktop ray-traced features must be optional. Phone access to the PC build may instead use GPU-hosted streaming; this requires a running gaming PC or paid GPU service.

| System | Foundation | Next acceptance test |
|---|---|---|
| World | City Sample World Partition | One dense original district with uninterrupted traversal |
| Characters | City Sample crowd; original hero TBD | Animation locomotion, traversal, facial rig and touch camera |
| Vehicles | City Sample Chaos vehicle physics | Enter/exit, 3 tuned vehicles, damage, camera, audio |
| Contracts | Native code in plugin | Complete and reload a three-stage campaign in editor |
| Pursuit | Native heat state in plugin | Spawn/respond/search/lose police using AI perception |
| Economy | Native cash and purchase state | Stores, garages, inventory UI, one-time payouts |
| Combat | Health state only | Animation, hit detection, AI, damage reactions |
| Audio | Sample vehicle/ambient sound | Original licensed music, dialogue and spatial effects |
| UI | Blueprint event API | Map, mission tracker, menus, accessibility, touch controls |
| Persistence | Native local profile | Crash-safe saves, migrations, checkpoints, world state |
| Multiplayer | Not implemented | Authority, replication, backend, moderation, security |
| Android | Not packaged | Physical-device test: sustained 30 fps at chosen quality, thermal and memory profile |
| PC/console | Not packaged | Profile a stable 60 fps target on agreed hardware; console SDK approval required |

## Content requirements
Original story, districts, businesses, signage, characters, music and trademarks. Use licensed commercial-use assets, track sources/licenses, and do not commit proprietary Rockstar code or third-party asset binaries unless their licenses permit redistribution. City Sample is obtained directly from Fab.

## First milestone
A 10-minute playable vertical slice, one district, one controllable hero, three vehicles, repeatable contracts, responsive police AI, a store, save/load and a working HUD. No placeholder assets visible in the target slice. Capture real-device footage and profiling metrics before claiming visual quality or performance.
