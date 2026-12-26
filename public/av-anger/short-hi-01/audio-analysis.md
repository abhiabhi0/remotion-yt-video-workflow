# Audio Analysis — `AV-YT-Short-hi` (`anger-hi`)

**Topic:** अगर गुस्सा आता है, तो क्या आप आध्यात्मिक नहीं हैं?  
**Source Audio:** `public/audio/AV-YT-Short-hi/voiceover.wav` (unmodified approved narration)  
**Reference Script:** `public/data/AV-YT-Short-hi/script.txt` (`1873` bytes, `9` paragraphs/sentences, `147` words, unmodified)  
**Aligned Outputs:** `word-timestamps.json` (`147` words), `sentence-timestamps.json` (`9` sentences), `phrase-timestamps.json` (`46` phrases, 2–5 words each)

## 1. Technical Properties (`ffprobe` + sample-level WAV inspection)

| Metric | Value |
| :--- | :--- |
| Codec / Format | `pcm_s16le` (uncompressed 16-bit WAV) |
| Sample Rate | `48,000 Hz` |
| Channels | `2` (dual-mono; exact `max_LR_diff = 0`) |
| Frame Count (per channel) | `1,908,480` frames |
| Exact Duration | **`39.760000 s`** (`1,193` frames @ `30 fps`, ceil) |
| File Size / Bitrate | `7,633,998` bytes (`1,536 kbps`) |
| Peak Sample / Peak Level | `18,301` (`-5.06 dBFS` sample peak; `-5.0 dBFS` true peak via `ebur128`) |
| Clipped Samples (`>= 32767`) | **`0`** |
| DC Offset | `0.000006` (negligible) |
| Integrated Loudness (`ebur128`) | **`-21.9 LUFS`** (Threshold: `-31.9 LUFS`) |
| Loudness Range (`LRA`) | **`1.5 LU`** (Threshold: `-41.9 LUFS`; very even vocal delivery) |

## 2. Leading, Trailing & Internal Silence

| Measurement | `-40 dBFS` | `-45 dBFS` | `-50 dBFS` |
| :--- | ---: | ---: | ---: |
| Leading silence | `0.0321 s` | `0.0320 s` | `0.0319 s` |
| Speech end | `39.4211 s` | `39.4419 s` | `39.4425 s` |
| Trailing silence | `0.3389 s` | `0.3181 s` | `0.3175 s` |

- **Exact digital-zero runs (`>= 20 ms`):** `(0.000–0.020 s, 20 ms)`, `(5.425–5.484 s, 58 ms)`, `(6.880–6.900 s, 20 ms)`, `(22.649–22.680 s, 31 ms)`, `(28.961–28.984 s, 23 ms)`, `(39.523–39.547 s, 24 ms)`. None create audible dropouts or clicks.
- **Internal quiet runs (20 ms RMS `< -40 dBFS`, `>= 0.12 s`):**
  - `2.90–3.04 s` (`0.14 s`) — pause before `आध्यात्मिक किताबें`
  - `5.38–5.50 s` (`0.12 s`) — brief intra-clause stop around `आपको`
  - `7.80–7.92 s` (`0.12 s`) — sentence boundary after `आ जाता है।`
  - `10.32–10.44 s` (`0.12 s`) — brief breath inside `उठता है।`
  - `28.90–29.02 s` (`0.12 s`) — transition before `और ईश्वर से`
  - `36.18–36.30 s` (`0.12 s`) — sentence boundary after `नहीं है।`
  - `37.54–37.66 s` (`0.12 s`) — natural breath after `दूर करना भी`
  - `39.42–39.76 s` (`0.34 s`) — trailing silence
- **Unintended interruptions / unnatural pauses:** **None detected.** The audio flows continuously with tight Shorts pacing (`147` words in `39.76 s` ≈ **`3.70` words/sec**). The largest inter-word gap in Wav2Vec2 alignment is `0.280 s` (`अपनी` `33.737 s` → `सभी` `34.017 s`), which sounds like intentional emphasis.

## 3. Direct Listening Observations (separate from measurements)

Listened directly across the full `0.00–39.76 s` track in the preceding Stage 1 pass:
- Voice quality is clean, calm, even Hindi male narration with minimal background noise and no clicks, pops, or truncation.
- Proper name and key terminology pronunciation is clear: `श्री अरविंदो` (`~13.65–14.07 s`), `आध्यात्मिक`, `बेतुका`, `क्रोध`, `भावनाएँ`, `आवेगों`, `सहायता`, and `कमियों`.
- Delivery is brisk and steady (good for Shorts retention, minimal dead air).
- **Trailing breath note:** Only `0.34 s` of trailing silence exists after the final word `है।`. Avoid cutting off the last caption or adding an abrupt end card in Stage 2; consider letting a quiet BGM tail hold briefly (`0.5–0.8 s`) only if authorized, or end cleanly on the final frame.

## 4. Speech Alignment Method & Discrepancies

### Why raw WhisperX ASR was NOT used
Running WhisperX `small` Hindi ASR (`scratch/anger_hi_wx/voiceover.json`) produced unacceptable errors for caption alignment:
- **Dropped an entire ~13.2 s span** (`13.418–26.605 s`), omitting the Sri Aurobindo question, the `"बेतुका है।"` answer, and the opening of the three-part teaching.
- **Truncated the ending** at `38.524 s` instead of `39.42 s`.
- **Devanagari spelling errors** (e.g., `"द्यान"`, `"पुजा"`, `"आपकी आपकी"`).

### Production Alignment (Wav2Vec2 Forced Alignment)
Used cached local Hindi aligner **`theainerd/Wav2Vec2-large-xlsr-hindi`** via `whisperx.align` offline directly against the exact approved `script.txt` (nukta `\u093c` and punctuation stripped strictly in the temporary aligner copy, then mapped 1-to-1 back to untouched original Devanagari tokens with NFC normalization preserved).

| Check | Result |
| :--- | :--- |
| Script word count | **`147`** |
| Aligned word count | **`147 / 147`** (`100%`) |
| Unaligned / missing words | **`0`** |
| Missing Wav2Vec2 vocabulary chars | **`0`** |
| Repeated / fabricated words | **`0`** |
| Overlapping timestamps | **`0`** |
| Invalid ranges (`end <= start` or `end > 39.760`) | **`0`** |
| Exact `श्री अरविंदो` preservation | **Yes** (`W50–W51`: `13.647–14.067 s`) |
| Nukta & chandrabindu preservation (`रोज़`, `ज़रूरी`, `ज़रूरत`, `भावनाएँ`, `माँगनी`) | **Yes** (exact `script.txt` strings) |

### Low-Confidence Words for Manual Preview Check (`score < 0.45`)

All 10 below have plausible monotonic positions and zero overlap, but their Wav2Vec2 acoustic scores are under `0.45` — listen closely during Stage 2 Studio preview:

| Word # | Token | Start (s) | End (s) | Score | Notes |
| ---: | :--- | ---: | ---: | ---: | :--- |
| 30 | `शांत` | `8.764` | `8.965` | `0.378` | Check onset against consonant `श`. |
| 43 | `के` | `11.846` | `11.946` | `0.365` | Short unstressed postposition. |
| 45 | `भी,` | `12.286` | `12.426` | `0.338` | Pre-comma soft drop. |
| 50 | `श्री` | `13.647` | `13.747` | `0.189` | **Lowest score**; sentence start right after `बदला?` (`13.627 s`). Verify caption snap on `श्री अरविंदो` in preview. |
| 55 | `कि` | `14.707` | `14.787` | `0.404` | Short function word. |
| 69 | `शुद्ध` | `17.969` | `18.149` | `0.402` | Consonant cluster `द्ध`. |
| 72 | `है?` | `18.769` | `18.890` | `0.310` | Rising question release. |
| 86 | `क्रोध` | `22.711` | `22.952` | `0.380` | Key thematic word; preceded by `0.14 s` pause (`22.571–22.711 s`). |
| 116 | `रखिए,` | `31.416` | `31.576` | `0.200` | Low score right before `आध्यात्मिक` pause; check caption sync. |
| 119 | `शुरू` | `32.476` | `32.596` | `0.429` | Borderline score on `श`. |

- **Onset offset note:** Sample energy crosses `-40 dBFS` at `0.0321 s`, whereas Wav2Vec2 places `W001 आप` at `0.100 s` (`68 ms` soft breath/consonant ramp). Timestamps were kept verbatim from the forced aligner rather than nudged heuristically.
- **End-of-speech note:** `W147 है।` ends at `39.400 s`, `21 ms` before `-40 dBFS` sample `speech_end` (`39.4211 s`).

## 5. Loudness Recommendation (Stage 2 Only — Do Not Modify Source WAV)

- Current raw voiceover measures **`-21.9 LUFS` / `-5.0 dBFS` true peak**, which is **`~6.9–7.9 LU` quieter** than the spiritual-editorial Shorts starting range (**`-15 to -14 LUFS`**, true peak `<= -1 dBTP`).
- In Stage 2, apply non-destructive gain + gentle true-peak limiting in the mix (or a separate mastered copy keeping `public/audio/AV-YT-Short-hi/voiceover.wav` untouched): roughly **`+6.5 dB` to `+7.0 dB`** with a `-1.0 dBTP` ceiling before ducking quiet ambient music underneath.
