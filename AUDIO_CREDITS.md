# Holmogon audio asset credits

## Curated offline sound effects

Source dataset: [SFXMint CC0 Sound Effects](https://huggingface.co/datasets/flreey/sfxmint-cc0-sound-effects).

The dataset declares CC0-1.0. The Android workflow downloads the selected MP3 sample files from its `sample/` folder, packages them into the local WebView assets directory, and the game plays them offline.

| File | Event |
|---|---|
| `cartoon-boing-01.mp3` | Jump / stunt |
| `cartoon-bonk-01.mp3` | Soft collision |
| `body-fall-01.mp3` | Crash |
| `casino-jackpot-chime-01.mp3` | Coin pickup and reward |
| `angelic-choir-01.mp3` | Fuel / power-up |

Existing procedural engine audio and the ten selectable procedural music patterns remain unchanged. The original beep synthesizer remains as a fallback when a sample cannot be played.

Dataset card: https://huggingface.co/datasets/flreey/sfxmint-cc0-sound-effects
