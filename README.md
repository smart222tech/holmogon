# Holmogon WebView

**Developer / Publisher:** PVUL  
**Android application:** Holmogon WebView  
**Current version:** 1.0.2  
**Development build:** Build 002

## Overview

Holmogon is a 2D hill-driving game packaged as an Android WebView application. The game is implemented in `holmogon.html`; the Android wrapper loads that file from the app's local assets.

## Current gameplay

- Select a language: Russian, German, or English.
- Choose vehicles and maps.
- Drive using the on-screen gas and brake controls.
- Collect coins and fuel, earn points, and improve the vehicle.
- Customize vehicles and characters.
- Track distance, records, and daily tasks.
- Save progress in browser local storage.

## Android build

GitHub Actions builds a debug APK using JDK 17, Android SDK 35, and Gradle 8.9. The workflow publishes the APK as an asset on a GitHub Release named `webview-<run number>`.

The Android launcher uses a custom Holmogon icon, including adaptive icon resources for modern Android launchers and vector fallbacks for older versions.

Latest release: [Holmogon WebView Releases](https://github.com/smart222tech/holmogonWebwiev/releases)

## Development

- Game source: `holmogon.html`
- Android wrapper: `android-wrapper/`
- Launcher icon resources: `android-wrapper/app/src/main/res/`
- Build workflow: `.github/workflows/main.yml`

See [CHANGELOG.md](CHANGELOG.md), [ROADMAP.md](ROADMAP.md), [DEVELOPMENT_STATUS.md](DEVELOPMENT_STATUS.md), and [BUILD_REPORT.md](BUILD_REPORT.md) for project history and current priorities.

## Branding

Created and maintained under the **PVUL** developer / publisher identity.
