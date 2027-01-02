# Development Status

**Project:** Holmogon WebView  
**Publisher:** PVUL  
**Current version:** 1.0.11  
**Current development build:** Build 011  
**Status:** Build 011 adds stars, achievements and a result screen (see CHANGELOG). Build 010 upgrades the visuals (see CHANGELOG). Build 009 makes bundled sounds and sprites load in the APK (see CHANGELOG); physical-device verification is pending. Build 008 contained a critical runtime fix for a gameplay freeze triggered when SFX playback was called from outside its original function scope. CI and physical-device verification are pending.

## Architecture

- `holmogon.html` contains the game, UI, rendering loop, audio, and local-storage save data.
- `characters/32-pixel-human-sprites/` stores the imported CC0 character pack; the 5-frame side-walking strip is loaded locally by the Canvas renderer.
- `android-wrapper/` contains the native Android WebView shell.
- `.github/workflows/main.yml` copies the HTML game and local character assets into Android assets, builds a debug APK and release AAB, and publishes both to GitHub Releases.

## Android configuration

- Application ID: `com.pvul.holmogon.webview` (keep stable after Play Console creation).
- minSdk: 23 (Android 6.0).
- compileSdk / targetSdk: 36 (Android 16).
- versionCode: 7.
- versionName: 1.0.6.
- Android Gradle Plugin: 8.13.2.
- Gradle: 8.13.
- Play distribution format: AAB.

## Current functionality

- First-launch language selection (Russian, German, English).
- Main menu with vehicle, character, tuning, tasks, and settings tabs.
- Persistent coin wallet and saved game state.
- Canvas-based 2D gameplay with touch controls, vehicles, maps, fuel, coins, audio, and progression.
- Character presets: custom vector hero, Pavlik, Violetta, and the animated Pixel sprite hero with four color palettes and five accessory states.
- Custom Holmogon Android launcher icon with adaptive and legacy vector resources.

## Build 006 changes

- Added `characters/32-pixel-human-sprites/atlas-map.json` with verified dimensions and grid geometry.
- Added `ATLAS_MAP.md` documenting the 5-frame 32x32 walking strip and the 20x26 reference atlas cells.
- Added `scripts/validate-character-atlases.js` to validate PNG signatures, dimensions, and grid coverage in CI.
- Added the atlas validator to GitHub Actions.
- Incremented versionCode to 7 and versionName to 1.0.6.
- Corrected the walking strip to its actual 160x32 / 5-frame geometry after CI identified the mismatch; renderer now checks 160px and cycles through five frames.
- Hair/body atlases are not yet composited into the runtime character because their pose correspondence and anchors are not verified.

## Build 005 changes

- Added four selectable Pixel palettes using Canvas color filters.
- Added five accessory states with crisp pixel-art overlays.
- Pixel customization values are persisted in the existing local-storage save object; older saves retain their existing progress and receive defaults.
- Added Node.js syntax validation for the inline HTML game script in GitHub Actions.
- Incremented versionCode to 6 and versionName to 1.0.5.

## Build 004 changes

- Imported the CC0 32-pixel Human Sprites pack by cyanowl into the shared PVUL asset library and the game repository.
- Added the 8-frame Pixel hero preset while retaining the existing vector-drawn character presets.
- Added local image loading and Android asset packaging; no runtime network request is needed.
- Incremented versionCode to 5 and versionName to 1.0.4.

## Build 003 changes

- Added `bundleRelease` to produce the Google Play Android App Bundle.
- Added conditional release signing using GitHub Actions secrets.
- Kept debug APK output for direct device testing.
- Upgraded Android Gradle Plugin and Gradle for API 36 compatibility.
- Raised compileSdk and targetSdk from 35/28 to 36/36.
- Increased versionCode to 4 and versionName to 1.0.3.
- Added `PLAY_STORE_RELEASE.md` and `.gitignore` protections for keystores/build output.

## Verification state

- GitHub Actions run 27 passed JavaScript syntax validation, debug APK build, Release AAB build, output checks, and GitHub Release publication. Build 006 run 32 initially failed the new atlas validation because the walking strip is 160x32, not 256x32; the manifest and renderer have been corrected and require a rerun.
- Release `webview-27` contains `app-debug.apk` (97,174 bytes) and `app-release.aab` (87,343 bytes).
- Release URL: https://github.com/smart222tech/holmogon/releases/tag/webview-27
- Workflow URL: https://github.com/smart222tech/holmogon/actions/runs/52271605072

- Previous Build 004 run 26 completed successfully.
- Release `webview-26` contains `app-debug.apk` (96,540 bytes) and `app-release.aab` (86,819 bytes).
- Release URL: https://github.com/smart222tech/holmogon/releases/tag/webview-26
- The Android package step successfully copied the local `characters/` directory alongside `holmogon.html`.
- Upload signing secrets were not configured; therefore the published AAB is unsigned and is not yet uploadable to Google Play.
- A signed Play-uploadable AAB requires the user's upload keystore and four GitHub Actions repository secrets.
- Google Play Console listing, declarations, and real-device QA are not yet completed.

## Known limitations

- The game stores progress in WebView local storage; clearing app data removes that local progress.
- Android 16 edge-to-edge behavior needs device verification.
- CI does not publish directly to Google Play Console.


## Build 007 asset integration
- Five SFXMint CC0-1.0 MP3 samples are downloaded during CI and packaged under the Android WebView assets.
- Jump/stunt, soft collision, crash, coin/reward and fuel/power-up events use local samples; procedural engine sound and selectable music are unchanged.
- Atlas manifest and validator now match the actual body/hair PNG dimensions, including the 4 px hair-sheet right padding.
- Android version: 1.0.7 / code 8.

## Validation
- [x] JavaScript syntax validation.
- [x] PNG signature, dimension and grid/padding validation.
- [x] MP3 downloads and package step.
- [x] Debug APK build.
- [x] Release AAB export for validation.
- [ ] Signed Play AAB: pending; the current AAB is unsigned because the upload-signing GitHub Secrets are not configured.
- CI: [run #52562582655](https://github.com/smart222tech/holmogon/actions/runs/52562582655).
- Release: [webview-46](https://github.com/smart222tech/holmogon/releases/tag/webview-46).
- [ ] Physical-device install and runtime test.


## Build 008 — Critical runtime fix
- `assetSfx()` and its audio file/player cache are now declared at game scope and are accessible to pickup and crash handlers.
- Root cause: the helper was nested inside `hazards()`, while `step()` and other gameplay functions invoked it. The resulting `ReferenceError` escaped the animation loop and prevented subsequent frames from being scheduled.
- Android version: 1.0.8 / versionCode 9.
- CI verification: pending. Physical Android runtime test: pending.
