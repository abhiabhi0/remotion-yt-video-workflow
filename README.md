# Multi-Channel Remotion Video Engine — repository handbook and LLM prompt reference

This README is deliberately self-contained for a web LLM (Gemini, DeepSeek, ChatGPT) that cannot inspect the repository. Its job is to **generate a content-specific execution prompt for Antigravity**, not to pretend it has executed the project. The local agent has access to the actual code, skills and media and must verify this snapshot before editing.

Repository: https://github.com/abhiabhi0/remotion-yt-video-workflow. The shared library supports spiritual and technical videos. Some skills require separate software, model downloads or provider credentials.

## Bang Motion for Codex and Antigravity

The shared [Bang Motion](.agents/skills/bang-motion/SKILL.md) skill (upstream [bangtutorial/bang-motion](https://github.com/bangtutorial/bang-motion), MIT) provides visual direction for continuous-camera explanations, cinematic openers and kinetic typography. It is available from the canonical `.agents/skills/` folder to both coding agents, with `AGENTS.md` routing. There is no need to install duplicate copies.

Prompt for either Codex or Antigravity:

> Read `AGENTS.md`, `.agents/skills/video-production/SKILL.md`, `.agents/skills/bang-motion/SKILL.md` and the selected slot workflow. Use Bang Motion to design continuous motion, visually motivated camera movement and kinetic text for the specified YouTube video. Translate the ideas into native frame-timed Remotion TSX, reuse supplied narration/timestamps and existing assets, preserve other slots, and stop at Studio preview before full render.

Bang Motion's original output is a standalone browser `index.html`, **not** a native Remotion video. Use its design principles in Remotion; optional browser experiments belong in `experiments/` and must not override the existing approval, licensing or audio rules. Its original HTML starters, references and scripts live at [the upstream repository](https://github.com/bangtutorial/bang-motion); follow those links when an HTML prototype is explicitly required.

## Research competitor formats

[Content Format Radar](.agents/skills/content-format-radar/SKILL.md) groups competitor videos by what each video does and how it presents the idea on screen. Its native Instagram workflow uses Pozy and a connected professional account. For YouTube long-form research, adapt the matrix to public YouTube videos, link each example, and distinguish observed formats from performance claims. Calculate a video's outlier score only when you have a comparable set of uploads from the same channel to establish its median.

## Generate a voiceover with ElevenLabs

Use Node.js 22 or later with `ELEVENLABS_API_KEY` set in your environment or in the repository's local `.env`. Save your narration as UTF-8 plain text, then run this command from the repository root to generate the English voiceover with Brian.

```powershell
node scripts/generate-voiceover.mjs --input "public/data/PC-YT-Long-en/script.txt" --voice-id "nPczCjzI2devNBz1zQrb" --language en --output "public/audio/PC-YT-Long-en/voiceover-brian.mp3"
```

The script uses Eleven v4 Turbo. For Hindi narration, pass `--language hi` and the matching input and output paths. Add `--dry-run` to check the input and output paths without sending a synthesis request. Choose a new output filename for each take if the previous file still exists.

## Generate English and Hindi voiceovers locally with Kokoro ONNX and Supertonic 3

Both models run on the CPU. The initial setup needs internet access. After the downloads, you can generate WAV files offline without an API key or credits.

### 1. Set up a new Windows computer

Install [64-bit Python 3.13](https://www.python.org/downloads/windows/) with the Windows Python launcher. Open PowerShell in the repository root, where you can see [the local generator](scripts/generate_local_voiceover.py). If you're copying the project manually, include that file and [the M5 v10 generator](scripts/generate_m5_v10.py). Recreate the environment on each computer.

```powershell
py -3.13 -m venv .venv-tts
.\.venv-tts\Scripts\python.exe -m pip install kokoro-onnx==0.6.1 supertonic==1.3.1 soundfile==0.14.0 onnxruntime==1.32.0 scipy==1.18.1
.\.venv-tts\Scripts\python.exe -m pip check
New-Item -ItemType Directory -Force -Path models/kokoro,out/voice-samples | Out-Null
```

### 2. Download both models once

Kokoro reads two files from `models/kokoro`. Supertonic downloads its model and voice styles into the current Windows user's cache. Run the Supertonic setup under the same account you'll use for narration. The generator expects these files to be present when it starts.

```powershell
$kokoroRelease = 'https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.1'
curl.exe -fL --retry 2 "$kokoroRelease/kokoro-v1.0.onnx" -o models/kokoro/kokoro-v1.0.onnx
curl.exe -fL --retry 2 "$kokoroRelease/voices-v1.0.bin" -o models/kokoro/voices-v1.0.bin
.\.venv-tts\Scripts\python.exe -c "from supertonic import TTS; TTS(model='supertonic-3', auto_download=True)"
```

Model sources and voice documentation are available from [Kokoro ONNX](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.1), the [Kokoro voice catalog](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md) and [Supertonic 3](https://huggingface.co/Supertone/supertonic-3).

### 3. Check the installation and compare voices

Create a short test script so you can try both engines even on a fresh clone. The first two generator commands load the models and check the inputs without generating audio.

```powershell
'I was asked this in an interview. How do you migrate a database while users are still sending requests?' | Set-Content -Encoding utf8 out/voice-samples/sample.txt
.\.venv-tts\Scripts\python.exe scripts/generate_local_voiceover.py --model kokoro --voice am_michael --input out/voice-samples/sample.txt --output out/voice-samples/michael.wav --dry-run
.\.venv-tts\Scripts\python.exe scripts/generate_local_voiceover.py --model supertonic --voice M1 --input out/voice-samples/sample.txt --output out/voice-samples/supertonic-M1-preview.wav --dry-run
```

Expect a `Loaded` message for each model. Remove `--dry-run` to generate the samples. Open `out/voice-samples` to listen. Change both `--voice` and the output filename for each new take.

| Model | Male voice IDs |
|---|---|
| Kokoro, American English | `am_michael`, `am_fenrir`, `am_puck`, `am_onyx`, `am_eric`, `am_liam`, `am_adam`, `am_echo`, `am_santa` |
| Supertonic 3, English | `M1`, `M2`, `M3`, `M4`, `M5`. Preview these to check the accent. |

### 4. Generate a full narration

Pass `--language en` (or `english`) for English and `--language hi` (or `hindi`) for Hindi. English is the default for backward compatibility. Kokoro uses `en-us` or `hi` internally; Supertonic uses `en` or `hi`. Save Hindi narration in UTF-8 Devanagari.

Save the spoken text as a UTF-8 `script.txt`. The `public/` folder is local, so copy your scripts separately when moving computers. Run either example from the repository root. Both engines accept either script. Use `--speed 1.0` for normal pacing or try `0.90` for a slower reading.

```powershell
# Programming video with Kokoro Michael
.\.venv-tts\Scripts\python.exe scripts/generate_local_voiceover.py --model kokoro --voice am_michael --language en --speed 1.0 --input "public/data/PC-YT-Long-en/script.txt" --output "public/audio/PC-YT-Long-en/voiceover-michael.wav"

# Spiritual video with Supertonic M1
.\.venv-tts\Scripts\python.exe scripts/generate_local_voiceover.py --model supertonic --voice M1 --language en --speed 0.90 --input "public/data/AV-YT-Long-en/script.txt" --output "public/audio/AV-YT-Long-en/voiceover-M1.wav"
```

The generator creates the output folder and requires an unused `.wav` filename. To use a take in Remotion, point the composition's audio path at the chosen file and update the timing against that recording.

### 5. Generate and compare Hindi voiceovers

| Model | Male voice IDs | Female voice IDs |
|---|---|---|
| Kokoro | `hm_omega`, `hm_psi` | `hf_alpha`, `hf_beta` |
| Supertonic 3 | `M1`, `M2`, `M3`, `M4`, `M5` | `F1`, `F2`, `F3`, `F4`, `F5` |

Supertonic voice styles are multilingual, not Hindi-specific. Audition the voices for pronunciation, pacing and tone before production. Kokoro requires the Hindi voices in the installed voice bundle and a working Hindi phonemizer.

```powershell
# Hindi spiritual short with Kokoro
.\.venv-tts\Scripts\python.exe scripts/generate_local_voiceover.py --model kokoro --voice hm_omega --language hi --speed 0.90 --input "public/data/AV-YT-Short-hi/script.txt" --output "public/audio/AV-YT-Short-hi/voiceover-omega.wav"

# Hindi spiritual short with Supertonic
.\.venv-tts\Scripts\python.exe scripts/generate_local_voiceover.py --model supertonic --voice M1 --language hi --speed 0.90 --input "public/data/AV-YT-Short-hi/script.txt" --output "public/audio/AV-YT-Short-hi/voiceover-M1.wav"
```

To compare all Hindi male voices using a short sample:

```powershell
New-Item -ItemType Directory -Force -Path out/voice-samples | Out-Null
'क्या आपने कभी सोचा है कि एक छोटा सा संकल्प आपके जीवन की दिशा बदल सकता है?' | Set-Content -Encoding utf8 out/voice-samples/hindi.txt
foreach ($voice in 'hm_omega','hm_psi') {
    .\.venv-tts\Scripts\python.exe scripts/generate_local_voiceover.py --model kokoro --voice $voice --language hi --speed 0.90 --input out/voice-samples/hindi.txt --output "out/voice-samples/kokoro-$voice-hi.wav"
}
foreach ($voice in 'M1','M2','M3','M4','M5') {
    .\.venv-tts\Scripts\python.exe scripts/generate_local_voiceover.py --model supertonic --voice $voice --language hi --speed 0.90 --input out/voice-samples/hindi.txt --output "out/voice-samples/supertonic-$voice-hi.wav"
}
```

Use new output filenames for subsequent takes. The existing timestamp generator is English-only; use a multilingual transcription model for Hindi and verify the caption schema before rendering.

### Control pauses for either engine

Use these options with `scripts/generate_local_voiceover.py` for English or Hindi, Kokoro or Supertonic:

| Option | Default | What it controls |
|---|---:|---|
| `--paragraph-pause SECONDS` | `0` | Extra silence between paragraphs separated by a blank line. |
| `--sentence-pause SECONDS` | `0` | Extra silence between sentences within a paragraph. Sentence detection is heuristic; leave it disabled for the most natural delivery. |
| `[pause:0.6]` in the input text | — | Insert 0.6 seconds of digital silence at that specific location instead of the automatic pause there. |
| `--silence-duration SECONDS` | `0.3` | Supertonic only: internal chunk silence; independent of the shared pause options. |
| `--speed` | `1.0` | Speaking speed, not the duration of the inserted silence. |

Both shared pause options and explicit markers accept durations from 0 to 60 seconds. Omitting both options preserves the existing behavior for ordinary text. A single newline is not a paragraph break; leave a blank line between paragraphs. With both options enabled, the paragraph pause takes precedence over a sentence pause at the same boundary.

**Kokoro Fenrir (technical narration):**

```powershell
.\.venv-tts\Scripts\python.exe scripts/generate_local_voiceover.py `
  --model kokoro `
  --voice am_fenrir `
  --language en `
  --speed 0.90 `
  --paragraph-pause 0.8 `
  --sentence-pause 0.2 `
  --input "public/data/PC-YT-Long-en/voiceover-script.txt" `
  --output "public/audio/PC-YT-Long-en/voiceover-fenrir-redis-pauses.wav"
```

**Supertonic M5 (spiritual narration):**

```powershell
.\.venv-tts\Scripts\python.exe scripts/generate_local_voiceover.py `
  --model supertonic `
  --voice M5 `
  --language en `
  --speed 0.90 `
  --steps 12 `
  --silence-duration 0.15 `
  --max-chunk-length 300 `
  --paragraph-pause 1.2 `
  --sentence-pause 0 `
  --input "public/data/AV-YT-Long-en/script.txt" `
  --output "public/audio/AV-YT-Long-en/voiceover-M5-pauses.wav"
```

For Hindi, use `--language hi`, an appropriate voice (for example `hm_omega` or `M5`) and the `AV-YT-Short-hi` paths from the Hindi examples above. Use a new WAV output filename for every take.

**Custom pauses in `script.txt` or `voiceover-script.txt`:**

```text
Imagine a million requests arriving at the same time. Each request wants the same product.

[pause:0.6]

But the cache is empty. [pause:1.5] What happens next?

Now let's walk through the solution.
```

The Python generator removes pause markers before passing speech to either TTS engine. They can appear on their own line or inline. `[pause:0]` suppresses the automatically added pause at that boundary; it cannot remove natural pauses already generated by a model. Consecutive explicit markers add together. Malformed or out-of-range markers are rejected. Keep markers in the TTS input only, not in spoken captions.

With `--paragraph-pause 0.8 --sentence-pause 0.2` in this example, the automatic sentence gap is 0.2 seconds, the explicit gaps are 0.6 and 1.5 seconds (not added to the paragraph or sentence gap), and the final paragraph gap is 0.8 seconds. These are extra zero samples inserted before optional audio processing; the audible gap can be longer due to natural model padding. Independent segment synthesis may also slightly alter intonation. Sentence detection handles common English punctuation and Hindi danda (`।`, `॥`), but cannot identify every abbreviation or sentence reliably.

| Suggested starting point | Speed | Paragraph pause | Sentence pause |
|---|---:|---:|---:|
| Technical tutorials | 0.95 | 0.5 | 0 |
| System design interviews | 0.90 | 0.8 | 0.2 |
| Complex technical explanations | 0.90 | 1.0 | 0.2 |
| Spiritual English videos | 0.85 | 1.2 | 0 |
| Spiritual Hindi Shorts | 0.95 | 0.4 | 0 |
| Guided meditation | 0.80 | 2.5 | 0 |

These are starting values to audition, not model-tested presets. Generate a short sample first and regenerate Remotion timing for the chosen WAV.

Append `--dry-run` to validate the script and pause arguments without generating audio. To run the offline pause regression tests (no model downloads required):

```powershell
.\.venv-tts\Scripts\python.exe -m unittest discover -s scripts -p test_generate_local_voiceover.py -v
```

### Optional: Misaki inline phonemes for English and Hindi Kokoro

Use Misaki to control the pronunciation of names, Sanskrit terms, acronyms and technical words. It is opt-in: `--phonemizer espeak` is the default and preserves the existing Kokoro behavior. `--phonemizer misaki` supports Kokoro English (`en`/`english`) with English Misaki and Kokoro Hindi (`hi`/`hindi`) with the Misaki package's Hindi eSpeak G2P plus our inline-phoneme parser. Supertonic does not accept raw phonemes; use spelling overrides or text dictionaries instead.

#### Install Misaki once (Windows PowerShell)

The published [Misaki fork](https://pypi.org/project/misaki-fork/0.9.6/) requires Python below 3.13. To keep the existing Python 3.13 `.venv-tts` unchanged, install [64-bit Python 3.12](https://www.python.org/downloads/) alongside it and create a separate, Kokoro-only environment. The fork is the one recommended by the [Kokoro ONNX examples](https://github.com/thewh1teagle/kokoro-onnx/tree/main/examples). Do not install both `misaki` and `misaki-fork` in the same environment: both provide the `misaki` module.

```powershell
py -3.12 -m venv .venv-tts-misaki
.\.venv-tts-misaki\Scripts\python.exe -m pip install kokoro-onnx==0.6.1 soundfile==0.14.0 "misaki-fork[en]==0.9.6"
.\.venv-tts-misaki\Scripts\python.exe -m pip uninstall -y spacy-curated-transformers
.\.venv-tts-misaki\Scripts\python.exe -m spacy download en_core_web_sm
.\.venv-tts-misaki\Scripts\python.exe -m pip check
```

Install Python 3.12 first if `py -3.12` is unavailable: `winget install --id Python.Python.3.12 --exact`, reopen PowerShell, and run `py -0p` to verify. Do not uninstall Python 3.13.

**Windows compatibility fix (confirmed on the existing setup):** the English extra installs the unused `spacy-curated-transformers` plugin. With newer PyTorch, running `python -m spacy download` can fail with `AttributeError: module 'torch.jit' has no attribute 'script'`. The uninstall command above removes that optional plugin before downloading the small English spaCy model. Our English G2P uses `trf=False`; Hindi G2P uses eSpeak, so neither requires this plugin. `pip check` checks metadata, not this runtime incompatibility. If you have already installed the packages, run just the uninstall, spaCy download and check commands. The full extra can still download large packages; the verified fix does not require reinstalling or downgrading PyTorch.

Verify English phonemization after setup:

```powershell
.\.venv-tts-misaki\Scripts\python.exe -c "from misaki import en, espeak; g2p = en.G2P(trf=False, british=False, fallback=espeak.EspeakFallback(british=False)); print(g2p('[Redis](/ɹˈɛdɪs/) is a database.')[0])"
```

The setup requires internet once for packages and the lightweight English spaCy model. Existing Kokoro model and voice files under `models/kokoro` are reused; no extra Kokoro weights or GPU are required. The generator uses American English Misaki without a transformer and an eSpeak fallback for out-of-dictionary words. After setup, the generation path runs locally.

#### Add pronunciation overrides to the UTF-8 voiceover input

```text
[Redis](/ɹˈɛdɪs/) is an in-memory data store. It helps reduce database load.

[pause:0.8]

Now let's see what happens when the cache is empty.
```

`[word](/phonemes/)` tells Misaki which Kokoro-compatible phoneme sequence to use for that word. The surrounding plain text is phonemized automatically. See the [Misaki English phoneme reference](https://github.com/hexgrad/misaki/blob/main/EN_PHONES.md); phonemes use Kokoro's conventions, which are not identical to generic IPA. Do not add a phoneme tag to every word; reserve it for pronunciation corrections and audition the result. Keep these annotations in the TTS input, not in the displayed captions.

#### Generate Kokoro Fenrir with Misaki and pauses

```powershell
.\.venv-tts-misaki\Scripts\python.exe scripts/generate_local_voiceover.py `
  --model kokoro `
  --voice am_fenrir `
  --language en `
  --phonemizer misaki `
  --speed 0.90 `
  --paragraph-pause 0.8 `
  --sentence-pause 0.2 `
  --input "public/data/PC-YT-Long-en/voiceover-script.txt" `
  --output "public/audio/PC-YT-Long-en/voiceover-fenrir-redis-misaki.wav"
```

Use the same command for spiritual English narration with the `AV-YT-Long-en` input/output paths and chosen English Kokoro voice. A plain English script without pronunciation overrides is also supported. Add `--dry-run` to validate the model, voice, markup, pause durations and Misaki phonemization without writing audio. `--sentence-pause 0` keeps the natural delivery within paragraphs; explicit pause markers still override automatic pauses. Use a new output filename for each take.

To return to the original pipeline, omit `--phonemizer misaki` (or use `--phonemizer espeak`) and remove raw phoneme overrides from the input. The generator rejects raw phoneme markup when Misaki is not enabled instead of letting another phonemizer read it aloud. Text-based `say:` overrides remain available.

#### Hindi Kokoro: inline phonemes and pronunciation inspection

Use the same `.venv-tts-misaki` environment above. No additional Hindi weights or spaCy model are needed if you already have the Kokoro Hindi voice in the voice bundle. Kokoro's [language routing](https://github.com/hexgrad/kokoro/blob/main/kokoro/pipeline.py) uses eSpeak for Hindi; our parser handles `[word](/phonemes/)` explicitly and sends the complete phoneme sequence for a speech segment to Kokoro.

To inspect the Hindi phonemes before deciding on a correction, run:

```powershell
.\.venv-tts-misaki\Scripts\python.exe -c "from misaki.espeak import EspeakG2P; g2p = EspeakG2P(language='hi'); print(g2p('शिव शक्ति')[0])"
```

Copy a Kokoro-compatible phoneme sequence, adjust it if needed, and audition it. Hindi eSpeak output and Kokoro's vocabulary are not identical; not every IPA sound is supported by Kokoro. The generator checks explicit phoneme symbols against the tokenizer vocabulary when available. Plain Hindi text is automatically phonemized, and `[word](/phonemes/)` bypasses that conversion for the specified word. Do not use the literal placeholder `phonemes` in production. For a smoke test, start with unannotated Hindi text, or use a text-based spelling override as shown next.

```powershell
.\.venv-tts-misaki\Scripts\python.exe scripts/generate_local_voiceover.py `
  --model kokoro `
  --voice hm_omega `
  --language hi `
  --phonemizer misaki `
  --speed 0.90 `
  --paragraph-pause 0.6 `
  --sentence-pause 0 `
  --pronunciation-dictionary "config/hindi-pronunciation.json" `
  --input "public/data/AV-YT-Short-hi/script.txt" `
  --output "public/audio/AV-YT-Short-hi/voiceover-omega-misaki.wav"
```

Use `hm_psi`, `hf_alpha`, or `hf_beta` instead if available in the downloaded voice bundle. Append `--dry-run` to check phonemization, or use a short sample and listen before generating the whole narration.

### Pronunciation spelling overrides and reusable dictionaries (both engines)

Text-based pronunciation overrides work with the default eSpeak route, Misaki English/Hindi Kokoro and Supertonic. They change only the text submitted for synthesis, not the source file or captions.

```text
यह [API](say:ए पी आई) का उदाहरण है।

[pause:0.6]

अब आगे बढ़ते हैं।
```

Use `[original](say:pronunciation-friendly spelling)` for acronyms, alternative spellings or deliberate word-by-word pronunciation. Use raw `[original](/phonemes/)` only with Kokoro `--phonemizer misaki`. Both inline types can coexist with pause markers and automatic paragraph/sentence pauses. Avoid nested tags and line breaks inside a marker.

To correct recurring words once, use `--pronunciation-dictionary PATH`. The repository includes editable starter dictionaries [config/hindi-pronunciation.json](config/hindi-pronunciation.json) and [config/english-pronunciation.json](config/english-pronunciation.json); their initial entries are spelling examples, not required pronunciation changes. Save any personal copy in UTF-8 JSON, for example:

```json
{
  "API": {"say": "ए पी आई"},
  "AI": {"say": "ए आई"}
}
```

For a Kokoro-only English phoneme dictionary entry:

```json
{
  "Redis": {"phonemes": "ɹˈɛdɪs"}
}
```

Each key is an exact, case-sensitive word or phrase, and each entry contains precisely one `say` or `phonemes` field. The phoneme value must omit surrounding slashes. Inline overrides win over dictionary entries, longer matching phrases take precedence, and substitutions happen once (no cascading replacements or matching inside a longer word). Use `say` entries for a dictionary shared with Supertonic. If a matching `phonemes` entry is used without Kokoro Misaki, the generator stops with an error rather than speaking phoneme symbols aloud. Pronunciation replacements are applied after pause segmentation, so they do not introduce additional automatic pauses.

**Hindi Supertonic M5 using the same text dictionary:**

```powershell
.\.venv-tts\Scripts\python.exe scripts/generate_local_voiceover.py `
  --model supertonic `
  --voice M5 `
  --language hi `
  --speed 0.90 `
  --silence-duration 0.15 `
  --paragraph-pause 0.6 `
  --sentence-pause 0 `
  --pronunciation-dictionary "config/hindi-pronunciation.json" `
  --input "public/data/AV-YT-Short-hi/script.txt" `
  --output "public/audio/AV-YT-Short-hi/voiceover-M5-pronunciation.wav"
```

Supertonic does not require the Misaki environment. For English, use the English dictionary and the appropriate English voice and input/output paths. Add the dictionary option to the Fenrir command above if needed. For scripts that contain pronunciation markup, use the shared `generate_local_voiceover.py` command rather than the standalone M5 v10 auto-pacing wrapper.

Audition corrections: spelling substitutions may change accent or timing, and phoneme overrides cannot add unsupported sounds or fix underlying model expressiveness. Update Remotion captions/timing against the chosen recording. The offline regression tests cover dictionary parsing, Hindi word boundaries, pronunciation routing, inline precedence and pauses; model audio quality must be verified locally.

### Optional voice tuning (M5 natural narration)

Supertonic-only options: `--steps` (8), `--silence-duration` (0.3 seconds), `--max-chunk-length` (300). Both engines support optional FFmpeg post-processing: `--pitch` (semitones), `--highpass` (Hz), `--bass-hz` (180), `--bass-db`, `--presence-hz` (3500), `--presence-db`, `--treble-hz` (8000), `--treble-db`, `--lufs`. Effects are disabled by default; FFmpeg must be on PATH when enabled. Pitch shifting uses resampling and tempo compensation and may introduce artifacts. Loudness normalization is single-pass.

#### Hindi spiritual narration

```powershell
.\.venv-tts\Scripts\python.exe scripts/generate_local_voiceover.py `
  --model supertonic `
  --voice M5 `
  --language hi `
  --speed 0.95 `
  --steps 16 `
  --silence-duration 0.4 `
  --max-chunk-length 200 `
  --pitch -0.5 `
  --highpass 70 `
  --bass-hz 180 `
  --bass-db 2 `
  --presence-hz 3500 `
  --presence-db -2.5 `
  --treble-hz 8000 `
  --treble-db -1.5 `
  --lufs -16 `
  --input "public/data/AV-YT-Short-hi/script.txt" `
  --output "public/audio/AV-YT-Short-hi/voiceover-M5-natural.wav"
```

#### English and Hindi spiritual narration with M5 v10

Run this from the repository root with FFmpeg on PATH. For an existing TTS environment, install the extra dependency once with `.\.venv-tts\Scripts\python.exe -m pip install scipy==1.18.1`.

English is the default. Use `--language en` or `--language english` to select it explicitly.

```powershell
.\.venv-tts\Scripts\python.exe scripts/generate_m5_v10.py `
  --language en `
  --speed 0.94 `
  --silence-duration 0.15 `
  --input "public/data/AV-YT-Long-en/script.txt" `
  --output "public/audio/AV-YT-Long-en/voiceover-M5-v10-shorter-pauses.wav"
```

For Hindi Shorts, use `--language hi` or `--language hindi`. Both languages use the same M5 v10 settings. Hindi sentence grouping recognizes । and ॥.

```powershell
.\.venv-tts\Scripts\python.exe scripts/generate_m5_v10.py `
  --language hi `
  --speed 0.94 `
  --silence-duration 0.15 `
  --input "public/data/AV-YT-Short-hi/script.txt" `
  --output "public/audio/AV-YT-Short-hi/voiceover-M5-v10-hi.wav"
```

For another narration, change both paths and choose an unused WAV filename. Add `--dry-run` to check the input and load M5 without generating audio.

The generator automatically groups sentences into short spoken paragraphs, keeping existing blank-line breaks and adding pauses after questions and at transitions. It prefers clause boundaries for sentences over 300 characters. Only whitespace can change. It checks every word and punctuation mark before synthesis and uses a temporary copy, leaving your input untouched.

Manual pacing is optional. A matching `script-M5.txt` beside `script.txt` takes priority. If the words, case or punctuation differ, the generator ignores the stale copy and automatically paces the current script. Passing a file ending in `-M5.txt` directly keeps its existing pacing.

Speed and silence are adjustable for Hindi and English. For a faster read with shorter gaps, try `--speed 1.10 --silence-duration 0.05`. Speed must be positive and defaults to `0.94`.

The default `--silence-duration 0.15` adds 150 ms between speech chunks. Use `0` for no added silence or `0.4` for the previous v10 setting. M5 also produces natural pauses within and around phrases, so the audible gap can be longer.

The M5 v10 wrapper also accepts `--paragraph-pause` and `--sentence-pause`, and forwards them to the shared generator. For example, add `--paragraph-pause 1.0 --sentence-pause 0` to the v10 command above. Explicit `[pause:0.6]` markers also work. Automatic paragraph pauses apply to the paced text (including any paragraph breaks introduced by v10); use `0` to retain the preset's original timing behavior.

The preset uses Supertonic 3 M5 at a default speed of 0.94, 12 steps and a 300-character chunk target. It applies a 50 Hz high-pass, −0.75 dB at 180 Hz, gentle bass reduction below 265 Hz, adaptive 125–390 Hz resonance control and −15 dB at 8 kHz (Q 1). It preserves the model's pitch and skips loudness normalization.

Keep approved WAVs. Each synthesis can vary, and the two word-specific edits in the original v10 recording were timed to that take alone. The preset leaves those timestamps out of new recordings.

#### Prompt for natural M5 narration

Use this optional prompt when you want to choose pauses by meaning. Replace the placeholder with the full contents of `script.txt`. Save the response as UTF-8 plain text in `script-M5.txt` beside the original. Keep `script.txt` unchanged.

```text
Format the English narration below for Supertonic M5. Aim for a calm,
conversational reading with a natural rhythm.

Change only whitespace between existing words. Preserve every word in
order, including repetitions, spelling, capitalization, names, numbers,
quotes, dashes and punctuation. Never split or join words.

Keep related sentences together. Put one blank line between spoken
paragraphs. Add a break where a listener would naturally pause after a
question, before a shift in thought, or after a key insight. Avoid a
break at every comma or after every short sentence.

Aim for one to three sentences per paragraph, usually under 210
characters. Keep a complete sentence together up to 300 characters.
For longer sentences, prefer a break at an existing clause boundary.
Keep names, numbers with units and technical terms together.

Before replying, compare the input and output after replacing each run
of whitespace with one space and trimming both ends. Correct any other
differences. Return only the complete narration as plain text. Add no
headings, notes, pause markers, SSML or Markdown fences.

[Paste the full script here]
```

Keep `--input` pointed at `script.txt` with either `generate_m5_v10.py` or `generate_local_voiceover.py --v10-processing`. Append `--dry-run` to the command and look for `Using manual pacing from`. If the generator reports `Ignoring`, the text differs and automatic pacing will be used. Passing `script-M5.txt` directly skips this comparison.

#### Manual M5 tuning with the original generator

Use these **original v10 settings** with [generate_local_voiceover.py](scripts/generate_local_voiceover.py). Run from the repository root with FFmpeg and SciPy installed as described above. Choose a fresh output name for each take.

```powershell
.\.venv-tts\Scripts\python.exe scripts/generate_local_voiceover.py `
  --v10-processing `
  --model supertonic `
  --voice M5 `
  --language en `
  --speed 0.94 `
  --steps 12 `
  --silence-duration 0.4 `
  --max-chunk-length 300 `
  --pitch 0 `
  --highpass 50 `
  --bass-hz 180 `
  --bass-db -0.75 `
  --presence-hz 3500 `
  --presence-db 0 `
  --treble-hz 8000 `
  --treble-db -15 `
  --input "public/data/AV-YT-Long-en/script.txt" `
  --output "public/audio/AV-YT-Long-en/voiceover-M5-v10-manual-01.wav"
```

The approved recording used **0.4 seconds** of added silence. To match the **current v10 generator** instead, change only `--silence-duration` to `0.15`. Leave `--lufs` out in both cases. Loudness normalization was disabled.

`--v10-processing` uses the same pacing and filters as `generate_m5_v10.py`. It selects a matching `script-M5.txt` when available, otherwise it automatically groups the input. After the 50 Hz high-pass and −0.75 dB cut at 180 Hz, the shared processing reduces the bass below 265 Hz by 1.25 dB and adaptively cuts 125–390 Hz by up to 2.2 dB. The −15 dB EQ at 8 kHz (Q 1) runs last. The flag leaves the explicit synthesis and EQ controls above adjustable.

The original take also had local bass cuts on the two opening “why” sounds. Those edits used 3.5 dB at 1.47–1.85 s and 5 dB at 6.64–7.23 s, plus an extra 0.5 dB in both intervals during the later bass pass. New takes can differ in timing, so neither generator applies those fixed timestamps. Keep the approved WAV for exact playback.

| To adjust | What to change |
|---|---|
| Delivery | Try `--speed 0.90` or `1.0`. Change `--steps` (alias `--total-steps`) to compare synthesis quality and time. |
| Pauses | `--silence-duration` adds seconds between chunks. Try `0`, `0.15` or `0.4`. `--max-chunk-length` is a character target. |
| Pitch and rumble | `--pitch` shifts by semitones from −6 to +6. `--highpass` sets a cutoff in Hz. Zero disables either effect. |
| Tone | Each `-hz` value selects a center frequency. Each `-db` value boosts or cuts that band. Zero gain disables it. Try `--treble-db -10` for less attenuation. |
| Loudness | `--lufs` sets the normalization target. A more negative target gives quieter audio. |

Append `--dry-run` to the last line to load the model and check arguments without writing audio. Run `.\.venv-tts\Scripts\python.exe scripts/generate_local_voiceover.py --help` to list all options.

#### English technical narration

```powershell
.\.venv-tts\Scripts\python.exe scripts/generate_local_voiceover.py `
  --model supertonic `
  --voice M5 `
  --language en `
  --speed 0.95 `
  --steps 16 `
  --silence-duration 0.4 `
  --max-chunk-length 200 `
  --pitch -0.5 `
  --highpass 70 `
  --bass-hz 180 `
  --bass-db 2 `
  --presence-hz 3500 `
  --presence-db -2.5 `
  --treble-hz 8000 `
  --treble-db -1.5 `
  --lufs -16 `
  --input "public/data/PC-YT-Long-en/script.txt" `
  --output "public/audio/PC-YT-Long-en/voiceover-M5-natural.wav"
```

The Hindi and technical examples show manual tuning options. `--dry-run` is optional and intentionally omitted from production commands because it skips audio generation. Compare against a synthesis-only take (omit all FFmpeg options); effects cannot restore missing expressive prosody. These are audition settings, not guaranteed improvements. Use `--help` for arguments and a fresh output filename for every take.

### 6. Remove Kokoro and Supertonic from Windows

Close any running narration jobs. Open a fresh PowerShell window in the repository root. The setup keeps both engines and their Python packages in `.venv-tts`. To remove them and the two downloaded Kokoro files, run the following commands. Review the locations printed by `-WhatIf`, then remove `-WhatIf` and run the block again to delete them.

```powershell
if (!(Test-Path -LiteralPath '.\scripts\generate_local_voiceover.py')) {
    throw 'Open PowerShell in the repository root first.'
}
Remove-Item -LiteralPath '.\.venv-tts' -Recurse -Force -WhatIf
Remove-Item -LiteralPath '.\models\kokoro\kokoro-v1.0.onnx', '.\models\kokoro\voices-v1.0.bin' -WhatIf
```

If you installed the optional Misaki environment, you can remove it separately (also previewing with `-WhatIf`):

```powershell
Remove-Item -LiteralPath '.\.venv-tts-misaki' -Recurse -Force -WhatIf
```

Supertonic 3 stores its model and voice styles in a cache shared by projects under your Windows account. If you used the default cache and no other project needs it, preview this command and remove `-WhatIf` to delete the cache.

```powershell
Remove-Item -LiteralPath "$env:USERPROFILE\.cache\supertonic3" -Recurse -Force -WhatIf
```

To clean up audition files, open `out\voice-samples` in File Explorer and delete the samples you no longer need. Your narration scripts and production recordings live separately under `public\data` and `public\audio`.

## Quick instruction for an external LLM

When given this README and a topic or narration, return one ready-to-paste Antigravity prompt. Decide the target slot, audience, creative style, relevant exact skill names, visual grammar, workflow, assets and validation. Explain skill selection inside the prompt; do not simply say "use all skills". If the user supplied voiceover, preserve it. If no audio exists, plan narration first and defer exact timing. Default to free/local assets, 1080p and preview only. Do not ask for details that can be inferred or inspected locally; identify genuinely missing inputs. Do not claim to have inspected files beyond this README. If asked for a new unsupported slot, propose it explicitly rather than inventing an existing composition.

## Snapshot of the actual implementation

| Slot | Composition | Source entry | Current registered scene components | Timing |
|---|---|---|---|---|
| AV-YT-Long-en | LongBookVideo | LongComposition.tsx | Scene1–Scene21 | Audio metadata with script fallback; script fps (default 30) |
| AV-YT-Short-hi | BookShort | BookShort.tsx | Scene01–Scene14 | 30 fps; audio metadata with script fallback; 4-frame visual lead |
| PC-YT-Long-en | GolangInterviewVideo | TechLongComposition.tsx | Scene1–Scene22 | JSON metadata; scene boundaries derived from next scene start |

All source entries live under src/videos/<slot>/. These scene counts are current implementation details, not target quotas. Update scene registration, chapter metadata and scene-specific helpers together when changing counts. PC maps scenes by array index, so mismatches can break rendering. AV short falls back to Scene01 for unknown IDs, which can conceal mistakes. Root.tsx registers the three compositions; reuse them. Current PC Root default voiceover is MP3 even though constants read audio_path from JSON: reconcile both if changing audio extension. AV short currently defaults to voiceover_2min.wav and enables BGM; verify or disable missing BGM and review its volume. AV long defaults to voiceover.wav and optional BGM off; subtitles off, soundscape on by default.

## Actual data contracts (snapshot, not interchangeable)

All paths below are relative to public/. All timing values are seconds unless explicitly frames. JSON examples are illustrative structural examples, not actual production timing. Do not feed placeholders to render.

### AV-YT-Long-en

```json
{
  "title": "Example", "slug": "AV-YT-Long-en", "style": "Cinematic documentary",
  "bookTitle": "", "reference": "", "fps": 30, "totalDurationSec": 10,
  "audioSrc": "audio/AV-YT-Long-en/voiceover.wav",
  "palette": {"background":"#070811","backgroundGlow":"#0F1328","gold":"#D4AF37","saffron":"#FF9933","mist":"#94A3B8"},
  "scenes": [{"id":1,"phase":"Opening","type":"hook","startSec":0,"endSec":10,
    "narration":"Example narration","onScreenHighlight":"Key idea","quoteText":null,
    "visualDescription":"Describe meaningful shots","animationCue":"Describe motion","sfxCue":"Describe sound"}]
}
```

Optional script fields: totalDurationFrames, audioSrc; palette ivory; scene durationSec, sanskritText, lineCues. A line cue has line, startSec, endSec, relStartSec, relEndSec, text. data/AV-YT-Long-en/timestamps.json is an array of subtitle cues: [{"sceneId":1,"sceneType":"hook","text":"Example","start":0,"end":1}]. DocumentarySubtitles hides meditation/stillness cues. LongComposition imports script and timestamps statically and Root also fetches them. SoundscapeLayer, DocumentarySubtitles, fonts.ts, scenes/Shared.tsx and CinematicPrimitives.tsx are reusable slot-specific resources.

### AV-YT-Short-hi

```json
{"title":"Example","aspectRatio":"9:16","scenes":[{"id":1,"start":0,"end":10,"narration":"Example","visual":"Describe the shot","highlight":"Key idea"}]}
```

Optional top-level description, aspectRatio, style; optional scene highlight. data/AV-YT-Short-hi/word-timestamps.json is an array of {"text":"word","start":0,"end":0.5}. transcript.txt fallback parser expects timestamped lines such as 00:00 Example text (also supports hours and Speaker labels); plain untimed text alone is not sufficient for that parser. Root fetches all three files. ShortCaptions.tsx provides word/chunk highlighting and Devanagari handling. scenes/constants.ts and Shared.tsx contain slot design rules. Verify Hindi/Sanskrit text and caption alignment manually.

### PC-YT-Long-en

```json
{
  "video_metadata":{"title":"Example","fps":30,"resolution":{"width":1920,"height":1080},"total_duration_seconds":10,"audio_path":"audio/PC-YT-Long-en/voiceover.mp3"},
  "scenes":[{"scene_number":1,"scene_id":"opening","scene_title":"Opening","chapter":"Introduction","start_time":"00:00.00","end_time":"00:10.00","start_seconds":0,"end_seconds":10,"duration_seconds":10}]
}
```

These are the fields consumed by scenes/constants.ts and the starter initializer. Add narration/visual planning fields only after checking local schema; arbitrary JSON does not automatically generate TSX. ChapterName, CHAPTERS, CHAPTER_COLORS and ChapterProgressBar currently reflect the circuit-breaker reference; adapt to new topic. scenes/Shared.tsx and CircuitDiagram.tsx are reusable examples, not required for every topic. PC duration is not automatically probed by Root; measure audio and set metadata accordingly. Update TechLongComposition's component array to match the scene list. Current PC composition has a chapter HUD and optional BGM; captions are not automatically enabled.

### Timestamp generation and compatibility

scripts/generate_timestamps.py uses faster-whisper on CPU/int8, two threads, default tiny.en; command: python scripts/generate_timestamps.py PC-YT-Long-en base.en. Install faster-whisper in a local Python environment if needed. It currently reads voiceover.mp3, forces English and writes timestamps.json as {"duration":number,"words":[{"word":"text","start":0,"end":0.5}]}. It is not a generic Hindi/WAV transcriber. Adapt or use a suitable multilingual model and actual input extension for Hindi; convert output to each slot's expected schema (text vs word, cue array vs object). Preserve raw timestamps, check proper nouns, align to approved narration and do not overwrite existing timestamp files without review. src/lib/timing.ts also has Mediabunny duration and ElevenLabs caption-alignment helpers; inspect callers before reuse.

## Complete installed skill inventory

Every name below resolves to .agents/skills/<name>/SKILL.md in this snapshot. Group descriptions are routing guidance, not full upstream instructions. Read selected skills locally, including their references and prerequisites. Never assume all providers are installed or enabled. Existing .claude/skills links may not cover newly added skills; canonical files remain the source of truth.

### Motion direction and narration timing (4)

Choose the tools that fit the shot or audio track. Preserve unrendered Shorts, approved narration and existing timing files. Use a fresh output path for analysis and wait for approval after preview before rendering a full video.

| Capability | When to use it |
|---|---|
| [Cinetic](.agents/skills/cinetic/SKILL.md) | Plan Remotion shots, camera moves, kinetic type and transitions. |
| [Reanimate](.agents/skills/reanimate/SKILL.md) | Measure timing, easing and staging in an authorized reference and compare preview frames. |
| [Motionmaxxing](.agents/skills/motionmaxxing/SKILL.md) | Review typography, depth and pacing. Adapt techniques to Remotion and check the bundled NOTICE before using assets. |
| [WhisperX](.agents/skills/whisperx/SKILL.md) | Recover missing word timestamps from narration. Check Hindi, Sanskrit and technical terms against the approved script. |
| [Librosa via music-to-video](.agents/skills/music-to-video/scripts/analyze-beatgrid.py) | Analyze beats and energy in music. Librosa is a Python dependency of an existing skill, so it adds no skill directory. |

See the [shared routing guide](docs/workflows/common/skill-selection.md) for pinned upstream sources. Keep example kits outside production compositions.

#### Local setup on Windows

Codex and Antigravity use `.agents/skills/`. Claude Code imports the project rules through `CLAUDE.md`. On a fresh clone, run this PowerShell block from the repository root to create missing local Claude links. Existing folders are preserved.

```powershell
New-Item -ItemType Directory -Force -Path .claude/skills | Out-Null
foreach ($name in 'cinetic','reanimate','motionmaxxing','whisperx') {
    $target = (Resolve-Path ".agents/skills/$name").Path
    $link = ".claude/skills/$name"
    if (!(Test-Path -LiteralPath $link)) {
        New-Item -ItemType Junction -Path $link -Target $target
    }
}
```

For local audio analysis, install FFmpeg and make sure `ffmpeg` and `ffprobe` are on PATH. The following commands use a separate Python environment. WhisperX may download models on first use.

```powershell
python -m venv .venv-video-tools
.venv-video-tools/Scripts/python.exe -m pip install librosa whisperx
.venv-video-tools/Scripts/python.exe -m pip check
.venv-video-tools/Scripts/whisperx.exe --help
```

### Universal production (5)

Core planning, verification, teaching, visual direction and QA.

`instructional-storytelling`, `production-quality-gates`, `research-and-verification`, `video-production`, `visual-explanation-design`.

### Remotion (16)

React composition, frame animation, captions, media, Studio, rendering, documentation and migration.

`remotion-best-practices`, `remotion-captions`, `remotion-create`, `remotion-docs`, `remotion-elements`, `remotion-interactivity`, `remotion-license`, `remotion-maps`, `remotion-markup`, `remotion-multimedia`, `remotion-render`, `remotion-saas`, `remotion-studio`, `remotion-to-hyperframes`, `remotion-upgrade`, `remotion`.

### Motion and design (26)

Shot grammar, layout, typography, transitions, character movement and UI motion.

`character-animation-qa`, `figma`, `framer-motion`, `graphic-designer`, `gsap-core`, `gsap-frameworks`, `gsap-performance`, `gsap-plugins`, `gsap-react`, `gsap-scrolltrigger`, `gsap-timeline`, `gsap-utils`, `lottie-bodymovin`, `motion-doctrine`, `motion-graphics`, `oversized-cursor`, `pose-library-design`, `seam-craft`, `style-sampling`, `svg-character-animation`, `tailwind-design-system`, `vercel-composition-patterns`, `vercel-react-best-practices`, `video-shotcraft`, `visual-style`, `web-design-guidelines`.

### Diagrams, math, data and 3D (19)

Architecture, sequences, charts, algorithm traces, math and spatial models.

`3d-asset-generation`, `analytics-dashboard`, `beautiful-mermaid`, `d3-viz`, `gemini-infographic`, `manim-composer`, `manimce-best-practices`, `manimgl-best-practices`, `threejs-animation`, `threejs-fundamentals`, `threejs-geometry`, `threejs-interaction`, `threejs-lighting`, `threejs-loaders`, `threejs-materials`, `threejs-postprocessing`, `threejs-shaders`, `threejs-textures`, `threejs-world-generation`.

### HTML and screen demonstrations (10)

Standalone HTML motion and screen capture; isolate experiments.

`hyperframes-animation`, `hyperframes-cli`, `hyperframes-core`, `hyperframes-creative`, `hyperframes-media`, `hyperframes-registry`, `hyperframes`, `playwright-recording`, `synthetic-screen-recording`, `website-to-video`.

### Audio, speech and music (18)

Optional TTS, transcription, dubbing, sound design and captions.

`acestep`, `azure-speech-to-text`, `azure-text-to-speech`, `captions-overlay`, `doubao-tts`, `dubbing`, `elevenlabs`, `fish-audio-tts`, `lyria`, `music-to-video`, `music`, `sound-effects`, `speech-engine`, `speech-to-text`, `text-to-speech`, `voice-builder`, `voice-changer`, `voice-isolator`.

### Generated media and provider integrations (20)

Optional image/video generation and provider workflows; verify credentials, costs and rights.

`ai-video-gen`, `atlas-cloud`, `avatar-video`, `bfl-api`, `comfyui`, `dashscope`, `faceswap`, `flux-best-practices`, `gemini-api-dev`, `gemini-omni-flash-api`, `gemini-omni`, `grok-media`, `heygen`, `kling-official`, `ltx2`, `minimax-h3`, `pika-h3-flex`, `realtime`, `seedance-2-0`, `seedance-2-5`.

### Editing and assets (12)

Media sourcing, inspection, editing, conversion and assembly.

`create-video`, `cut-the-curve`, `ffmpeg`, `media-use`, `reverse-any-video`, `slideshow`, `video-asset-sources`, `video-download`, `video-edit`, `video-toolkit`, `video-translate`, `video-understand`.

### Audience and publishing (19)

Research, hooks, scripts, retention, packaging, chapters and repurposing.

`changelog-video`, `content-matrix`, `gemini-carousel`, `hook-generator`, `newsletter-voice`, `niche-research`, `pinned-comment`, `post-formatter`, `post-scorer`, `post-writer`, `profile-optimizer`, `quote-post`, `reels-scripting`, `youtube-thumbnail`, `yt-chapters`, `yt-edit`, `yt-package`, `yt-retention`, `yt-script`.

### Agent maintenance (7)

Agent setup and provider maintenance, not routine scene creation.

`agents`, `migration`, `onboarding`, `provider-model-refresh`, `provider-refresh-oct23`, `setup-api-key`, `update-skills-from-changelog`.

## Content-to-visual decision matrix

| Content | Recommended style and visual grammar | Specialist skills (in addition to universal orchestration) |
|---|---|---|
| Distributed systems, API migration | Animated architecture, request lifelines, overlapping rollout timeline, failure/rollback | beautiful-mermaid, motion-graphics, remotion-best-practices, video-shotcraft |
| Caching, circuit breakers, concurrency | Moving request tokens, state transitions, parallel lanes, clear hit/miss and recovery | beautiful-mermaid, motion-graphics, remotion-best-practices |
| Algorithms, DSA, math | Stepwise state mutation, highlighted code, small worked examples | manim-composer, manimce-best-practices, remotion-best-practices |
| Programming tutorial | Syntax-highlighted code, terminal output, UI demonstrations | synthetic-screen-recording, playwright-recording, remotion-best-practices |
| Data or benchmarks | Labeled charts with real units, source and scale | d3-viz, motion-graphics |
| Networking, infrastructure | Packet flow, topology, deployment boundaries, optional spatial depth | beautiful-mermaid, threejs-animation, remotion-best-practices |
| Scripture and philosophy | Cinematic documentary, primary-source cards, metaphor, conceptual diagrams | video-shotcraft, visual-style, video-asset-sources, remotion-best-practices |
| Guided meditation | Restrained slow motion, natural textures, silence and minimal typography | visual-style, video-shotcraft, ffmpeg, sound-effects |
| Mythology/history | Narrative chronology, maps, clearly labeled illustration, licensed archival media | video-shotcraft, video-asset-sources, remotion-maps, motion-graphics |
| Hindi Shorts | Vertical visual hierarchy, fast meaningful hook, readable Devanagari captions | hook-generator, video-shotcraft, remotion-captions, yt-package |
| Abstract concepts | Symbolic transformations, before/after, annotated metaphors | motion-graphics, visual-style, remotion-best-practices |

Choose style per topic, not a fixed channel aesthetic. Technical default: crisp editorial motion graphics, navy/neutral background, consistent semantic colors, readable code and labels. Spiritual default: cinematic editorial documentary, subject-appropriate palette, restrained motion, verified quotations. Mix methods when useful; no repetitive SVG-only slides or decorative B-roll for its own sake. Optional 3D, AI imagery and external tools require justification and availability. Do not make a diagram imply false scientific evidence.

## Execution prompt output contract

A web LLM should produce a single prompt containing these sections, filled with topic-specific details:
1. Goal, topic, audience, language, format, slot and composition ID.
2. Inputs: narration/audio paths if known, whether already approved, and missing items to inspect.
3. Exact master and specialist skill names, why each is relevant, and local SKILL.md paths.
4. Required local reading order and target slot files.
5. Creative direction: narrative arc, palette, typography, motion, camera, caption and sound choices.
6. Topic-specific visual plan: explain key concepts through distinct shots, show changes over time, include failure/recovery or reflection as appropriate; identify factual claims to verify.
7. Audio alignment and slot-specific JSON contract; ask local agent to probe real audio and create compatible data, scenes, helpers and asset manifest.
8. Free-first media plan and fallback per asset; no paid API without approval.
9. Implementation boundaries: reuse slot, update scene registry and timing, preserve unrelated files and approved narration.
10. QA commands, visual/audio checks, honest report and preview-only stop condition.

Example request to web LLM: "Using this README, create an Antigravity prompt for an English technical long-form video explaining zero-downtime API and database migration. Voiceover is already available. Choose the best skills and visual style. Use free resources and stop at preview."

Example expected routing: PC-YT-Long-en / GolangInterviewVideo; video-production, research-and-verification, visual-explanation-design, production-quality-gates, beautiful-mermaid, motion-graphics, video-shotcraft, remotion-best-practices. Use expand/contract timeline, old/new service versions, backward-compatible schema, backfill and rollback gates; distinguish database-specific guarantees. Inspect existing PC script and chapter constants, align actual MP3, implement scenes, type-check, preview. Do not render.

Example spiritual routing: AV-YT-Long-en / LongBookVideo; video-production, research-and-verification, visual-explanation-design, production-quality-gates, video-shotcraft, visual-style, video-asset-sources, remotion-best-practices, ffmpeg. For a scripture-based topic, verify source and translation, use cinematic footage plus explanatory graphics, preserve voiceover and contemplative pauses, verify rights and preview. Add instructional-storytelling only if narration is being written/revised.

## Detailed repository operations and policies

## 1. Repository Structure

```text
remotion-yt-video-workflow/
├── .agents/
│   └── skills/                        # Canonical shared agent skills
├── AGENTS.md / CLAUDE.md             # Agent rules and import
├── .claude/skills/                   # Existing agent links
├── docs/workflows/                   # Shared and slot-specific guides
├── docs/references/                  # Reference production history
├── scripts/                          # Local initializer and timestamp generator
├── skills-lock.json                  # Skill package provenance
├── public/
│   ├── audio/
│   │   └── <slug>/                    # e.g., AV-YT-Short-hi/
│   │       ├── voiceover.m4a          # Narration audio (mp3 / wav / m4a)
│   │       └── bgm.mp3                # Optional background music
│   └── data/
│       └── <slug>/                    # e.g., AV-YT-Short-hi/
│           ├── script.json            # Structured scene breakdown & metadata
│           └── transcript.txt         # Plain-text transcript for timing/captions
├── src/
│   ├── components/                    # Shared UI components across compositions
│   │   ├── GlobalBackground.tsx
│   │   ├── SyncedCaptions.tsx
│   │   └── TopHighlightBadge.tsx
│   ├── design/                        # Shared theme tokens and styling configs
│   │   └── techTheme.ts
│   ├── lib/                           # Font loaders and frame-timing helpers
│   │   ├── fonts.ts
│   │   └── timing.ts
│   ├── types/                         # Shared TypeScript interfaces
│   │   └── short.ts
│   ├── videos/                        # Reusable format templates & active scenes
│   │   ├── AV-YT-Long-en/
│   │   │   ├── LongComposition.tsx
│   │   │   └── scenes/                # Scene1.tsx ... Scene21.tsx
│   │   ├── AV-YT-Short-hi/
│   │   │   ├── BookShort.tsx
│   │   │   ├── ShortCaptions.tsx
│   │   │   └── scenes/                # constants.ts, Shared.tsx, Scene01.tsx ... Scene14.tsx
│   │   └── PC-YT-Long-en/
│   │       ├── TechLongComposition.tsx
│   │       └── scenes/                # Scene1.tsx ... Scene22.tsx
│   ├── Root.tsx                       # Registers all Remotion compositions
│   └── index.ts                       # Remotion entry point
├── out/                               # Rendered MP4 exports
├── package.json
└── remotion.config.ts
```

### Folder Roles
* **`src/videos/`**: Holds reusable channel/format templates (`LongComposition.tsx`, `BookShort.tsx`, `TechLongComposition.tsx`) and their active `scenes/` components.
* **`src/components/`, `src/design/`, `src/lib/`, `src/types/`**: Shared UI primitives, theme definitions, font/timing utilities, and TypeScript types reused across templates.
* **`public/data/<slug>/`**: Holds `script.json` (scene breakdown, narration, visual cues) and `transcript.txt` (spoken text used for caption/timing alignment).
* **`public/audio/<slug>/`**: Holds the `voiceover` audio (`mp3`, `wav`, or `m4a`) and an optional `bgm` track.

---

## 2. Slug & Folder Naming Convention

Every video slot follows the naming pattern:

`<Channel>-<Platform>-<Format>-<Language>`

Examples: `AV-YT-Long-en`, `AV-YT-Short-hi`, `PC-YT-Long-en`

### Token Reference

| Token | Meaning |
| :--- | :--- |
| `AV` | Spiritual channel |
| `PC` | Programming channel |
| `YT` | YouTube platform |
| `Long` | Long-form video (16:9, `1920x1080`) |
| `Short` | Short-form vertical video (9:16, `1080x1920`) |
| `hi` | Hindi language |
| `en` | English language |

### Active Template Slots (`src/Root.tsx`)

| Folder Slug | Channel | Format | Aspect Ratio | Language | Remotion Composition ID |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `AV-YT-Long-en` | Spiritual (`AV`) | Long-form (`1920x1080`) | 16:9 | English (`en`) | `LongBookVideo` |
| `AV-YT-Short-hi` | Spiritual (`AV`) | Short-form (`1080x1920`) | 9:16 | Hindi (`hi`) | `BookShort` |
| `PC-YT-Long-en` | Programming (`PC`) | Long-form (`1920x1080`) | 16:9 | English (`en`) | `GolangInterviewVideo` |

---

## 3. Creating a New Video (Reusable Slot Workflow)

Produce a new video by reusing the matching template slot:

1. **Add Media & Data:** Place `voiceover` (`mp3`/`wav`/`m4a`), optional `bgm`, `script.json`, and `transcript.txt` in the matching `public/audio/<slug>/` and `public/data/<slug>/` folders.
2. **Update Scenes:** Update the scene components inside `src/videos/<slug>/scenes/` to match the new script.
3. **Preview & Render:** Preview the composition in Remotion Studio, verify audio/visual sync, and wait for explicit approval before rendering the final MP4.
4. **Tag the Commit:** Tag the finished commit in Git (e.g., `git tag video/<slug>-<date>-<topic>`) before replacing assets for the next video.

---

## 4. Setup, Previewing & Rendering

### Prerequisites
* **Node.js** (see package.json engines)
* **FFmpeg and FFprobe** (install on PATH for standalone audio analysis; Remotion also supplies its own rendering binaries)
* Install dependencies with `npm ci`

### Common Commands

```bash
# 1. Type-check all compositions and scenes
npx tsc --noEmit

# 2. Launch Remotion Studio
npm run dev -- --force-new --port=3005

# 3. Optional QA test-render the first 15 seconds (450 frames at 30fps)
npx remotion render <CompositionId> out/<slug>-test.mp4 --frames=0-449 --crf=18 --concurrency=2

# 4. After approval: render full 1080p MP4 (use --concurrency=2 on 8 GB RAM machines)
npx remotion render <CompositionId> out/<slug>-1080p.mp4 --crf=18 --scale=1 --concurrency=2

# 5. After approval: render 4K (3840x2160) from a 16:9 composition
npx remotion render <CompositionId> out/<slug>-4K.mp4 --crf=18 --scale=2 --concurrency=2
```


---

## 5. AI Agent Skills & Prompting Guide

### Installed Skills

**Mandatory Desire Hook:** Before creating or revising any narration/script, read `.agents/skills/desire-hook/SKILL.md` and apply its audience-outcome, relatable-character, candidate selection, curiosity and payoff rules in the requested language. Apply to every slot and standalone script request. Preserve approved narration or supplied voiceover; enhance visual hooks only unless rewriting is authorized. For narration-only/TTS requests output only the finished narration.

| Skill Pack | Target Stage | When to Use |
| :--- | :--- | :--- |
| [`desire-hook`](.agents/skills/desire-hook/SKILL.md) | Mandatory scripting & retention | Audience desire, relatable character, five candidate hooks, natural re-hooks and truthful payoff before TTS. |
| `remotion-dev/skills` | Remotion Composition & Rendering | Building/updating React/TSX scenes in `src/videos/<slug>/`, captions, multimedia, and rendering. |
| [`bang-motion`](.agents/skills/bang-motion/SKILL.md) | Cinematic Motion Design & Visual Storytelling | Continuous-camera explainers, kinetic typography, engaging openers and anti-slideshow transitions for technical and spiritual videos. Adapt HTML motion concepts into native frame-based Remotion; isolate optional HTML prototypes in `experiments/`. |
| `video-shotcraft` | Shot Design & Motion Pacing | Planning camera movement, visual rhythm, transitions, and shot-by-shot composition for `AV-*` / `PC-*` videos. |
| `hyperframes` | Standalone HTML/CSS/UI Demos | Rapidly prototyping standalone web/UI motion demos (output to `experiments/hyperframes/<topic>/`, never inside `src/`). |
| `OpenMontage` | External Clips & Multi-Asset Assembly | Downloading B-roll, assembling external video clips, or multi-asset timelines (output to `experiments/openmontage/<topic>/`). |
| `social-media-skills` | Hooks, Retention & Scripting | Generating scroll-stopping hooks (`hook-generator`), content matrices (`content-matrix`), and drafting `script.json`. |
| `elevenlabs/skills` | Voiceover & Dubbing | Synthesizing narration (`text-to-speech`) or multi-language dubbing (`dubbing`) into `public/audio/<slug>/`. |
| `ffmpeg-skill` | Audio/Video Post-Processing | Audio normalization, trimming, format conversion, or local caption burn-in (provided via `OpenMontage`'s `ffmpeg` skill). |
| `google-gemini/gemini-skills` | AI Images & Video (`GEMINI_API_KEY`) | Official `google-genai` SDK image generation/editing (`gemini-api-dev`) and `gemini-omni-1.2-flash` video/I2V (`gemini-omni-flash-api`). |
| `vargHQ/video-asset-sources` | Stock Footage & Commercial Licensing | Sourcing CC0/royalty-free B-roll, music, and SFX across 97 databases (Pexels, Pixabay, Wikimedia, Freesound) with `record_asset.py` license tracking. |
| `youtube-agent-skill` | YouTube Hooks, Retention & Packaging | Long-form YouTube hook scoring (`yt-script`), Studio retention audits (`yt-retention`), title+thumbnail pairing (`yt-package`), chapters (`yt-chapters`), and transcript cuts (`yt-edit`). |

### Multi-Agent Setup (`Codex`, `Antigravity` & `Claude Code`)

- **Codex and Antigravity:** Read the canonical `.agents/skills/bang-motion/SKILL.md` when selected; no duplicate installation is needed.
- **Shared Skills:** All project skills live in `.agents/skills/` and have existing links in `.claude/skills/`; newly added skills may need links or direct canonical reads.
- **Shared Routing Rules:** `AGENTS.md` defines the canonical slot-reuse, path, type-safety, and skill-routing rules. `CLAUDE.md` imports `@AGENTS.md` so both agents follow identical conventions.

### Auto-Selection Routing Rules

When you ask an agent to *"use whichever skill is best"*, it evaluates the task against `AGENTS.md`, states the selected skill(s) and reason before editing files, and isolates non-Remotion experiments:
- **Standard Channel Videos (`AV-*`, `PC-*`):** Routed to `remotion-dev/skills` + `video-shotcraft` inside `src/videos/<slug>/`.
- **Cinematic Motion / Continuous Visual Storytelling:** Select `bang-motion` alongside `video-shotcraft` and `remotion-best-practices` when the topic benefits from kinetic text, continuous action, motivated camera moves or non-slide-based explanations. Preserve approved narration and stop at Studio preview.
- **Hooks & Scripts:** Always invoke `desire-hook` before narration; then route to `social-media-skills` (`hook-generator`, `content-matrix`) -> `public/data/<slug>/script.json`.
- **Voiceover & Dubbing:** Routed to `elevenlabs` skills -> `public/audio/<slug>/`.
- **Audio/Format Utilities:** Routed to `ffmpeg` skill.
- **Standalone UI Demos / External B-Roll:** Isolated inside `experiments/hyperframes/<topic>/` or `experiments/openmontage/<topic>/` (git-ignored via `.gitignore`).

### Universal shared skills (technical + spiritual)

Every video uses the **same** skill catalog, regardless of `AV-*` or `PC-*` channel. `video-production` is the master orchestration skill. Four complementary shared skills have been added: `research-and-verification` (primary sources and claim checking), `instructional-storytelling` (viewer-first teaching), `visual-explanation-design` (diagram/sequence/timeline/cinematic choices), and `production-quality-gates` (accuracy, rights, timing, visuals and audio). All installed visual, Remotion, audio and publishing skills remain available to either channel; only the slot workflow changes creative direction. See [installation & validation](docs/workflows/common/INSTALLATION.md) and [capability routing](docs/workflows/common/skill-selection.md).

### Agent entry point and workflow routing

**If you are an external LLM reading only this README:** you have enough context to recommend a production approach and generate an execution prompt. You do not have the contents of linked files unless supplied or fetched. Do not invent their schemas, skill instructions, asset availability or test results. Tell the repository-aware agent to inspect them before editing.

**If you are an agent with repository access:** read the following in order, before changing files.

| Order | File | Purpose |
|---|---|---|
| 1 | `AGENTS.md` | Mandatory repository rules |
| 2 | `.agents/skills/video-production/SKILL.md` | Shared orchestration entry point |
| 3 | `docs/workflows/README.md` | Workflow index |
| 4 | `docs/workflows/common/production-pipeline.md` | Shared production stages and QA |
| 5 | `docs/workflows/common/skill-selection.md` | Capability-to-skill routing |
| 6 | `docs/workflows/<slug>/WORKFLOW.md` | Slot-specific creative direction; all three active slots documented |
| 7 | `src/Root.tsx`, `src/videos/<slug>/`, `public/data/<slug>/`, `public/audio/<slug>/` | Actual composition, schema, narration and assets |
| 8 | Selected `.agents/skills/<skill>/SKILL.md` files | Actual execution instructions |

For Claude Code also inspect CLAUDE.md and confirm the shared skill links resolve. If a skill is not automatically discovered, read its canonical file directly. For an undocumented slot, follow existing slot conventions and common rules; report missing specialization.

### Video-specific direction

| Slot | Recommended approach | Additional reading |
|---|---|---|
| AV-YT-Long-en | Cinematic spiritual documentary: curiosity hook, scripture context, metaphors, hybrid cinematic footage and native diagrams, contemplative pacing, restrained sound, accurate Sanskrit | [AV workflow](docs/workflows/AV-YT-Long-en/WORKFLOW.md), [VBT reference](docs/references/AV-YT-Long-en/VBT-Verses-61-62.md) |
| PC-YT-Long-en | Technical educational video: first principles, interview framing, animated system behavior, code, algorithms, architecture, tradeoffs, failure/recovery; verify technical claims | [PC workflow](docs/workflows/PC-YT-Long-en/WORKFLOW.md), [visualization recipes](docs/workflows/PC-YT-Long-en/technical-visualization.md). Proposed, not yet end-to-end validated. |
| AV-YT-Short-hi | Hindi vertical spiritual storytelling, accurate sources, mobile-readable captions and purposeful beats | [Hindi Shorts workflow](docs/workflows/AV-YT-Short-hi/WORKFLOW.md) |

### Shared skill capability summary

The following are shared skill directory names or local workflow capabilities, not a requirement to install everything. Verify current inventory and read relevant SKILL.md files. Select only what the content needs.

| Need | Candidate skills / methods |
|---|---|
| Research and accuracy | Official technical sources, executable examples, primary scripture; slot workflow |
| Script, hooks, retention | desire-hook, yt-script, hook-generator, yt-retention, content-matrix |
| Storyboard, visual direction | video-shotcraft, visual-style, motion-doctrine, bang-motion |
| Architecture, sequences, state machines, databases, concurrency, networking, timelines | beautiful-mermaid, remotion-best-practices, PC visualization recipes |
| Algorithms, memory, mathematics | manim-composer, manimce-best-practices, native SVG |
| Code, terminal, UI | remotion-best-practices, synthetic-screen-recording, hyperframes, playwright-recording |
| Charts and data | d3-viz |
| Animation, typography, compositing | bang-motion, motion-graphics, remotion-elements, remotion-multimedia, seam-craft |
| 3D | threejs-animation, threejs-fundamentals |
| Images, video and stock | gemini-api-dev, bfl-api, comfyui, ai-video-gen, video-asset-sources |
| Audio, transcription, captions | speech-to-text, local Whisper, ffmpeg, remotion-captions, text-to-speech |
| Music and effects | music, sound-effects, acestep |
| QA and performance | video-understand, video-toolkit, web-design-guidelines, remotion-best-practices |
| YouTube packaging | youtube-thumbnail, yt-package, yt-chapters, yt-edit |

### End-to-end production contract

1. Identify slot, topic, audience and supplied inputs. Preserve approved narration and voiceover. If audio is supplied, do not synthesize it again.
2. Inspect actual script schema and audio duration; transcribe locally and align sentence/word timestamps to real speech. Estimated timings are provisional.
3. Choose relevant skills and creative direction; state reasons before editing. Create shot-level storyboard with narration timing, visual purpose, motion, assets, sound and fallback.
4. Source or generate assets, record license/attribution and retrieval information. Prefer native diagrams for technical accuracy; cinematic assets when useful for spiritual storytelling.
5. Implement only target slot, reuse components, synchronize deterministic frame-driven motion, mix optional licensed music/SFX with ducking, preserve silence.
6. Run TypeScript check, inspect representative frames and short QA clips as needed, verify content, timing, readability, asset rights and audio. Report actual results and limitations.
7. Stop at Remotion Studio preview. Full render only after explicit approval. Then package title, description, chapters and thumbnail; archive approved reference with an annotated Git tag.

### Zero-cost-first policy

Use existing local tools and supplied media first. External APIs are optional: GEMINI_API_KEY, FAL_KEY, BFL_API_KEY, ELEVENLABS_API_KEY, HEYGEN_API_KEY, PEXELS_API_KEY may be required by specific providers; verify actual skill configuration and free-tier terms. Missing credentials or HTTP 503 must trigger a fallback, not repeated retries or paid calls. Prefer licensed stock, Wikimedia/public-domain assets, local generation and native Remotion graphics. Never expose credentials or commit restricted raw media. No paid services without explicit approval. Do not promise view counts.

### Prompt templates for external AI tools

Paste this README into Gemini, DeepSeek, ChatGPT or another LLM. Give the topic, slot, available narration/audio, desired tone and any constraints. Ask it to generate a concise content-specific prompt for the repository-aware agent, using the following contract.

```text
Target slot: <AV-YT-Long-en | PC-YT-Long-en | AV-YT-Short-hi>
Topic: <topic>
Inputs: <narration path, voiceover path, or missing inputs>
Goal: <new video | enhance existing video | storyboard only | packaging>

Use the shared video-production skill.
For every new or revised script, read .agents/skills/desire-hook/SKILL.md
and apply it before voiceover. Preserve approved narration and supplied audio.
Read AGENTS.md, .agents/skills/video-production/SKILL.md,
docs/workflows/README.md, docs/workflows/common/production-pipeline.md,
docs/workflows/common/skill-selection.md, and the target slot's WORKFLOW.md
if present. Inspect actual composition, data schema and selected SKILL.md files.
Choose content-appropriate visual direction and skills. Consider bang-motion for
cinematic openers, kinetic typography and continuous visual storytelling;
read its SKILL.md and adapt relevant ideas into native Remotion rather than
replacing the video engine with HTML. Preserve supplied audio,
align to actual timestamps, reuse target slot, use zero-cost resources and
verify asset rights. Perform QA and stop at preview; do not render full MP4.
Report selected skills, files changed, validation and blockers.
```

For storyboard-only requests, return narration beats, visual purpose, suggested assets, motion and sound; do not claim exact JSON compatibility without the actual schema or exact timings without audio. For enhancement, preserve approved narration, duration and working fallbacks. For packaging, use actual transcript/timestamps and avoid invented analytics.

### Git and extensibility

Keep main shared across channels. Use temporary feature branches and annotated tags for approved snapshots (e.g. video/<slug>-<date>-<topic>). Add a new slot workflow by creating docs/workflows/<slug>/WORKFLOW.md and linking it from the index; reuse common skills and pipeline. Do not create permanent channel-specific skill copies. Review licensing, secrets, media sizes and reproducibility before committing or tagging.

## Local-only production data (fresh clone)

All `public/` production files are intentionally ignored, including scripts, transcripts, timestamps, voiceovers, stock footage and audio. Source components, skills, workflows and tooling remain tracked. Before pulling the cleanup into an existing workspace, copy the entire `public/` directory outside the repository; Git may remove previously tracked files. Restore the backup after pulling.

From the repository root run `npm ci` and `node scripts/init-local-video-data.mjs`. The initializer creates synthetic schema starter files and directories without overwriting existing data. These are not a playable sample video. Existing scenes are reference code and may require local media and topic-specific timing. Supply actual narration and voiceover and have the agent generate real data and update the target scenes before preview/render. Run `npx tsc --noEmit` after initialization and implementation. Keep private production backups outside Git; public tags alone cannot reproduce videos without local assets. Historical commits may still contain previously tracked data.

## Runtime and maintenance notes

Node engines: ^20.19.0 || ^22.13.0 || >=24; Remotion 4.0.548, React 19.3.1, TypeScript 5.9.3 at this snapshot. Existing dependencies include Remotion captions, ElevenLabs integration, Google fonts, media/media-utils, Whisper WebGPU, Hugging Face transformers and Mediabunny. Optional libraries such as D3, Manim, Three.js and Mermaid are not guaranteed npm/runtime dependencies merely because their skills exist. Check package.json and selected skill instructions. remotion.config.ts uses Rspack, JPEG frame images, overwrite output and two-second default premount. npm run build bundles; npm run lint runs ESLint and tsc. Keep this README inventory, schema examples and routing updated whenever skills, slots or dependencies change. The VBT reference documents an enhanced visual preview, not a confirmed final render; do not claim end-to-end validation for every slot.
