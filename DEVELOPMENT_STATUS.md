# Development Status

**Project:** Holmogon WebView  
**Publisher:** PVUL  
**Current version:** 1.0.3  
**Current development build:** Build 003  
**Status:** Android 16 APK/AAB CI build passed; Google Play upload signing still requires the user's upload key.

## Architecture

- `holmogon.html` contains the game, UI, rendering loop, audio, and local-storage save data.
- `android-wrapper/` contains the native Android WebView shell.
- `.github/workflows/main.yml` copies the HTML game into Android assets, builds a debug APK and release AAB, and publishes both to GitHub Releases.

## Android configuration

- Application ID: `com.pvul.holmogon.webview` (keep stable after Play Console creation).
- minSdk: 23 (Android 6.0).
- compileSdk / targetSdk: 36 (Android 16).
- versionCode: 4.
- versionName: 1.0.3.
- Android Gradle Plugin: 8.13.2.
- Gradle: 8.13.
- Play distribution format: AAB.

## Current functionality

- First-launch language selection (Russian, German, English).
- Main menu with vehicle, character, tuning, tasks, and settings tabs.
- Persistent coin wallet and saved game state.
- Canvas-based 2D gameplay with touch controls, vehicles, maps, fuel, coins, audio, and progression.
- Custom Holmogon Android launcher icon with adaptive and legacy vector resources.

## Build 003 changes

- Added `bundleRelease` to produce the Google Play Android App Bundle.
- Added conditional release signing using GitHub Actions secrets.
- Kept debug APK output for direct device testing.
- Upgraded Android Gradle Plugin and Gradle for API 36 compatibility.
- Raised compileSdk and targetSdk from 35/28 to 36/36.
- Increased versionCode to 4 and versionName to 1.0.3.
- Added `PLAY_STORE_RELEASE.md` and `.gitignore` protections for keystores/build output.

## Verification state

- GitHub Actions run 25 completed the debug APK build, Release AAB build, output checks, and GitHub Release publication successfully.
- Release `webview-25` contains `app-debug.apk` and `app-release.aab`.
- Upload signing secrets were not configured; therefore the published AAB is unsigned and is not yet uploadable to Google Play.
- A signed Play-uploadable AAB requires the user's upload keystore and four GitHub Actions repository secrets.
- Google Play Console listing, declarations, and real-device QA are not yet completed.

## Known limitations

- The game stores progress in WebView local storage; clearing app data removes that local progress.
- Android 16 edge-to-edge behavior needs device verification.
- CI does not publish directly to Google Play Console.
