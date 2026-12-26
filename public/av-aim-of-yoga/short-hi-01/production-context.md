# Production Context — `AV-YT-Short-hi` (`aim-of-yoga-hi`)

**Topic / Working Title:** योग का अंतिम लक्ष्य क्या है?  
**Source:** Sri Aurobindo, *Elements of Yoga*, Chapter 1 (paraphrased Hindi exposition; verify exact chapter wording before adding any verbatim English/Hindi quotation card in Stage 2)  
**Stage:** Stage 1 complete (inspection, `ffprobe` + sample-level audio audit, direct listening review, offline Hindi Wav2Vec2 forced alignment, hardware/WebGL2/dependency/skill audit, deterministic procedural architecture plan).  
**Status:** **No animation code written, no script or voiceover modified, no stock footage downloaded, no AI images generated, no music added, no video rendered, no git commit/push performed.**

## 1. Slot, Composition & Episode Isolation

| Field | Value |
| :--- | :--- |
| Channel / Slot | `AV-YT-Short-hi` |
| Composition ID (`src/Root.tsx`) | **`BookShort`** (reused — do **not** register a duplicate composition) |
| Suggested Episode ID | **`aim-of-yoga-hi`** (add to `ShortEpisodeId` union in Stage 2) |
| Aspect / Resolution | **`1080 × 1920`** (9:16 vertical) |
| FPS | **`30 fps`** (`SHORT_FPS`) |
| Exact Audio Duration | **`58.320000 s`** (`2,799,360` sample frames @ `48 kHz`) |
| Required Composition Frames | **`1,750` frames** (`Math.ceil(58.32 * 30)` = `1750`, covering `58.3333 s`; `0.0133 s` tail pad) |
| Isolated Episode Data Dir | `public/data/AV-YT-Short-hi/aim-of-yoga-hi/` |
| Source Script (untouched) | `public/data/AV-YT-Short-hi/script.txt` (`2,712` bytes, `1,052` chars, NFC, `10` paragraphs, `11` sentences, `210` words, SHA-256 `9FCCCE0202E1CF70F3560925F51248D0E6CB99AC4FD87FCA4D0B823258531D64`) |
| Source Voiceover (untouched) | `public/audio/AV-YT-Short-hi/voiceover.wav` (`11,197,518` bytes, `48 kHz`, dual-mono `pcm_s16le`, SHA-256 `8450C52DBF086DA06430CB6A423D8ACA3429B8B490C83E1190FE54F22CE4959C`) |
| Preserved Existing Episodes | `anger-hi` (`src/videos/AV-YT-Short-hi/AngerHi/`), `shiva-spiral`, `sakshi`, `vbt63-short`, `ThreeGuna`, legacy `scenes/`, `AV-YT-Long-en`, `AV-YT-Short-en`, `PC-YT-Long-en` |
| Visual Constraint | **100% code-driven procedural animation.** No stock footage, no AI-generated images, no photographic slideshow, no external image/video generation APIs. |

## 2. Critical Path Collision Warning (`anger-hi` Audio Overwrite)

> [!WARNING]
> `src/videos/AV-YT-Short-hi/AngerHi/validation.ts` and `src/Root.tsx` currently set `BookShort`'s **default** episode to `'anger-hi'` and read `ANGER_HI_AUDIO_SRC = "audio/AV-YT-Short-hi/voiceover.wav"`, asserting `Math.abs(probedDurationSec - 39.76) <= 1 / 30`.
>
> Because `public/audio/AV-YT-Short-hi/voiceover.wav` now holds the new **`58.32 s`** `aim-of-yoga-hi` narration (timestamp `2026-12-25 19:10:44`), and no backup copy of `anger-hi`'s `39.76 s` (`7,633,998`-byte) WAV was found in `public/` or `out/` (only `shiva-spiral`'s `9,218,634`-byte WAV exists under `out/shiva-spiral/`), opening `BookShort` with its current default `'anger-hi'` prop will throw a duration mismatch error.

**Recommended Stage 2 isolation (do NOT edit in Stage 1):**
1. Do **not** alter `AngerHi/` code, `anger-hi` planning files, or `public/data/AV-YT-Short-hi/script.txt` / `voiceover.wav` without authorization.
2. In Stage 2, copy (or point directly to, if approved) the untouched WAV into an episode-isolated folder `public/audio/AV-YT-Short-hi/aim-of-yoga-hi/voiceover.wav` (keeping checksum identical), register `aim-of-yoga-hi` as a distinct `ShortEpisodeId` branch in `src/Root.tsx` **before** the legacy fallback, and either switch `BookShort`'s default episode prop to `'aim-of-yoga-hi'` or pass `--props` explicitly.
3. Ask the user whether they have an offline backup of `anger-hi`'s `39.76 s` WAV if they still intend to preview/render `anger-hi`.

## 3. Spiritual Editorial Six-Point Check (`docs/workflows/common/spiritual-editorial.md`)

*(Verified against the approved narration; no script rewrite authorized or performed.)*

| Check | Grounding in Approved Script & Procedural Direction |
| :--- | :--- |
| Audience | A sincere practitioner who meditates, feels calmer or temporarily uplifted, yet notices desires, fear, and anxiety return as soon as meditation ends — wondering what yoga is actually aiming at. |
| Click / First Frame (muted) | Frame 0 opens already moving inside a luminous-turbulence → stillness contrast: agitated crimson/violet curl-field particles converging toward a fragile gold ring around a symbolic meditating silhouette, with crisp Hindi opening legibility (`अगर योग करने से...`) and zero Sanskrit prerequisites. |
| Promise | `S01` (`0.04–7.50 s`): poses the recognizable question — if mind calms, anger fades, desires are controlled, *have you reached yoga's final aim?* First direct insight lands immediately in `S02` (`7.62–11.84 s`): *Sri Aurobindo says the final aim is complete union with the Divine.* |
| Progression | `S01` Question / surface calm vs inner turmoil (`0.04–7.50 s`) → `S02` Core thesis: complete union (`7.62–11.84 s`) → `S03` Pivot question: *what does complete union mean?* (`11.86–13.93 s`) → `S04–S05` Partial realizations: spiritual plane, mind & heart (`14.01–21.21 s`) → `S06–S07` Relapse after meditation / incomplete transformation (`21.31–32.35 s`) → `S08` Integral Yoga: thoughts, feelings, desires, **even physical consciousness** (`32.37–39.11 s`) → `S09–S10` Daily life expression; *no part untouched* (`39.23–52.10 s`) → `S11` Payoff: *not merely experiencing the Divine in meditation, but living that Divinity in our whole being* (`52.18–58.00 s`). |
| Experience | Concrete familiar contrast in `S06` (`21.31–28.37 s`): stillness inside meditation versus stepping back out into desires, fear, and worries. Grounded daily-life triad in `S09` (`39.23–46.76 s`): *how we think, feel, and act*. |
| Payoff | Returns directly to `S01`'s question: control of calm/anger alone is not the goal; `S11` (`52.18–58.00 s`) resolves the fractured opening geometry into one unified luminous mandala-cosmos embracing every layer (thought, emotion, desire, physical life). |

### Epistemic & Symbolic Representation Standard
- Every procedural visual (curl fields, concentric harmonic waves, lotus petals, nested geometric shells, glowing meditating silhouette, cosmic sphere) is explicitly an **artistic symbolic metaphor** for philosophical ideas in Sri Aurobindo's Integral Yoga.
- Do **not** label concentric rings or glowing regions as literal chakras, anatomical nerves, measurable bio-energy, or scientifically validated brain/aura states.
- Treat the narration as philosophical exposition / spiritual teaching (distinguishing belief and metaphor from empirical claims).

## 4. Philosophical & Visual Progression (Seed Spec)

**Six-stage continuous transformation arc:**
`Turbulence → Inner Peace → Partial Realization → Incomplete Transformation → Complete Integration → Union with the Divine`

| Stage | Sentence(s) | Time (s) | Frames @ 30 fps | Core Symbolic Motif (one continuous 3D world) |
| :--- | :--- | ---: | ---: | :--- |
| 1. Turbulence → Apparent Calm | S01 | `0.04–7.50` | `1–225` | Crimson/violet curl-noise particle storm briefly compressing around a translucent meditating silhouette, hinting at surface control while deeper eddies churn underneath. |
| 2. Thesis & Question of Union | S02–S03 | `7.62–13.93` | `229–418` | Particles organize into a radiant gold axis & single luminous core ring (`पूर्ण एकता`), then split open gently as the camera pushes inward asking *"अर्थ क्या है?"*. |
| 3. Partial Realization | S04–S05 | `14.01–21.21` | `420–636` | Upper crown/spiritual shell and inner mind/heart rings illuminate in warm gold & ivory — while lower/outer shells stay dim indigo wireframe. |
| 4. Incomplete Transformation | S06–S07 | `21.31–32.35` | `639–971` | Camera pulls back out of the calm meditation chamber; crimson/violet desire-fear filaments pull particles back into turbulence around the unlit outer shell. |
| 5. Complete Integration | S08–S10 | `32.37–52.10` | `971–1563` | Harmonic wave propagation sweeps from core through **every nested shell** (thought → feeling → desire → physical lattice), unfolding a parametric 3D lotus & mathematical mandala until *zero* dark pockets remain (`अछूता न रहे`). |
| 6. Union with the Divine | S11 | `52.18–58.00` | `1565–1740` | Nested shells, lotus, and particle streams dissolve their boundaries into one serene, breathing ivory-gold field spanning the entire portrait frame; gentle settle through frame `1749` (`58.32 s`). |

### Artistic Color Palette (Interpolate in OKLab/OKLCH, never raw sRGB)
| Token | Hex | Role |
| :--- | :--- | :--- |
| Deep Midnight Indigo | `#060914` | Primary void/stage ground (opaque `#root` anti-flash backing + shadow floor) |
| Luminous Gold | `#F5BD55` | Integral harmony, awakened geometric edges, divine unity emphasis |
| Warm Ivory | `#FFF1CE` | Devanagari caption base ink, luminous highlights, core radiance |
| Deep Violet | `#7254D8` | Contemplative depth, subtle outer field transition, non-muddy bridge between indigo & gold |
| Crimson | `#B83D42` | Turbulence, unresolved desire/fear/anxiety tension (recedes as integration progresses) |

> **Perceptual interpolation note (from `color-motion`):** Linear sRGB mixing between `#060914` and `#F5BD55` creates murky olive-gray midpoints. Mix in **OKLab/OKLCH** inside GLSL and TS helpers, routing shadows via indigo/violet toward gold/ivory, and add subtle procedural hash dithering to eliminate 8-bit H.264 banding in dark gradients.

## 5. Existing Reusable Code & Components Inspected

| Source File | What to Reuse / Adapt (do NOT modify original episodes) |
| :--- | :--- |
| `src/videos/AV-YT-Short-hi/AngerHi/AngerHiEpisode.tsx` | Continuous root-level `<Html5Audio useWebAudioApi pauseWhenBuffering={false} acceptableTimeShiftInSeconds={0.4} />` mounted outside visual cuts; clean episode props contract. |
| `src/videos/AV-YT-Short-hi/AngerHi/AngerHiCaptions.tsx` | Episode-scoped Devanagari caption rail (`Mukta` + `Noto Sans Devanagari` + `Tiro Devanagari Hindi`), whole-word span splitting (never splits matras/conjuncts/nuktas), cubic ease-out tint curve, `fontSynthesisWeight: "none"`, wide feathered scrim gradient, protected 9:16 mobile safe zone. **Adapt** colors from espresso/amber (`#100B09`) to indigo (`#060914`) and swap keywords for `aim-of-yoga-hi`. |
| `src/videos/AV-YT-Short-hi/AngerHi/validation.ts` | Fail-loud invariant assertion pattern (`assertValidPlan`) checking frame contiguity, bounds, header match, and non-empty lines. |
| `src/videos/AV-YT-Short-hi/Vbt63Short/ShrineScene3D.tsx` | Remotion `<ThreeCanvas>` + R3F `<CameraRig>` using `useLayoutEffect` (zero `useFrame()`) and `camera.updateProjectionMatrix()`; ACESFilmic tone mapping config. |
| `src/videos/AV-YT-Short-hi/Vbt63Short/shrineShaders.ts` | `THREE.ShaderMaterial` patterns with `AdditiveBlending`, `depthWrite: false`, smooth non-strobing radial harmonic waves (`createConsciousnessFieldMaterial`, `createIgnitionWaveMaterial`). |
| `src/videos/AV-YT-Short-hi/Vbt63Short/proceduralTextures.ts` | Deterministic Mulberry32 PRNG (`createSeededRandom`) and procedural soft radial halo `CanvasTexture`. |
| `src/videos/AV-YT-Short-hi/Vbt63Short/BrassLotus.tsx` | Reference pattern for rotational petal arrays (upgrade to true parametric curved 3D lotus petals via custom `BufferGeometry` in Stage 2). |
| `src/videos/AV-YT-Short-hi/Vbt63Short/Vbt63ShortCaptions.tsx` | Protected `nowrap` multi-word Devanagari compound grouping (`श्री अरविंदो`, `पूर्ण एकता`, `संपूर्ण अस्तित्व`, etc.). |
| `src/videos/AV-YT-Short-hi/Sakshi/math.ts` | Pure deterministic easing curves (`easeOutCubic`, `easeInOutCubic`, `easeOutExpo`, `smoothstep`), hashes, `clamp01`, `prog`, `lerp` (zero `Date.now()` / `Math.random()`). |
| `src/videos/AV-YT-Short-hi/ShivaSpiral/ink.ts` & `Gaze.ts` | `C²`-continuous `ease()`, log-space `zoom()`, phyllotaxis seed spiral (`2.39996 rad`), and `useCurrentScale()` preview-resolution scaling pattern (`ShivaSpiral/index.tsx`). |
| `src/videos/AV-YT-Short-hi/scenes/constants.ts` | `SAFE_ZONE` portrait constants (`left: 80, right: 150, top: 180, bottom: 300, captionTop: 1120..1480`) and `DEVANAGARI_FONT_FAMILY` Google Font stack. |
| `src/videos/AV-YT-Short-hi/ShortCaptions.tsx` | **Do NOT use directly** — `PRIORITY_KEYWORDS` is hardcoded to Shiva/VBT terms (`महादेव`, `अनालोचन`, `विज्ञान`, etc.). Note its `TimedWord` schema (`{ text, start, end }`) is satisfied by our `word-timestamps.json` (includes both `"word"` and `"text"`). |

## 6. Relevant Repository Skills Selected (and Excluded)

- **Core workflow:** `video-production`, `research-and-verification`, `production-quality-gates`, `whisperx` (used in Stage 1 offline).
- **Motion, framing & color direction:** `bang-motion`, `cinetic`, `video-shotcraft`, `visual-style`, `visual-explanation-design`, `reanimate`, `motionmaxxing`, `shot-composition`, `color-motion`.
- **Implementation:** `remotion-best-practices` (+ `rules/3d.md`), `remotion-captions`, `remotion`, `remotion-markup`, `remotion-studio`, `remotion-render`, `ffmpeg`.
- **3D, shaders & math:** `threejs-fundamentals`, `threejs-geometry`, `threejs-shaders`, `threejs-lighting`, `threejs-materials`, `threejs-postprocessing`, `threejs-animation`, `threejs-textures`, `threejs-world-generation` (architecture reference), `manim-composer` & `manimce-best-practices` (planning/math vocabulary only — Manim binary is not installed).
- **Explicitly excluded:** all stock/AI-image/AI-video generation skills (`ai-video-gen`, `video-asset-sources`, `seedance-*`, `kling-official`, `bfl-api`, `comfyui`, `gemini-omni*`, etc.) per the 100% code-driven constraint.

## 7. Stage 1 Deliverables Created

All saved under `public/data/AV-YT-Short-hi/aim-of-yoga-hi/`:
- `production-context.md` (this file)
- `audio-analysis.md`
- `word-timestamps.json` (`210` words)
- `sentence-timestamps.json` (`11` sentences, `10` paragraphs)
- `phrase-timestamps.json` (`52` phrases, 2–5 words, protected Hindi compounds)
- `technical-capabilities.md`
- `animation-architecture.md`

## 8. Open Decisions / Blockers Before Stage 2 Implementation

1. **Audio artifact at `~51.72–52.10 s`:** Direct listening caught an extraneous spoken `"डॉट"`/`"dot"` syllable between `"अछूता न रहे।"` and `"क्योंकि योग..."` (confirmed acoustically by a `-19.9 dB` burst followed by a `-71.1 dB` micro-gap at `52.12 s`). Decide whether to leave untouched or supply/authorize a clean edit.
2. **`anger-hi` WAV collision:** Confirm whether `public/audio/AV-YT-Short-hi/voiceover.wav` should be copied into `aim-of-yoga-hi/` and whether an offline backup of `anger-hi`'s `39.76 s` WAV should be restored separately.
3. **Optional music bed:** No music added per Stage 1 instructions; decide in Stage 2 whether to keep voice-only or add a locally generated procedural tanpura/ambient drone or CC0 track.
4. **Voiceover loudness:** Raw WAV measures `-21.8 LUFS` (~`6.8–7.8 LU` below the `-15 to -14 LUFS` Shorts starting range). Confirm whether non-destructive gain + `-1 dBTP` limiting should be applied in Stage 2.
5. **Primary source check:** Confirm whether to show a subtle attribution label (`श्री अरविंदो · Elements of Yoga, Ch. 1`) — verify exact chapter reference before adding any verbatim quote.
