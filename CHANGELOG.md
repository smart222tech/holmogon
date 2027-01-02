# Changelog

All notable project changes are documented here.

## [1.0.13] - 2027-01-02

### Added
- Privacy policy inside the game (Settings), as Google Play requires.

### Changed
- Android `versionCode` 14, `versionName` 1.0.13.

## [1.0.12] - 2027-01-02

### Changed
- Minimum Android version is now 7.0 (API 24), required by Google Play automatic protection.
- Android `versionCode` 13, `versionName` 1.0.12.

## [1.0.11] - Build 011 - 2027-01-02

### Added
- Result screen after every run; previously the reason, distance and earnings were never shown.
- Three stars per map (finish, coins, time), 100 points for each new star, and nine lifetime achievements.
- Day turns into night along the track, with moon, stars, lit windows and headlights.
- Map-specific skylines: houses, pines, pyramids, craters, domes, castles, smoking volcanoes.
- Slow motion on flips and crashes, floating pickup numbers, body suspension.
- Tap the scene to skip the crash animation.

### Changed
- Easier start: hills are 30% lower for the first 250 m and reach full height at about 550 m; an extra fuel can at 150 m.
- New launcher icon matching the game, with a themed monochrome version (`scripts/make-icons.py`).
- The HUD keeps clear of the camera cutout; animals and boats no longer lose wheels in a crash.
- WebView statistics and URL checks are switched off.
- Store listing, screenshots and privacy policy added.
- Android `versionCode` 12, `versionName` 1.0.11.

## [1.0.10] - Build 010 - 2027-01-01

### Added
- Layered underground with map-specific finds (stones, bones, fossils, ice, crystals, sweets, lava); fish and bubbles under the boat.
- Weather per map: leaves, snow, sandstorm, shooting stars, sprinkles, ash and embers. Can be switched off in Settings.
- Wheel dust, clods, mud and water splashes, landing puffs and exhaust smoke.
- Vector icons for fuel, nitro, magnet, shield, coins, crates, menu tabs and top buttons; pictures of all vehicles in the garage.
- HUD with fuel and track progress bars and timers for active power-ups.

### Changed
- The camera shows less empty ground in portrait; the garage preview uses the selected map's scenery.
- Android `versionCode` 11, `versionName` 1.0.10.

## [1.0.9] - Build 009 - 2027-01-01

### Fixed
- Android: bundled `audio/` and `characters/` files are now served to the WebView; previously their URLs pointed at a non-existent host, so samples and the Pixel hero could not load.
- The synthesizer is used again whenever a sample is unavailable, instead of silence. Animal cries on crash work again.
- Pixel hero: the strip is read as 8 frames of 20x32 (not 5 of 32x32), drawn in the seat instead of under the wheel, and coloured with the chosen hair, shirt, trousers and shoes.
- Restart (↻) keeps the coins earned in the run; leaving via menu or restart also updates records and daily tasks.
- Android Back: run -> pause -> menu -> exit. The game pauses when the app goes to the background.
- Particles, camera and crash animation run at the same speed on 60 Hz and 120 Hz screens.
- A restart right after a crash could end the next run early.
- Missing German and English translations.
- Added the VIBRATE permission required by the vibration setting.

### Added
- Recorded engine loop whose pitch follows speed and throttle (wheeled motor vehicles), crate and finish sounds, short coin sound that rises in a streak.
- Best-run ghost, with a switch in Settings.

### Changed
- Sounds are stored in the repository; CI no longer downloads them.
- CI publishes GitHub Releases only from `main`; other builds are workflow artifacts.
- Android `versionCode` 10, `versionName` 1.0.9.

## [1.0.6] - Build 006 - 2026-12-28

### Added
- Added a machine-readable character atlas manifest with verified image dimensions and grid geometry.
- Added an atlas map documenting the 8-frame 32x32 walking strip and the 20x26 reference-sheet grid.
- Added a Node.js validator that checks PNG signatures, dimensions, and exact grid coverage.
- Added GitHub Actions validation for character sprite assets.

### Changed
- Incremented Android `versionCode` to 7 and `versionName` to 1.0.6.
- Updated the release workflow notes to report version 1.0.6 / versionCode 7.

### Compatibility
- No runtime character rendering or save-data behavior changed.
- Hair/body reference atlases remain excluded from runtime compositing until per-cell pose and anchor mapping is verified.


## [1.0.5] - Build 005 - 2026-12-28

### Added
- Added four saved Pixel color palettes: Classic, Warm, Cool, and Monochrome.
- Added five Pixel accessory states: none, cap, glasses, crown, and scarf.
- Added crisp pixel-art accessory overlays and Canvas color filters to the animated Pixel hero.
- Added a Node.js syntax validation step for the inline game JavaScript in GitHub Actions.

### Changed
- Pixel palette and accessory selectors appear only when the Pixel hero is selected.
- Saved palette/accessory selections are stored in the existing Holmogon local-storage save object.
- Incremented Android `versionCode` to 6 and `versionName` to 1.0.5.

### Compatibility
- Existing saves receive default Pixel customization values without resetting coins, progress, vehicle, map, or upgrades.
- Existing custom, Pavlik, and Violetta rendering remains unchanged.

## [1.0.4] - Build 004 - 2026-12-28

### Added
- Imported the CC0 32-pixel Human Sprites pack by cyanowl into the shared PVUL asset library and the Holmogon repository.
- Added a new Pixel hero preset using the 8-frame side-walking sprite strip.
- Added local sprite packaging to Android assets so the character works offline in the WebView build.
- Preserved the existing custom, Pavlik, and Violetta character presets and existing clothing/accessory options.

### Changed
- Incremented Android `versionCode` to 5 and `versionName` to 1.0.4.
- Updated the Android build workflow to package the character asset directory with the HTML game.

### License
- Character pack is declared CC0 1.0; provenance and source links are recorded in `LICENSES/32-Pixel-Human-Sprites-CC0.md`.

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


## [1.0.7] - Build 007 - 2026-12-29

### Added
- Five offline SFXMint CC0-1.0 samples for jump/stunt, collision, crash, coin/reward and fuel/power-up.
- CI download and MP3 validation; local Android WebView asset packaging.
- Audio source and usage documentation in `AUDIO_CREDITS.md`.

### Fixed
- Corrected the body atlas geometry to 360×234 with an 18×9 grid.
- Corrected the hair atlas geometry to 244×234 with a 12×9 grid and 4 px right-edge padding.
- Extended the PNG validator to account for explicit edge padding.

### Preserved
- Existing procedural engine sound, ten selectable music patterns, gameplay, controls, character save data and local/offline behavior.

### Android
- versionName: 1.0.7
- versionCode: 8
- CI: [run #52562582655](https://github.com/smart222tech/holmogon/actions/runs/52562582655)
- Release assets: [webview-46](https://github.com/smart222tech/holmogon/releases/tag/webview-46); debug APK and unsigned validation AAB. Signed Play AAB remains pending upload-key secrets.
