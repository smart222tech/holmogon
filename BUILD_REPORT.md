# Build Report

## BUILD REPORT — Build 003

**Date:** 2026-12-26  
**Project:** Holmogon WebView  
**Version:** 1.0.3  
**Publisher:** PVUL

### 1. Completed changes

- Added a Release Android App Bundle task for Google Play.
- Added optional secure upload-key signing from GitHub Actions secrets.
- Kept the debug APK build for direct installation and testing.
- Upgraded Android Gradle Plugin to 8.13.2 and Gradle to 8.13.
- Updated compileSdk and targetSdk to Android 16 (API 36).
- Incremented versionCode to 4 and versionName to 1.0.3.
- Added Play Store release instructions and Git ignore protections for signing material.

### 2. New features

- CI produces both an installable debug APK and a Release AAB.
- Once upload-key secrets are configured, CI signs the AAB with the Google Play upload key.

### 3. Bug fixes

- Replaced targetSdk 28 with API 36, bringing the app configuration in line with the Google Play new-app submission target effective 31 August 2026.

### 4. Visual and gameplay improvements

- No gameplay or UI behavior was intentionally changed.
- Existing launcher branding and game assets are preserved.
- Android 16 edge-to-edge layout still requires device QA.

### 5. Technical improvements

- Android Gradle Plugin 8.13.2 supports API 36; Gradle 8.13 meets its minimum Gradle requirement.
- CI installs Android SDK 36 and build tools 36.0.0.
- Signing secrets are injected at build time and the keystore is stored only in the ephemeral GitHub runner.
- Keystore extensions and generated build output are ignored by Git.

### 6. Build status

- **Build:** 003
- **Version:** 1.0.3
- **versionCode:** 4
- **Target SDK:** 36
- **GitHub Actions:** Successful — run 25.
- **APK:** Debug APK generated and published.
- **AAB:** Release AAB generated and published.
- **Signing:** Not configured. The published AAB is unsigned and cannot be uploaded to Google Play yet.
- **Release:** `webview-25`.
- **Tests performed:** CI completed debug APK build, release bundle build, and non-empty output checks.
- **Play Console:** Not connected; upload and store listing are manual.
- **Known limitation:** User must create/back up the upload keystore and configure repository secrets before generating a signed upload AAB.

### 7. What to improve next

1. **Signed AAB validation** — Configure upload key, rerun CI, and inspect bundle signing. **Priority: Critical.** Required for Play upload.
2. **Android 16 runtime QA** — Verify edge-to-edge, status/navigation bars, WebView viewport, and touch controls. **Priority: High.** Target API changes can affect screen layout.
3. **Play Console preparation** — Complete app listing, screenshots, privacy policy, Data safety, content rating, and internal testing. **Priority: High.** Required before public launch.

### 8. Long-term roadmap

- Internal testing track and pre-launch report.
- Save-data reliability and recovery/export.
- Achievements and statistics.
- Additional vehicles, environments, and progression polish.

### 9. Recommended next build

**Build 004 — Signed Play bundle and Android 16 compatibility QA**
- Configure upload-key GitHub secrets without committing credentials.
- Generate and verify a signed AAB.
- Test on Android 16 and existing supported Android devices.
- Address edge-to-edge or WebView compatibility issues found in testing.
