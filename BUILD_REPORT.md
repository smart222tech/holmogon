# Build Report

## BUILD REPORT — Build 006

**Date:** 2026-12-28  
**Project:** Holmogon WebView  
**Version:** 1.0.6  
**Publisher:** PVUL

**CI correction:** Run #32 exposed an incorrect assumed walking-strip size. The source PNG is 160x32 (five 32x32 frames), not 256x32 (eight frames). The manifest, renderer width guard, frame cycle, and atlas documentation have been corrected. Run #32 failed before APK/AAB compilation; a fresh run is required.

### 1. Completed changes

- Added a machine-readable atlas manifest for the Pixel character source images.
- Documented the 5-frame 160x32 walking strip and the 240x234 body/hair reference atlases.
- Added a 12x9 grid definition with 20x26 source cells for both reference atlases.
- Added automated PNG signature, dimension, and grid-coverage validation.
- Added the validator to GitHub Actions.
- Incremented versionCode to 7 and versionName to 1.0.6.

### 2. New features

- Build-time atlas validation now detects missing/corrupt source images and geometry drift.
- The atlas map gives future outfit/hair integration a consistent source of dimensions and cell geometry.

### 3. Bug fixes

- Corrected a real Pixel rendering defect: the runtime width guard expected 256px although the source image is 160px.
- Corrected animation cycling from eight frames to the five frames actually present in the image.
- Prevented unverified atlas cells from being treated as direct 32x32 overlays.

### 4. Visual and gameplay improvements

- No runtime visual changes in this build. Existing Pixel palettes and accessories remain unchanged; the animation now correctly uses the five available frames.
- This is intentional: body/hair reference sheets use 20x26 cells, while the live walking strip uses 32x32 frames. Direct compositing without pose and anchor verification could visibly misalign the character.

### 5. Technical improvements

- Added `characters/32-pixel-human-sprites/atlas-map.json`.
- Added `characters/32-pixel-human-sprites/ATLAS_MAP.md`.
- Added `scripts/validate-character-atlases.js`.
- CI now validates all declared PNG source dimensions and exact grid coverage before Android compilation.

### 6. Build status

- **Build:** 006
- **Version:** 1.0.6
- **versionCode:** 7
- **Target SDK:** 36
- **CI:** Initial run #32 failed at atlas validation; corrected source and metadata committed, rerun pending.
- **APK/AAB:** Not yet verified for this build.
- **Runtime:** Existing runtime renderer is unchanged; no new hair/outfit layer is claimed as implemented.

### 7. What to improve next

1. **Per-cell visual atlas index** — Label actual hair/clothing cells, facing directions, and pose variants. **Priority: High.** Geometry alone is not enough to safely composite layers.
2. **Pixel outfit compositing** — Add matching body/clothing/hair layers to all eight walking frames once coordinates and anchors are confirmed. **Priority: High.**
3. **Android visual QA** — Verify the Pixel sprite on different vehicle types and screen densities. **Priority: Medium.**

### 8. Long-term roadmap

- Expand Pixel customization with genuine hair and outfit layers.
- Add idle, airborne, and crash animation states when compatible source frames are available.
- Continue Android 16 compatibility and Google Play release QA.

### 9. Recommended next build

**Build 007 — Pixel Atlas Cell Index & Layer Prototype**
- Produce a visual index of each 20x26 reference cell.
- Identify compatible side-facing hair/clothing pieces and their anchors.
- Prototype compositing against all eight walking frames; keep the feature behind a safe fallback until alignment is confirmed.

---

## BUILD REPORT — Build 005

**Date:** 2026-12-28  
**Project:** Holmogon WebView  
**Version:** 1.0.5  
**Publisher:** PVUL

### 1. Completed changes

- Added four selectable Pixel color palettes: Classic, Warm, Cool, and Monochrome.
- Added five Pixel accessory states: none, cap, glasses, crown, and scarf.
- Added pixel-art overlays rendered directly in Canvas and palette filters applied only to the Pixel sprite.
- Added a Node.js syntax check for the game's inline JavaScript to the Android workflow.
- Incremented versionCode to 6 and versionName to 1.0.5.

### 2. New features

- Pixel-specific customization appears only when the Pixel hero is selected.
- Palette and accessory selections persist in the existing localStorage save object.
- The sprite uses its five-frame source animation and existing vehicle integration.

### 3. Bug fixes

- New save properties have defaults, so existing saved games retain coins, records, selected vehicle/map, and upgrades.
- Existing vector character presets and their controls remain available.

### 4. Visual and gameplay improvements

- Added warm, cool, monochrome, and classic Pixel looks.
- Added cap, glasses, crown, and scarf overlays with nearest-neighbor rendering.
- No vehicle physics, scoring, wallet, fuel, or progression formulas were intentionally changed.

### 5. Technical improvements

- Uses Canvas `filter` only around the Pixel sprite draw call and resets state via save/restore.
- Accessory overlays are drawn in integer pixel coordinates.
- CI runs `node --check` against the extracted inline game script before Android compilation.

### 6. Build status

- **Build:** 005
- **Version:** 1.0.5
- **versionCode:** 6
- **Target SDK:** 36
- **CI:** JavaScript validation, Android builds, output checks, and release publication steps passed — GitHub Actions run 27.
- **APK:** Debug APK generated and published (97,174 bytes).
- **AAB:** Release AAB generated and published (87,343 bytes); unsigned because upload-key secrets are not configured.
- **GitHub Release:** https://github.com/smart222tech/holmogon/releases/tag/webview-27
- **Workflow:** https://github.com/smart222tech/holmogon/actions/runs/52271605072
- **Runtime:** Real-device palette rendering and accessory alignment still require device QA.

### 7. What to improve next

1. **Pixel sprite atlas mapping** — Map source hair/clothing sheet coordinates and integrate true outfit/hair layers. **Priority: High.** Avoids guessing sprite-cell boundaries and prevents misaligned overlays.
2. **Pixel animation states** — Add idle, airborne, and crash states if matching frames are available. **Priority: Medium.** Makes the character more expressive.
3. **Android visual QA** — Verify palette filters and accessories across vehicle types and screen densities. **Priority: High.** Confirms Canvas rendering consistency on WebView.

### 8. Long-term roadmap

- Expand the character library with more CC0 sprites and selectable outfits.
- Add more animated driver states (idle, airborne, crash).
- Continue Android 16 compatibility and Play release QA.

### 9. Recommended next build

**Build 006 — Sprite Atlas Mapping & Outfit Layers**
- Determine exact frame and layer boundaries in the imported body, hair, and clothing sheets.
- Add selectable hair/outfit variants only after verifying atlas coordinates.
- Preserve the existing Pixel palette/accessory settings and all other character presets.

## BUILD REPORT — Build 004

**Date:** 2026-12-28  
**Project:** Holmogon WebView  
**Version:** 1.0.4  
**Publisher:** PVUL

### 1. Completed changes

- Imported the cyanowl 32-pixel Human Sprites pack from the CC0 OpenGameArt collection indexed on Hugging Face.
- Added all seven source files to the shared asset library and Holmogon repository.
- Added a new animated Pixel hero preset using the 8-frame side-walking strip.
- Updated Android packaging to include the local character assets.
- Incremented versionCode to 5 and versionName to 1.0.4.

### 2. New features

- The character selector now includes a fourth preset: Pixel.
- The sprite animates through eight frames while the character is rendered by the Canvas game.
- Sprite loading is local and does not require network access during gameplay.

### 3. Bug fixes

- Existing vector character drawing remains the fallback if the sprite cannot be loaded.
- Existing custom, Pavlik, and Violetta presets remain available.

### 4. Visual and gameplay improvements

- Added a pixel-art character style as an optional alternative to the existing vector character.
- No vehicle physics, scoring, wallet, or progression logic was intentionally changed.

### 5. Technical improvements

- Character assets are stored under `characters/32-pixel-human-sprites/`.
- The Android build workflow copies the complete character asset directory into the app's local WebView assets.
- Source and CC0 provenance are documented in the shared asset repository and `LICENSES/32-Pixel-Human-Sprites-CC0.md`.

### 6. Build status

- **Build:** 004
- **Version:** 1.0.4
- **versionCode:** 5
- **Target SDK:** 36
- **CI:** Successful — GitHub Actions run 26.
- **APK:** Debug APK generated and published (96,540 bytes).
- **AAB:** Release AAB generated and published (86,819 bytes); unsigned because upload-key secrets are not configured.
- **GitHub Release:** https://github.com/smart222tech/holmogon/releases/tag/webview-26
- **Workflow:** https://github.com/smart222tech/holmogon/actions/runs/52267175294
- **Runtime:** Real-device alignment and animation checks still required.

### 7. What to improve next

1. **Android runtime character QA** — Verify sprite scale, rider alignment, and animation cadence on phone and narrow screens. **Priority: High.** Ensures the driver sits correctly on all vehicle types.
2. **Character sheet integration** — Evaluate the remaining hair/clothing sheets for selectable visual variants. **Priority: Medium.** Expands customization while preserving the current UI.
3. **Pixel hero crash animation** — Add a dedicated falling pose/animation if a suitable licensed frame set is available. **Priority: Low.** Improves consistency during crashes.

### 8. Long-term roadmap

- Expand the character library with more CC0 sprites and selectable outfits.
- Add more animated driver states (idle, airborne, crash).
- Continue Android 16 compatibility and Play release QA.

### 9. Recommended next build

**Build 005 — Character sprite QA and alignment polish**
- Check the Pixel hero on jeep, buggy, monster, bike, and special vehicles.
- Tune sprite anchor/scale and frame timing where needed.
- Verify that all original hero presets and save data remain unchanged.

## BUILD REPORT — Build 003

**Date:** 2026-12-26  
**Project:** Holmogon WebView  
**Version:** 1.0.3  
**Publisher:** PVUL

### 1. Completed changes

- Added a Release Android App Bundle task for Google Play.
- Added optional secure upload-key signing from GitHub Actions secrets.
- Kept the debug APK build for direct installation and testing.
- Upgraded Android Gradle Plugin to 8.13.2 and Gradle to 8.13.
- Updated compileSdk and targetSdk to Android 16 (API 36).
- Incremented versionCode to 4 and versionName to 1.0.3.
- Added Play Store release instructions and Git ignore protections for signing material.

### 2. New features

- CI produces both an installable debug APK and a Release AAB.
- Once upload-key secrets are configured, CI signs the AAB with the Google Play upload key.

### 3. Bug fixes

- Replaced targetSdk 28 with API 36, bringing the app configuration in line with the Google Play new-app submission target effective 31 August 2026.

### 4. Visual and gameplay improvements

- No gameplay or UI behavior was intentionally changed.
- Existing launcher branding and game assets are preserved.
- Android 16 edge-to-edge layout still requires device QA.

### 5. Technical improvements

- Android Gradle Plugin 8.13.2 supports API 36; Gradle 8.13 meets its minimum Gradle requirement.
- CI installs Android SDK 36 and build tools 36.0.0.
- Signing secrets are injected at build time and the keystore is stored only in the ephemeral GitHub runner.
- Keystore extensions and generated build output are ignored by Git.

### 6. Build status

- **Build:** 003
- **Version:** 1.0.3
- **versionCode:** 4
- **Target SDK:** 36
- **GitHub Actions:** Successful — run 25.
- **APK:** Debug APK generated and published.
- **AAB:** Release AAB generated and published.
- **Signing:** Not configured. The published AAB is unsigned and cannot be uploaded to Google Play yet.
- **Release:** `webview-25`.
- **Tests performed:** CI completed debug APK build, release bundle build, and non-empty output checks.
- **Play Console:** Not connected; upload and store listing are manual.
- **Known limitation:** User must create/back up the upload keystore and configure repository secrets before generating a signed upload AAB.

### 7. What to improve next

1. **Signed AAB validation** — Configure upload key, rerun CI, and inspect bundle signing. **Priority: Critical.** Required for Play upload.
2. **Android 16 runtime QA** — Verify edge-to-edge, status/navigation bars, WebView viewport, and touch controls. **Priority: High.** Target API changes can affect screen layout.
3. **Play Console preparation** — Complete app listing, screenshots, privacy policy, Data safety, content rating, and internal testing. **Priority: High.** Required before public launch.

### 8. Long-term roadmap

- Internal testing track and pre-launch report.
- Save-data reliability and recovery/export.
- Achievements and statistics.
- Additional vehicles, environments, and progression polish.

### 9. Recommended next build

**Build 004 — Signed Play bundle and Android 16 compatibility QA**
- Configure upload-key GitHub secrets without committing credentials.
- Generate and verify a signed AAB.
- Test on Android 16 and existing supported Android devices.
- Address edge-to-edge or WebView compatibility issues found in testing.


## BUILD REPORT — Build 007

**Date:** 2026-12-29  
**Project:** Holmogon WebView  
**Version:** 1.0.7 / versionCode 8  
**Publisher:** PVUL

### Implemented
- Downloaded and packaged five SFXMint CC0-1.0 audio samples for offline playback.
- Mapped samples to jump/stunt, collision, crash, coin/reward and fuel/power-up events.
- Preserved the existing procedural engine audio and all ten selectable music patterns.
- Corrected body and hair atlas dimensions and grid validation; hair atlas includes explicit 4 px right-edge padding.

### Validation
- JavaScript syntax: PASS.
- Atlas validation: PASS.
- CC0 audio download/package: PASS.
- Android debug APK: PASS.
- Release AAB export: PASS, but unsigned because upload-signing GitHub Secrets are not configured. This AAB is not uploadable to Google Play.
- CI: [run #52562582655](https://github.com/smart222tech/holmogon/actions/runs/52562582655).
- Release assets: [webview-46](https://github.com/smart222tech/holmogon/releases/tag/webview-46).
- Physical device test: NOT RUN.

### Rights
The five new sound effects are from a dataset declaring CC0-1.0. Existing character sprite rights remain as documented in the existing asset license records.


## BUILD REPORT — Build 008

**Date:** 2026-12-29  
**Project:** Holmogon WebView  
**Version:** 1.0.8 / versionCode 9  
**Priority:** Critical gameplay freeze stabilization

### Root cause
The `assetSfx()` helper and its sound-file/player cache were declared inside `hazards()`. Gameplay collection logic in `step()` and crash handling call `assetSfx()` from outside that function's lexical scope. When the player reached a pickup or a crash event invoked the helper, JavaScript raised a `ReferenceError`. The exception escaped `loop()` before its next `requestAnimationFrame()` call, leaving the game visually frozen.

### Fix
- Moved `SFX_FILES`, the cached audio players, and `assetSfx()` to global game scope.
- Kept local/offline audio paths and existing SFX behavior.
- Made resetting an audio element's `currentTime` tolerant of browser media state exceptions.
- Incremented Android version to 1.0.8 / versionCode 9.

### Verification
- Source-level root cause identified by lexical-scope inspection.
- JavaScript syntax and Android build: pending GitHub Actions.
- Physical-device runtime verification: pending; must confirm sustained driving and coin/fuel pickup behavior.
- No claim of device-level success is made yet.
