# Character Sprite Atlas Map

**Publisher:** PVUL  
**Asset pack:** 32-Pixel Human Sprites (CC0)  
**Manifest:** `atlas-map.json`

## Verified image geometry

| Asset | Image size | Grid | Cell size | Current runtime use |
|---|---:|---:|---:|---|
| `Human_Sprites_Smooth_SideWalking_strip8_0.png` | 160 × 32 | 8 × 1 | 20 × 32 | Yes — Pixel walking animation |
| `human_sprites_0.png` | 360 × 234 | 18 × 9 | 20 × 26 | No — reference atlas |
| `human_sprites_hair.png` | 244 × 234 | 12 × 9 + 4 px right padding | 20 × 26 | No — reference atlas |

The body atlas is 360 × 234 and divides into eighteen 20-pixel columns and nine 26-pixel rows. The hair atlas is 244 × 234: twelve 20-pixel columns and nine 26-pixel rows, plus 4 pixels of right-edge padding. This documents geometric cell boundaries only; it does not claim that every cell contains a sprite or that cells correspond one-to-one with the walking animation.

## Integration constraints

- The live Pixel renderer currently samples eight 20 × 32 frames from the walking strip.
- The body and hair sheets use a different cell geometry and must not be drawn as 20 × 32 animation overlays without a verified pose mapping.
- Hair/outfit compositing remains disabled until each selected source cell, facing direction, anchor point, and animation correspondence has been visually verified.
- Keep the existing Pixel palette/accessory save fields and all legacy hero renderers intact.

## Automated validation

GitHub Actions runs `node scripts/validate-character-atlases.js`. The validator reads PNG IHDR dimensions and checks that every declared grid exactly covers its source image. It fails the build if an asset is missing, corrupt, resized, or inconsistent with the manifest.

## Next mapping task

Create a per-cell visual index with confirmed semantic labels (hair style, clothing piece, facing direction, pose). Only then implement layered runtime rendering and test all eight animation frames.
