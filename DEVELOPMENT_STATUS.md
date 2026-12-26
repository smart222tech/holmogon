# Development Status

**Project:** Holmogon WebView  
**Publisher:** PVUL  
**Current version:** 1.0.1  
**Current development build:** Build 001  
**Status:** Fix committed; Android CI verification pending.

## Architecture

- `holmogon.html` contains the game, UI, rendering loop, audio, and local-storage save data.
- `android-wrapper/` contains the native Android WebView shell.
- `.github/workflows/main.yml` copies the HTML game into Android assets, builds a debug APK, and publishes it to GitHub Releases.

## Current functionality

- First-launch language selection (Russian, German, English).
- Main menu with vehicle, character, tuning, tasks, and settings tabs.
- Persistent coin wallet and saved game state.
- Canvas-based 2D gameplay with touch controls, vehicles, maps, fuel, coins, audio, and progression.

## Build 001 changes

- Root cause fixed: CSS `#menu { display: flex }` overrode the browser's default hidden-element styling.
- Added explicit `#menu[hidden] { display: none !important }`.
- Android app version advanced to 1.0.1 / versionCode 2.

## Verification state

- Source inspection confirmed the start handler sets `menu.hidden = true` and transitions the game state to `run`.
- CSS fix is committed.
- Android build and release publication are pending GitHub Actions verification.
- A real-device interaction test has not yet been performed.

## Known limitations

- The game stores progress in WebView local storage; clearing app data removes that local progress.
- The current Android workflow produces a debug APK, not a Play Store release build.
