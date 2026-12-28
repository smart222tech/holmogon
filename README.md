# Holmogon WebView

**Developer / Publisher:** PVUL  
**Android application:** Holmogon  
**Current version:** 1.0.6  
**Development build:** Build 006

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

GitHub Actions builds a debug APK for device testing and a Release Android App Bundle (AAB) for Google Play. The app targets Android 16 (API 36), with Android 6.0 (API 23) as the minimum supported version.

A Google Play upload requires the AAB to be signed with the configured upload key. See [PLAY_STORE_RELEASE.md](PLAY_STORE_RELEASE.md) for keystore setup, GitHub Actions secrets, and Play Console release steps. Never commit keystore files or passwords.

The Android launcher uses a custom Holmogon icon, including adaptive icon resources for modern Android launchers and vector fallbacks for older versions.

Latest release: [Holmogon WebView Releases](https://github.com/smart222tech/holmogonWebwiev/releases)

## Development

- Game source: `holmogon.html`
- Character assets: `characters/32-pixel-human-sprites/` (atlas geometry: `ATLAS_MAP.md`)
- Atlas validation: `scripts/validate-character-atlases.js`
- Android wrapper: `android-wrapper/`
- Launcher icon resources: `android-wrapper/app/src/main/res/`
- Build workflow: `.github/workflows/main.yml`

See [CHANGELOG.md](CHANGELOG.md), [ROADMAP.md](ROADMAP.md), [DEVELOPMENT_STATUS.md](DEVELOPMENT_STATUS.md), [BUILD_REPORT.md](BUILD_REPORT.md), and [PLAY_STORE_RELEASE.md](PLAY_STORE_RELEASE.md).

## Branding

Created and maintained under the **PVUL** developer / publisher identity.
