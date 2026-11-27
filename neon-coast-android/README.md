# Neon Coast 2097 — Android alpha
This is an Android WebView package for District One v0.7, not the Unreal Engine native game. The HTML game is bundled; enhanced 3D assets and engine libraries still load over HTTPS. A basic renderer is available when assets cannot load. No ads, accounts or paid server are added.

## Build
Android Studio or JDK 17, Android SDK 36, Gradle 8.13. Run from this directory:
`gradle :app:assembleDebug :app:bundleRelease`

The APK is debug-signed for testing. Release AAB is unsigned and cannot be uploaded as-is. Keep a private release signing key under the owner's control; never commit keys. CI debug keys may change between builds, requiring uninstall/reinstall (which erases local app progress). Browser saves are separate from app saves. Device test required.

GitHub Actions builds on this branch. Open its completed run and download the APK artifact, unzip it, install on your authorized Android device. Android developer verification and device policy may affect sideloading.

## Release gates
- Real-device graphics, controls, audio, save and resume testing; thermal and memory profiling.
- Validate asset licenses and bundle or stream production assets reliably.
- Native Unreal project integration and Android cook if targeting AAA visuals.
- Signing, target API review, privacy/data safety declarations, age rating, screenshots, closed testing and store submission. No Play listing created.
