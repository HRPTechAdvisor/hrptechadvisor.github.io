# Neon Coast 2097 — release preparation (HOLD)
No store publication or developer account registration is authorized at this stage. This source is hosted in a public GitHub repository; build artifacts are testing artifacts, not confidential distribution. No payment, production deployment or store submission is part of this workflow.

## Build products
- Debug APK: install and test on an authorized Android device.
- Unsigned release AAB: build candidate only.
- Signed release AAB: create locally after choosing and securing an upload key. Do not upload to a store yet.

The current build is a WebView-based alpha with remote asset dependencies, not a native AAA title. Do not market it as finished or as equivalent to other commercial games.

## Signing (owner-controlled)
Install JDK 17 and the matching Gradle/Android SDK tools. In a private local terminal generate an upload key once:
```
keytool -genkeypair -v -keystore neon-coast-upload.jks -alias neoncoast -keyalg RSA -keysize 2048 -validity 10000
```
Store the key and recovery information securely off-repository. Set NC_KEYSTORE to the absolute path and NC_KEYSTORE_PASSWORD, NC_KEY_ALIAS, NC_KEY_PASSWORD in your local environment through a secure prompt or secret manager. Do not paste passwords or key contents into chat or source control. Run `gradle :app:bundleRelease` from the Android project. Confirm signing with `jarsigner -verify -verbose -certs app/build/outputs/bundle/release/app-release.aab`. Do not mistake a successful unsigned build for a signed one. Clear temporary environment variables afterward.

## Release gates (not yet passed)
- Build verification and real-device install, launch, rendering and controls.
- Test lifecycle, audio, save/reload, poor connectivity and GPU context loss.
- Measure frame rate, memory and thermal stability; fix defects.
- Audit all external libraries, models, textures, licensing, network destinations and data flows; bundle assets or provide reliable delivery.
- Capture actual device screenshots and gameplay footage; no concept art substituted for screenshots.
- Create accurate privacy policy, data safety declaration and age/content rating.
- Check current Play target API and packaging requirements at submission time.
- Owner approval, developer account, identity verification, signing and required testing before any submission.

The native Unreal branch is a separate development effort, not packaged in this app.
