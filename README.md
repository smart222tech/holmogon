# Holmogon WebView

**Developer / Publisher:** PVUL  
**Android application:** Holmogon  
**Current version:** 1.0.12  
**Development build:** Build 011

## Overview

Holmogon is a 2D hill-driving game packaged as an Android WebView application. The game is implemented in `holmogon.html`; the Android wrapper loads that file from the app's local assets.

## Current gameplay

- Select a language: Russian, German, or English.
- Choose vehicles and maps.
- Drive using the on-screen gas and brake controls.
- Collect coins and fuel, earn points, and improve the vehicle.
- Customize vehicles and characters, including the animated Pixel hero with selectable color palettes and pixel-art accessories.
- Load character sprite assets locally from the game bundle; no runtime network connection is required.
- Track distance, records, and daily tasks.
- Save progress in browser local storage.

## Android build

GitHub Actions builds a debug APK for device testing and a Release Android App Bundle (AAB) for Google Play. The app targets Android 16 (API 36), with Android 7.0 (API 24) as the minimum supported version.

A Google Play upload requires the AAB to be signed with the configured upload key. See [PLAY_STORE_RELEASE.md](PLAY_STORE_RELEASE.md) for keystore setup, GitHub Actions secrets, and Play Console release steps. Never commit keystore files or passwords.

The Android launcher uses a custom Holmogon icon, including adaptive icon resources for modern Android launchers and vector fallbacks for older versions.

Latest release: [Holmogon WebView Releases](https://github.com/smart222tech/holmogonWebwiev/releases)

## Development

- Game source: `holmogon.html`
- Sound effects: `audio/` (see `AUDIO_CREDITS.md`)
- Character assets: `characters/32-pixel-human-sprites/` (atlas geometry: `ATLAS_MAP.md`)
- Atlas validation: `scripts/validate-character-atlases.js`
- Android wrapper: `android-wrapper/`
- Launcher icon resources: `android-wrapper/app/src/main/res/`
- Store listing: `fastlane/metadata/android/`, `store/PLAY_CONSOLE.md`; images: `node scripts/make-store-images.js`; icon: `python3 scripts/make-icons.py`
- Build workflow: `.github/workflows/main.yml`

See [CHANGELOG.md](CHANGELOG.md), [ROADMAP.md](ROADMAP.md), [DEVELOPMENT_STATUS.md](DEVELOPMENT_STATUS.md), [BUILD_REPORT.md](BUILD_REPORT.md), and [PLAY_STORE_RELEASE.md](PLAY_STORE_RELEASE.md).

## Branding

Created and maintained under the **PVUL** developer / publisher identity.


## Build 007 — Offline audio upgrade
- Added five SFXMint CC0-1.0 sound effects for jump/stunt, soft collision, crash, coin/reward and fuel/power-up events.
- The Android build downloads the MP3s during CI and packages them in the local WebView assets directory; runtime playback is offline.
- Existing procedural engine audio and all ten selectable music patterns remain unchanged.
- Corrected the character atlas manifest to the verified source dimensions: body sheet 360×234 (18×9 cells), hair sheet 244×234 (12×9 cells plus 4 px right padding). The atlas validator now checks declared edge padding.
- Android version: 1.0.7 / versionCode 8.
- Build verification: [GitHub Actions run #52562582655](https://github.com/smart222tech/holmogon/actions/runs/52562582655).
- A debug APK and an **unsigned validation AAB** are published as [webview-46 release assets](https://github.com/smart222tech/holmogon/releases/tag/webview-46). The AAB is not uploadable to Google Play until the four Android upload-signing GitHub Secrets are configured.

See [AUDIO_CREDITS.md](AUDIO_CREDITS.md) and [character atlas map](characters/32-pixel-human-sprites/ATLAS_MAP.md).


## Build 008 — Critical gameplay freeze fix
- Fixed a runtime scope error: the offline SFX playback helper was declared inside `hazards()` but called by gameplay collection and crash handlers outside that function.
- Moved the SFX file map, player cache, and `assetSfx()` helper to global game scope so pickups and crash events no longer throw `ReferenceError` and terminate the animation loop.
- Android version: 1.0.8 / versionCode 9. CI verification and Android device runtime testing are pending.
