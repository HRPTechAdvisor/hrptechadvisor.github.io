# Privacy and data safety review — draft, not a final policy

Current source: no explicit player account registration, analytics SDK, advertisements or purchases. Saves use WebView local storage. Internet access is used for graphics libraries and models from third-party HTTPS hosts (currently jsDelivr and Tevy); such requests can reveal network identifiers and device/browser request information to those services. A complete dependency and network audit is outstanding. Do not declare "no data collected" or publish a privacy policy until actual behavior and third-party terms are reviewed. Confirm whether any assets introduce additional hosts. Document retention, deletion, support contact and age audience accurately. No real-money purchase functionality is currently implemented.

## Device test matrix
- Start and resume with supported Android WebView version.
- Verify high-detail model loading and report failures honestly.
- Test airplane mode, weak connection, repeated starts and context loss.
- Test two-finger controls, back navigation, rotation and sound.
- Verify save persists after process restart and that deleting data clears it.
- Verify missions, rewards, purchases, and no duplicate claim.
- Record FPS, memory, thermal behavior and actual screenshots.
