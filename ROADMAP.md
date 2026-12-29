# Roadmap

## Current priorities

0. **Completed in Build 006 — Character atlas geometry and CI validation**
   - Documented the 256x32 walking strip and 240x234 body/hair reference atlases.
   - Added a machine-readable manifest and automated PNG/grid validation.
   - Next: visually index each reference cell and confirm matching poses/anchors before enabling outfit layers.


0. **Completed in Build 005 — Pixel customization**
   - Added four color palettes and five accessory states for the animated Pixel hero.
   - Added JavaScript syntax validation to the Android CI workflow.
   - Next: evaluate the source hair/clothing atlases for safe frame-by-frame integration after mapping their sprite coordinates.

0. **Completed in Build 004 — Character sprite integration**
   - Added the CC0 human sprite pack and an animated Pixel hero preset.
   - Verify the sprite's scale, alignment, and animation timing on real Android devices.

1. **High — Google Play release readiness**
   - Configure and securely back up the upload key.
   - Produce and validate a signed AAB.
   - Complete Play Console listing, Data safety, content rating, privacy policy, and internal testing.
2. **High — Startup and screen-transition QA**
   - Verify menu-to-game, pause/resume, restart, and return-to-menu transitions on Android WebView.
3. **High — Save-data reliability**
   - Verify coins, selected language, vehicle, map, upgrades, and records survive app restarts and updates.
4. **Medium — Responsive HUD**
   - Review HUD and touch controls on narrow and tall Android screens, including safe-area insets.
5. **Medium — Android 16 behavior review**
   - Verify edge-to-edge layout and system-bar insets on Android 16 devices.
6. **Low — Presentation polish**
   - Review launcher icon appearance across different Android launchers.

## Longer-term ideas

- Achievement collection and a permanent statistics page.
- Additional environments and vehicle-specific handling.
- Optional cloud backup/export of progress.
- Automated browser-based smoke tests for critical UI transitions.


## Build 007 — Offline audio and atlas validation (completed)
- [x] Add CC0 jump, collision, crash, coin and power-up samples.
- [x] Bundle audio in the Android WebView package for offline playback.
- [x] Preserve procedural engine audio and selectable music.
- [x] Correct body/hair atlas dimensions and edge-padding validation.
- [x] Build debug APK and unsigned validation AAB with version 1.0.7 / code 8.
- [ ] Configure the four Android upload-signing GitHub Secrets and produce a Play-uploadable signed AAB.
- [ ] Install and test the new APK on a physical Android device.
- [ ] Visually index character atlas cells before enabling new outfit/hair compositing.


## Build 008 — Gameplay freeze stabilization (in progress)
- [x] Move the SFX playback helper to shared game scope; it was previously inaccessible to gameplay pickup/crash handlers.
- [x] Increment Android version to 1.0.8 / versionCode 9.
- [ ] Verify JavaScript syntax and Android APK/AAB build in CI.
- [ ] Install and verify gameplay on a physical Android device, including coin/fuel pickups and sustained driving.
