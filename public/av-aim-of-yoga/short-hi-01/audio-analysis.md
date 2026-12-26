# Audio Analysis — `AV-YT-Short-hi` (`aim-of-yoga-hi`)

**Topic:** योग का अंतिम लक्ष्य क्या है?  
**Source Audio (unmodified):** `public/audio/AV-YT-Short-hi/voiceover.wav` (`SHA-256: 8450C52DBF086DA06430CB6A423D8ACA3429B8B490C83E1190FE54F22CE4959C`)  
**Reference Script (unmodified):** `public/data/AV-YT-Short-hi/script.txt` (`SHA-256: 9FCCCE0202E1CF70F3560925F51248D0E6CB99AC4FD87FCA4D0B823258531D64`, `2,712` bytes, `1,052` chars, Unicode NFC, `10` paragraphs, `11` sentences, `210` words)  
**Aligned Outputs:** `word-timestamps.json` (`210` words), `sentence-timestamps.json` (`11` sentences), `phrase-timestamps.json` (`52` phrases, 2–5 words each)  
**Speed / Duration Adjustment:** **None.** The voiceover was already speed-adjusted and is preserved bit-for-bit.

---

## 1. Technical Properties (`ffprobe` + Sample-Level WAV Audit)

| Metric | Value |
| :--- | :--- |
| Format / Codec | `WAV` / `pcm_s16le` (uncompressed 16-bit signed PCM) |
| Sample Rate | **`48,000 Hz`** |
| Channels | **`2`** (dual-mono; exact `max_LR_diff = 0`) |
| Samples per Channel | **`2,799,360`** |
| Exact Duration | **`58.320000 s`** |
| Required Frames @ `30 fps` | **`1,750` frames** (`Math.ceil(58.32 * 30)` = `ceil(1749.6)` = `1750`; `58.333333 s`, `0.0133 s` tail pad) |
| File Size / Bitrate | `11,197,518` bytes (`1,536 kbps` stream / `1,536.010 kbps` container) |
| Sample Peak | `19,954` / `32,768` (**`-4.308 dBFS`**) |
| Clipped Samples (`>= 32,767`) | **`0`** |
| DC Offset | `0.000017` (negligible) |
| Integrated Loudness (`ebur128`) | **`-21.8 LUFS`** (Threshold: `-31.8 LUFS`) |
| Loudness Range (`LRA`) | **`2.5 LU`** (Low: `-23.0 LUFS`, High: `-20.6 LUFS`, Threshold: `-41.8 LUFS`) |
| True Peak (`ebur128`) | **`-4.3 dBFS`** |
| Encoder Tag | `Lavf61.7.100` |

## 2. Leading, Trailing & Internal Silence

### Sample-Level Threshold Scan (mono channel)

| Threshold | Leading Silence | Speech End | Trailing Silence |
| :--- | ---: | ---: | ---: |
| `-40 dBFS` | `0.0392 s` | `58.0382 s` | `0.2818 s` |
| `-45 dBFS` | `0.0363 s` | `58.0414 s` | `0.2786 s` |
| `-50 dBFS` | `0.0353 s` | `58.0555 s` | `0.2645 s` |

- **Exact digital-zero runs (`>= 20 ms`):**
  - `0.000–0.023 s` (`23.0 ms`)
  - `17.840–17.865 s` (`25.0 ms`) — boundary between `S04` and `S05`
  - `18.197–18.222 s` (`24.8 ms`) — pause after `कुछ` (`S05`)
  - `18.262–18.285 s` (`23.1 ms`) — same `S05` pause cluster
  - `18.313–18.336 s` (`23.6 ms`) — same `S05` pause cluster
  - `22.165–22.240 s` (`75.3 ms`) — inside `S06` after `कि` before `ध्यान`
  - `40.454–40.480 s` (`26.1 ms`) — inside `S09` after `सोचते हैं,`

### FFmpeg `silencedetect` (`noise=-40dB:d=0.10`) — Natural Pauses

| Start (s) | End (s) | Duration (s) | Context |
| ---: | ---: | ---: | :--- |
| `2.069` | `2.223` | `0.154` | After `शांत हो जाए,` (`S01`) |
| `3.544` | `3.685` | `0.141` | After `समाप्त हो जाए` (`S01`) |
| `12.768` | `12.889` | `0.122` | Mid-phrase breath inside `S03` (`पूर्ण एकता का`) |
| `13.204` | `13.316` | `0.112` | Before `अर्थ क्या है?` (`S03`) |
| `18.127` | `18.357` | `0.230` | Dramatic beat after `कुछ` (`S05`) |
| `18.646` | `18.790` | `0.144` | Beat after `के` before `मन और हृदय` (`S05`) |
| `22.123` | `22.240` | `0.117` | Beat after `संभव है कि` before `ध्यान में` (`S06`) |
| `42.050` | `42.174` | `0.124` | Beat before `दैनिक जीवन` (`S09`) |
| `45.744` | `45.847` | `0.103` | Brief consonant closure inside `अभिव्यक्ति` (`S09`) |
| `46.062` | `46.259` | `0.197` | Breath after `अभिव्यक्ति` before `होनी चाहिए।` (`S09`) |
| `46.867` | `47.143` | `0.276` | Beat after `अर्थात,` (`S10`) — **note: `W174 अर्थात,` spans across it** |
| `48.133` | `48.234` | `0.101` | Before `अस्तित्व` (`S10`) |
| `49.058` | `49.219` | `0.160` | Before `कोई भी हिस्सा` (`S10`) |
| `50.541` | `50.643` | `0.102` | Inside/after `एकता` (`S10`) |
| `52.607` | `52.724` | `0.117` | Stop after `योग` (`S11`) |
| `58.038` | `58.320` | `0.282` | Trailing silence after `जीना है।` |

*(20 ms RMS scan `< -40 dBFS, >= 0.12 s` additionally flagged brief breaths at `20.44–20.56 s` (`0.12 s`), `30.24–30.36 s` (`0.12 s`), and `39.08–39.20 s` (`0.12 s`).)*

### Speech Rate

| Measure | Value |
| :--- | :--- |
| Overall rate (`210` words / `58.320 s`) | **`3.601 words/s`** (`216.0 wpm`) |
| Active speech span (`W001` `0.040 s` → `W210` `58.000 s` = `57.960 s`) | **`3.623 words/s`** (`217.4 wpm`) |
| Fastest sentence | `S01` (`4.29 wps`) — brisk Shorts hook |
| Slowest sentence | `S10` (`2.64 wps`) — contemplative pause around `अर्थात,` + `51.76–52.08 s` artifact |
| Inter-word gaps `>= 0.15 s` | `16` gaps (largest: `0.360 s` inside `S04` `कुछ → योगी` and `S05` `के → मन`) |

## 3. Direct Listening Observations *(reported separately from measurements)*

Listened directly to the full `0.00–58.32 s` WAV and re-listened specifically to `49.00–54.00 s`:
- **Voice quality:** Clean, clear, steady Hindi male narration with minimal noise floor and natural Shorts energy; no clipping, clicks, or distortion.
- **Pronunciation:** Clear articulation of key terms including **`श्री अरविंदो`** (both occurrences), `आध्यात्मिक`, `इच्छाओं`, `नियंत्रण`, `उपस्थिति`, `संपूर्ण अस्तित्व`, `पूर्ण योग`, `शारीरिक चेतना`, `अभिव्यक्ति`, `दिव्य एकता`, and `उद्देश्य`.
- **Pacing:** Tight, continuous flow with very short sentence gaps (`0.02–0.14 s` at many boundaries) — well-suited to Shorts retention, though Stage 2 visual transitions must stay smooth/continuous rather than jarring hard cuts on micro-gaps.
- **Trailing tail:** Only `0.28 s` of trailing silence after `जीना है।`. Keep final visual settle graceful; avoid snapping off the closing caption early.

### CRITICAL AUDIO ANOMALY DETECTED (`~51.72–52.10 s`)

> [!CAUTION]
> **Between `S10` (`"अछूता न रहे।"`) and `S11` (`"क्योंकि योग का अंतिम उद्देश्य..."`), direct listening clearly hears an extraneous spoken English/Hindi syllable resembling `"डॉट"` / `"dot"` (`~51.72–52.10 s`)** — consistent with a TTS engine accidentally reading a period (`.`) aloud before the final paragraph.

**Acoustic & ASR corroboration:**
- `51.40–51.56 s`: `"न रहे"` concludes, dipping to **`-41.0 dB` RMS** at `51.68 s`.
- **`51.76–52.08 s`**: Full-level voice burst (**`-19.9 dB` RMS** at `51.88 s` and `51.96 s`, ~`0.32 s` duration) — matching an extra syllable.
- **`52.12 s`**: Sharp digital-like micro-silence (**`-71.1 dB` RMS**), immediately followed at `52.16–52.20 s` by `"क्योंकि योग..."`.
- Offline `faster-whisper` (`small`, Hindi) on `48.0–55.0 s` detected an extra token **`"तो"`** (`51.78–51.98 s`, `p = 0.46`) between `"रहें।"` (`51.44–51.78 s`) and `"क्योग"` (`51.98–52.68 s`), confirming an unscripted spoken sound occupies that exact span (and auto-detecting `51.2–52.7 s` looped on that syllable).
- **Stage 1 action:** **NO edit made** — source WAV preserved bit-for-bit per instructions. Flagged for user audition and approval before Stage 2 (if authorized, a clean surgical cut of the `~51.70–52.14 s` span in a *new* working copy would remove it and shift `S11` slightly earlier; otherwise keep the approved WAV as-is).

## 4. Hindi Forced Alignment Method & Verification

- **Tool:** Local offline **WhisperX `3.8.6`** forced aligner (`.venv-video-tools`) using cached **`theainerd/Wav2Vec2-large-xlsr-hindi`** (`HF_HUB_OFFLINE=1`, `TRANSFORMERS_OFFLINE=1`, CPU).
- **Devanagari fidelity:** Nukta (`\u093c`) and punctuation stripped *only* in the temporary aligner input; all timestamps mapped 1-to-1 back to **untouched** NFC Devanagari tokens from `public/data/AV-YT-Short-hi/script.txt` (preserving `2` chandrabindus `जाएँ।`, `यहाँ`, `37` anusvaras, `9` dandas `।`, commas, and question marks).

| Invariant Check | Result |
| :--- | :--- |
| Script / Word JSON token match | **`210 / 210` exact** (`0` mismatches) |
| Sentence JSON (`11` sentences) token match | **`210 / 210` exact** (`0` mismatches) |
| Phrase JSON (`52` phrases, 2–5 words) token match | **`210 / 210` exact** (`0` mismatches) |
| Missing Wav2Vec2 vocab characters | **`0`** (`vocab size: 66`) |
| Unaligned / missing words | **`0`** |
| Overlapping timestamps (words / sentences / phrases) | **`0`** |
| Out-of-range or inverted intervals (`end <= start` or `> 58.32`) | **`0`** |
| Unicode NFC compliance (all 3 JSONs) | **Pass** |
| Exact `श्री अरविंदो` spelling preserved | **Pass (`2 / 2` occurrences)** |
| Protected Hindi compounds kept unbroken inside phrases | **Pass (`10 / 10` terms)** (`श्री अरविंदो`, `पूर्ण एकता`, `अंतिम लक्ष्य`, `पूर्ण योग`, `संपूर्ण अस्तित्व`, `शारीरिक चेतना`, `दैनिक जीवन`, `दिव्य एकता`, `अंतिम उद्देश्य`, `आध्यात्मिक स्तर`) |
| Schema compatibility (`word` + `text` dual keys) | **Pass** (compatible with both `ShortCaptions.tsx` `TimedWord` and `anger-hi` schema) |

### Alignment Discrepancies & Low-Confidence Words (`score < 0.45`)

`34` of `210` words scored `< 0.45` in Wav2Vec2 acoustic alignment (all monotonic, non-overlapping, within `0.040–58.000 s`). Highest-priority discrepancies to double-check during Stage 2 Studio preview:

| Word # | Token | Start → End (s) | Score | Discrepancy / Note |
| ---: | :--- | ---: | ---: | :--- |
| W029 | `लक्ष्य` | `6.722 → 6.922` | `0.207` | Consonant cluster `क्ष्य` soft release. |
| W033 | `श्री` | `7.623 → 7.743` | `0.208` | Sentence onset right after `लिया?`; visually check caption snap on `श्री अरविंदो`. |
| W083 | `कि` | `22.088 → 22.128` | **`0.000`** | **Lowest score** — 40 ms unstressed syllable immediately before `75 ms` digital-zero pause (`22.165–22.240 s`). |
| W127 | `पूर्ण` | `33.131 → 33.351` | `0.292` | Key term inside `पूर्ण योग`; check highlight cue visually. |
| W174 | `अर्थात,` | `46.796 → 47.616` | `0.756` | High score, **but spans across the `46.867–47.143 s` (`0.276 s`) pause** — keep `P44` visible cleanly or split visual beat around `47.14 s`. |
| W181 | `इस` | `50.117 → 50.157` | **`0.002`** | Very brief 40 ms unstressed vowel after `हिस्सा` (`49.537–50.097 s`). |
| W182 | `दिव्य` | `50.237 → 50.397` | `0.279` | Key term inside `दिव्य एकता`. |
| W187 | `रहे।` | `51.518 → 52.098` | `0.910` | **Swallows the extraneous `~51.76–52.08 s` `"डॉट"`/`"तो"` burst** because forced alignment must cover the audio gap with a script word. Actual `"रहे"` ends around `~51.62 s`. |
| W208 | `को` | `57.580 → 57.640` | `0.272` | Short unstressed particle before final `जीना है।`. |

*(Remaining `26` borderline words scored `0.310–0.447`: `W009 जाए,` `0.435`, `W011 क्रोध` `0.353`, `W014 जाए` `0.316`, `W018 इच्छाओं` `0.314`, `W020 नियंत्रण` `0.310`, `W030 प्राप्त` `0.413`, `W040 लक्ष्य` `0.413`, `W045 पूर्ण` `0.427`, `W048 पूर्ण` `0.439`, `W064 अनुभव` `0.414`, `W076 एक` `0.442`, `W092 हो,` `0.414`, `W100 फिर` `0.332`, `W102 उन्हीं` `0.402`, `W103 इच्छाओं,` `0.433`, `W109 जाएँ।` `0.333`, `W119 में` `0.394`, `W123 है।` `0.342`, `W145 स्थापित` `0.335`, `W158 दैनिक` `0.403`, `W159 जीवन` `0.428`, `W171 अभिव्यक्ति` `0.400`, `W178 कोई` `0.411`, `W189 योग` `0.434`, `W198 अनुभव` `0.356`, `W203 संपूर्ण` `0.447`, `W205 में` `0.366`.)*

## 5. Sentence Timeline Summary (`30 fps`)

| ID | Para | Words | Start (s) | End (s) | Dur (s) | Approx Frames | WPS | Text |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: | :--- |
| S01 | P01 | 32 | `0.040` | `7.503` | `7.463` | `1–225` | `4.29` | अगर योग करने से आपका मन शांत हो जाए, आपका क्रोध समाप्त हो जाए और आप अपनी इच्छाओं पर नियंत्रण पा लें, तो क्या आपने योग का अंतिम लक्ष्य प्राप्त कर लिया? |
| S02 | P02 | 14 | `7.623` | `11.844` | `4.221` | `229–355` | `3.32` | श्री अरविंदो के अनुसार, योग का अंतिम लक्ष्य है ईश्वर के साथ पूर्ण एकता। |
| S03 | P03 | 7 | `11.864` | `13.925` | `2.061` | `356–418` | `3.40` | लेकिन पूर्ण एकता का अर्थ क्या है? |
| S04 | P04 | 13 | `14.005` | `17.746` | `3.741` | `420–532` | `3.48` | कुछ योगी आध्यात्मिक स्तर पर ईश्वर के साथ एकता का अनुभव करते हैं। |
| S05 | P04 | 13 | `17.886` | `21.207` | `3.321` | `537–636` | `3.91` | कुछ के मन और हृदय भी ईश्वर के साथ एक हो जाते हैं। |
| S06 | P05 | 30 | `21.307` | `28.370` | `7.063` | `639–851` | `4.25` | लेकिन संभव है कि ध्यान में आपको ईश्वर की उपस्थिति का अनुभव हो, और ध्यान से बाहर आते ही आप फिर से उन्हीं इच्छाओं, भय और चिंताओं में उलझ जाएँ। |
| S07 | P06 | 14 | `28.450` | `32.351` | `3.901` | `854–971` | `3.59` | ऐसी स्थिति में यह एकता अभी आपके संपूर्ण अस्तित्व में स्थापित नहीं हुई है। |
| S08 | P07 | 24 | `32.371` | `39.113` | `6.742` | `971–1173` | `3.56` | श्री अरविंदो के पूर्ण योग में यह एकता हमारे विचारों, भावनाओं, इच्छाओं और यहाँ तक कि हमारी शारीरिक चेतना में भी स्थापित होनी चाहिए। |
| S09 | P08 | 26 | `39.233` | `46.756` | `7.523` | `1177–1403` | `3.46` | हम कैसे सोचते हैं, कैसा अनुभव करते हैं और अपने दैनिक जीवन में कैसे कर्म करते हैं, इन सभी में उस दिव्यता की अभिव्यक्ति होनी चाहिए। |
| S10 | P09 | 14 | `46.796` | `52.098` | `5.302` | `1404–1563` | `2.64` | अर्थात, हमारे अस्तित्व का कोई भी हिस्सा इस दिव्य एकता से अछूता न रहे। |
| S11 | P10 | 23 | `52.178` | `58.000` | `5.822` | `1565–1740` | `3.95` | क्योंकि योग का अंतिम उद्देश्य केवल ध्यान में ईश्वर का अनुभव करना नहीं, बल्कि अपने संपूर्ण अस्तित्व में उस दिव्यता को जीना है। |

*(Both `S02` and `S08` preserve exact `श्री अरविंदो`. Note `S07` ends at `32.351 s` (`f970.5`) and `S08` starts at `32.371 s` (`f971.1`), so ensure Stage 2 visual beats use exact float seconds or contiguous integer cut frames with zero gaps.)*

## 6. Loudness Recommendation (Stage 2 Only — Do Not Modify Source WAV)

- Current raw voiceover: **`-21.8 LUFS` / `-4.3 dBFS` true peak** (`LRA: 2.5 LU`).
- Spiritual editorial Shorts starting target: **`-15 to -14 LUFS`**, true peak **`<= -1.0 dBTP`**.
- Gap: **`~6.8–7.8 LU` quieter** than target. In Stage 2, apply non-destructive gain + true-peak limiting (e.g., `+6.5 to +7.0 dB` with `-1.0 dBTP` ceiling) via a derived working copy or mix bus while keeping `public/audio/AV-YT-Short-hi/voiceover.wav` untouched.
