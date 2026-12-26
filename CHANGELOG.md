# Changelog

All notable project changes are documented here.

## [1.0.3] - Build 003 - 2026-12-26

### Added
- Added a Release Android App Bundle (AAB) build for Google Play.
- Added conditional upload-key signing through GitHub Actions repository secrets.
- Added a Play Store release preparation guide and signing instructions.
- Added Git ignore rules for generated build files and signing material.

### Changed
- Upgraded Android Gradle Plugin to 8.13.2 and Gradle to 8.13.
- Updated compileSdk and targetSdk to Android 16 (API 36).
- Incremented Android versionCode to 4 and versionName to 1.0.3.
- GitHub Actions now publishes both a debug APK and release AAB.

### Notes
- If upload-key secrets are not configured, CI creates an unsigned AAB for validation only. It cannot be uploaded to Google Play until signing is configured.

## [1.0.2] - Build 002 - 2026-12-26

### Added
- Added a custom Holmogon launcher icon featuring a hill-road, mountain landscape, and vehicle motif.
- Added Android adaptive icon resources for Android 8.0+.
- Added vector launcher icon fallbacks for older Android versions.
- Configured both standard and round launcher icon references in the Android manifest.

### Changed
- Incremented Android `versionCode` to 3 and `versionName` to 1.0.2.

## [1.0.1] - Build 001 - 2026-12-26

### Fixed
- Fixed the start/menu overlay remaining visible after starting a run. The menu now explicitly uses `display: none` whenever its HTML `hidden` attribute is set.

### Changed
- Incremented Android `versionCode` to 2 and `versionName` to 1.0.1.

## [1.0.0] - Previous release

- Initial Android WebView wrapper for the Holmogon HTML game.
- Language onboarding, persistent score wallet, menu tabs, vehicle/map selection, and start action.
- GitHub Actions APK publication through GitHub Releases.
