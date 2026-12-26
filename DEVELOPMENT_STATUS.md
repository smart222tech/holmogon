# Development Status

**Project:** Holmogon WebView  
**Publisher:** PVUL  
**Current version:** 1.0.2  
**Current development build:** Build 002  
**Status:** Launcher icon assets and manifest integration committed; Android CI verification pending.

## Architecture

- `holmogon.html` contains the game, UI, rendering loop, audio, and local-storage save data.
- `android-wrapper/` contains the native Android WebView shell.
- `.github/workflows/main.yml` copies the HTML game into Android assets, builds a debug APK, and publishes it to GitHub Releases.

## Current functionality

- First-launch language selection (Russian, German, English).
- Main menu with vehicle, character, tuning, tasks, and settings tabs.
- Persistent coin wallet and saved game state.
- Canvas-based 2D gameplay with touch controls, vehicles, maps, fuel, coins, audio, and progression.
- Custom Holmogon Android launcher icon with adaptive and legacy vector resources.

## Build 001 changes

- Fixed menu visibility after starting gameplay with explicit `#menu[hidden] { display: none !important }`.
- Android app version advanced to 1.0.1 / versionCode 2.

## Build 002 changes

- Added launcher foreground and background vector drawables.
- Added adaptive icon definitions for regular and round launchers.
- Added legacy vector mipmap resources.
- Set `android:icon` and `android:roundIcon` in AndroidManifest.xml.
- Android app version advanced to 1.0.2 / versionCode 3.

## Verification state

- Launcher resource references and manifest configuration have been committed.
- Android CI build and release publication are pending.
- Launcher appearance on a physical Android device has not yet been verified.

## Known limitations

- The game stores progress in WebView local storage; clearing app data removes that local progress.
- The current Android workflow produces a debug APK, not a Play Store release build.
