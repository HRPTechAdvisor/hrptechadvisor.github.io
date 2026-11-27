# Neon Coast upstream source library
This isolated branch collects candidate upstream source snapshots, not shipped APK/IPA files or proprietary store binaries. The manifest is a seed, not a complete list of Android or iOS games. Google Play and Apple's App Store do not expose a complete open-source source-code inventory.

`python3 collect.py` downloads Git-tracked source trees from the eight catalog candidates, records exact revision and SHA256, and preserves tracked licensing files. It does not initialize submodules, fetch LFS objects, build projects, execute upstream code or modify Neon Coast. GitHub Actions exposes successful snapshots and a manifest as an artifact. Failures are recorded individually.

Repository-level licenses are preliminary metadata only; do not assume bundled artwork, audio, fonts, libraries, trademarks or all files share that license. Review file-level notices and dependencies before integrating. MIT/BSD/Apache code generally allows commercial use subject to conditions including notices. GPL and unclear-license projects are deliberately listed separately, not automatically downloaded or linked into the game. No proprietary GTA, Final Fantasy, Asphalt, Dragon Ball or other closed source is copied.

Choose one native engine; reuse compatible components after review rather than combining multiple entire engines. Source snapshots alone do not improve graphics. No store publication or paid service is enabled. This branch is publicly hosted; do not upload confidential material.
