# Changelog

All notable project changes are documented here.

## [1.0.1] - Build 001 - 2026-12-26

### Fixed
- Fixed the start/menu overlay remaining visible after starting a run. The menu now explicitly uses `display: none` whenever its HTML `hidden` attribute is set.

### Changed
- Incremented Android `versionCode` to 2 and `versionName` to 1.0.1.

## [1.0.0] - Previous release

- Initial Android WebView wrapper for the Holmogon HTML game.
- Language onboarding, persistent score wallet, menu tabs, vehicle/map selection, and start action.
- GitHub Actions APK publication through GitHub Releases.
