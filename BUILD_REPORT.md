# Build Report

## BUILD REPORT — Build 001

**Date:** 2026-12-26  
**Project:** Holmogon WebView  
**Version:** 1.0.1  
**Publisher:** PVUL

### 1. Completed changes

- Added an explicit CSS rule that hides the menu whenever its HTML `hidden` attribute is active.
- Increased Android `versionCode` from 1 to 2.
- Updated Android `versionName` from 1.0 to 1.0.1.
- Added the project's persistent development documentation.

### 2. New features

- No new gameplay feature. This build restores the intended start-screen transition so the gameplay view can become visible after pressing Start.

### 3. Bug fixes

- Fixed the start menu overlay remaining on top of active gameplay. The CSS flex layout had overridden the default hidden-element behavior.

### 4. Visual and gameplay improvements

- The start menu should now disappear when a run starts, revealing the live game canvas and HUD.
- Existing menu, language selection, wallet, and touch controls are preserved.

### 5. Technical improvements

- Explicit hidden-state styling removes reliance on browser user-agent CSS.
- Android version metadata now advances with this build.
- Added README, changelog, roadmap, development status, and this report for continuity.

### 6. Build status

- **Build:** 001
- **Version:** 1.0.1
- **Source commit:** fix committed; see repository history.
- **Android build:** Pending GitHub Actions.
- **Tests performed:** Inspected the start handler, menu layout CSS, and workflow configuration. No real-device test has been performed.
- **APK / release:** Will be recorded after the workflow completes.
- **Known limitation:** The fix still requires validation on the user's Android device.

### 7. What to improve next

1. **Screen-transition regression tests** — Exercise start, pause, resume, restart, and return-to-menu. **Priority: High.** This prevents overlays and state transitions from regressing.
2. **Android save persistence test** — Verify coins and settings after force-close and app restart. **Priority: High.** Protects player progress.
3. **HUD and touch-layout review** — Check different aspect ratios and safe areas. **Priority: Medium.** Improves usability across devices.

### 8. Long-term roadmap

- Achievement and statistics system.
- More vehicle/map content with balanced progression.
- Optional save export or cloud backup.
- Automated smoke tests for WebView startup and gameplay transitions.

### 9. Recommended next build

**Build 002 — Android gameplay regression and save reliability**
- Add a small, testable transition layer for start/pause/resume/restart/menu where appropriate without rewriting the game loop.
- Verify and fix persistence of coins, language, selected vehicle/map, and upgrades across app restarts.
- Add lightweight automated checks for critical startup and menu state behavior.
- Keep gameplay content and physics unchanged during this stability-focused build.
