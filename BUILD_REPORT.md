# Build Report

## BUILD REPORT — Build 002

**Date:** 2026-12-26  
**Project:** Holmogon WebView  
**Version:** 1.0.2  
**Publisher:** PVUL

### 1. Completed changes

- Created a custom Holmogon launcher icon using native Android vector resources.
- Added adaptive icon resources for modern Android launchers.
- Added legacy vector mipmap icons for older Android versions.
- Connected launcher icon and round icon in AndroidManifest.xml.
- Increased Android versionCode from 2 to 3 and versionName from 1.0.1 to 1.0.2.
- Updated project documentation.

### 2. New features

- The installed Holmogon app now has its own launcher identity instead of relying on the generic/default Android icon.

### 3. Bug fixes

- Fixed missing launcher icon configuration in the Android application manifest.

### 4. Visual and gameplay improvements

- Added a distinctive mountain-road and vehicle motif with a dark navy base and warm yellow/orange accents.
- Supplied foreground/background layers for adaptive launcher icon rendering.
- Gameplay, physics, and in-game screens were intentionally left unchanged.

### 5. Technical improvements

- Uses Android adaptive icon XML resources on Android 8.0+.
- Uses vector mipmap fallback resources for legacy launcher compatibility.
- Both `android:icon` and `android:roundIcon` are configured.

### 6. Build status

- **Build:** 002
- **Version:** 1.0.2
- **versionCode:** 3
- **Source:** Launcher assets, manifest, and version metadata committed.
- **Android build:** Pending GitHub Actions verification.
- **Tests performed:** Inspected Android manifest, Gradle configuration, and resource tree. No physical-device launcher test has yet been performed.
- **APK / release:** To be recorded after CI completes.
- **Known limitation:** Final icon masking/cropping can vary by Android launcher and needs device verification.

### 7. What to improve next

1. **Android gameplay regression and save reliability** — Test start/pause/resume/restart/menu and persistence of coins/settings across restarts. **Priority: High.** Protects core play and saved progress.
2. **Launcher icon device review** — Check icon masking, round icon, and scaling on the target Samsung launcher. **Priority: Medium.** Ensures consistent branding.
3. **HUD and touch-layout review** — Check different aspect ratios and safe areas. **Priority: Medium.** Improves usability across devices.

### 8. Long-term roadmap

- Achievement and statistics system.
- More vehicle/map content with balanced progression.
- Optional save export or cloud backup.
- Automated smoke tests for WebView startup and gameplay transitions.

### 9. Recommended next build

**Build 003 — Android gameplay regression and save reliability**
- Verify start, pause, resume, restart, and return-to-menu transitions.
- Verify persistence of coins, language, selected vehicle/map, and upgrades across app restarts and updates.
- Add lightweight automated checks for critical startup and menu state behavior.
- Keep gameplay content and physics unchanged during this stability-focused build.
