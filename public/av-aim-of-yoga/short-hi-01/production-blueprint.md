# Production Blueprint — `AV-YT-Short-hi` (`aim-of-yoga-hi`)

**Title / Topic:** योग का अंतिम लक्ष्य क्या है?  
**Source:** Sri Aurobindo, *Elements of Yoga*, Chapter 1 (Hindi philosophical exposition — not a verbatim translated block quote; verify exact chapter wording before adding any quotation card in Stage 3)  
**Composition / Slot:** `BookShort` (`AV-YT-Short-hi`), episode ID **`aim-of-yoga-hi`**  
**Canvas:** **`1080 × 1920`** (9:16 vertical) · **`30 fps`** · **`1,750` frames** (`58.320000 s` exact voiceover + `0.0133 s` tail pad)  
**Visual Mandate:** **100% code-driven cinematic generative art.** Zero stock footage, zero AI images/videos, zero photographic backgrounds, zero downloaded templates, zero slideshow cuts.

---

## 1. Executive Summary & Tech-Stack Decision

| Layer | Chosen Solution | Rationale |
| :--- | :--- | :--- |
| **Timeline, Captions & Continuous Audio** | **Remotion `4.0.548`** (`BookShort`) + root `<Html5Audio>` + HTML/CSS Devanagari rail | Deterministic arbitrary frame seeking, HarfBuzz complex-script Devanagari shaping, slot isolation matching `anger-hi`. |
| **3D Scene, Camera & Geometry** | **`@remotion/three` `4.0.548` + `@react-three/fiber` `9.8.2` + `three` `0.187.0`** | Already installed! Hardware-accelerated on RX 5500M (`--gl=vulkan`) with `angle` (iGPU) & `swangle` (CPU) fallbacks. One persistent `<ThreeCanvas>` across all 1,750 frames. |
| **Procedural Fields & Effects** | **Custom GLSL `ShaderMaterial`** (`THREE.Points`, `InstancedMesh`, Polar SDF quad, Fresnel shells, Voronoi cracks, OKLab mix + hash dithering) | O(1) GPU evaluation, crisp infinite-res math symmetry, zero framebuffer feedback loops, 100% seek-safe. |
| **Optional Offline Math Precompute** | **Python `.venv-video-tools` (`numpy 2.5.5`, `scipy 1.18.1`, `numba 0.68.1`)** | Precomputes **authentic RK4 strange-attractor filaments** (`180 × 64 × 3 float32 ≈ 138 KB` `.bin`) for `M07` (`इच्छाओं, भय और चिंताओं`) in `< 0.5 s` — zero runtime ODE solver cost! Falls back seamlessly to closed-form trig attractor ribbons if absent. |
| **Blender / Manim / C++ Evaluation** | **Not installed & NOT recommended here** | Blender, Manim, and C++ compilers (`g++`/`clang++`/`cl`/`cmake`) are absent. Installing them adds multi-GB bloat without improving real-time WebGL particle/shader unity inside Remotion. Note `go` is installed but unnecessary. Python `numba` gives near-C++ ODE precompute speed already. |
| **External Dependencies Needed** | **ZERO** | All required packages (`three`, `@remotion/three`, R3F, `@remotion/google-fonts`, bundled `EffectComposer`/`UnrealBloomPass`/`ParametricGeometry`/`SVGLoader`) are already installed. |

## 2. Opening Concept & Continuous World Thesis

- **Selected Opening Concept:** **Concept C — *The False Equilibrium*** (evaluated against *Radiant Lotus Bloom* and *Pure Crimson Chaos Vortex*; full comparison in [retention-plan.md](retention-plan.md)).
- **Core World Metaphor (*Four-Shell Integral Cosmos* — artistic symbolic metaphor, NOT literal anatomy/science):**
  - `S0` **Spiritual Core (`Bindu`):** Fibonacci sphere + procedural padmasana meditating silhouette contour + 12-fold Polar SDF mandala.
  - `L1` **Mind (`विचार`):** Geodesic `IcosahedronGeometry` + 3D Lissajous nodal curves.
  - `L2` **Heart (`भावनाएँ`):** Parametric toroidal rose surface.
  - `L3` **Desire / Vital (`इच्छाएँ`):** Curl-noise jets & Lorenz/Aizawa strange-attractor filaments that unknot into golden helixes upon integration.
  - `L4` **Physical Consciousness (`शारीरिक चेतना`):** Dodecahedral/phyllotaxis crystalline lattice + Voronoi crack shader healing into unified gold.

## 3. Master 10-Movement Blueprint (`0 → 1,750` frames, zero gaps)

| ID | Movement | Frames | Time (s) | Spoken Anchor | Core Visual Evolution | Transition Out |
| :--- | :--- | ---: | ---: | :--- | :--- | :--- |
| **M01** | The False Equilibrium | `0–65` | `0.00–2.17` | `शांत` (`f43`) | 6k golden Fibonacci sphere settling calm; faint crimson-violet pressure collar | Collar accelerates into curl jets |
| **M02** | Anger & Desire Contained | `65–158` | `2.17–5.27` | `क्रोध` (`f79`), `नियंत्रण` (`f139`) | Crimson curl flares compressed by two taut gold containment rings | Brief tension pause → log pull-back |
| **M03** | The First Revelation | `158–227` | `5.27–7.57` | `अंतिम` (`f192`), `लक्ष्य` (`f202`) | Dramatic pull-back (`z: 4.65 → 9.8`) exposes tiny core inside 4 huge unlit shells | Stillness → converging spirals |
| **M04** | Union with the Divine | `227–356` | `7.57–11.87` | `श्री अरविंदो` (`f229`), `पूर्ण एकता` (`f337`) | 12 golden logarithmic streams ignite 12-fold Polar SDF mandala | Mandala separates along Z-axis |
| **M05** | What Is Complete Union? | `356–419` | `11.87–13.97` | `अर्थ` (`f400`) | Oblique exploded architectural view reveals 4 distinct nested strata | Strata glide back concentric |
| **M06** | Partial Realization | `419–638` | `13.97–21.27` | `आध्यात्मिक` (`f449`), `मन` (`f568`), `हृदय` (`f581`) | Silhouette & `S0` lock gold → `L1` & `L2` phase-lock; `L3–L4` stay dim & drifting | Camera pushes inside glowing core |
| **M07** | Return to Everyday Life | `638–971` | `21.27–32.37` | `ध्यान` (`f668`), `बाहर` (`f751`), `इच्छाओं/भय/चिंताओं` (`f790–824`) | Calm inner sanctuary → urgent pull-out to chaotic crimson `L3` filaments + cracked dark `L4` | Stillness breaks on wavefront launch |
| **M08** | Integral Yoga Wave | `971–1175` | `32.37–39.17` | `विचारों` (`f1044`), `भावनाओं` (`f1059`), `इच्छाओं` (`f1074`), `शारीरिक चेतना` (`f1122–1134`) | Spherical Fresnel wave sweeps outward, locking & healing **every shell on its spoken word** | Fully lit lattice unfolds lotus |
| **M09** | Living Divinity & 3D Lotus | `1175–1564` | `39.17–52.13` | `सोचते` (`f1194`), `अनुभव` (`f1223`), `कर्म` (`f1295`), `दिव्यता` (`f1348`), `अछूता` (`f1532`) | 36 instanced curved 3D lotus petals bloom + 3 daily-life streams + outer edge zero-darkness sweep | Lotus edges soften into mist |
| **M10** | Union & Seamless Loop | `1564–1750` | `52.13–58.33` | `केवल` (`f1615`), `संपूर्ण` (`f1683`), `जीना` (`f1731`) | Boundaries dissolve into unified indigo-gold-ivory cosmos → smooth convergence back toward `f0` sphere | Organic loop → `M01` `f0` |

*(Complete per-movement equations, geometry, shaders, lighting, camera, perf, and fallback specs live in [shot-plan.json](shot-plan.json) and [mathematical-animation-plan.md](mathematical-animation-plan.md).)*

## 4. Audio, Caption & Hardware Summary

- **Audio (untouched):** `public/audio/AV-YT-Short-hi/voiceover.wav` — `48 kHz`, `2` ch dual-mono, `pcm_s16le`, **`58.320000 s`**, **`-21.8 LUFS`**, **`-4.3 dBFS`** true peak, `0` clips. Root-level continuous `<Html5Audio>` track outside any visual cuts.
- **Captions:** `29` restrained Devanagari cues (`52` phrases, `210` words, `0` gaps) in `Mukta`, `Noto Sans Devanagari`, and `Tiro Devanagari Hindi`. Contrast verified against `#060914`: Ivory `17.72:1`, Gold `11.63:1`, accessible crimson text `#FF8A8E` `8.78:1`.
- **Hardware:** AMD Ryzen 7 5800H (`8c/16t`), **`7.35 GB` usable RAM (`0.92 GB` free during audit!)**, Radeon RX 5500M (`3.98 GB` VRAM, Vulkan `1.4.315`), Radeon Graphics iGPU (D3D11), `D:` `170.7 GB` free.
- **Rendering Backend:** Explicit **`--gl=vulkan`** (discrete RX 5500M) primary; `--gl=angle` (iGPU) secondary fallback; `--gl=swangle` (CPU) emergency fallback. **Never omit `--gl`** (defaults silently to SwiftShader CPU) and **never use `--gl=angle-egl`** (lost WebGL context in probe).
- **Expected Performance Limits:** RAM headroom is the #1 constraint — start with **`--concurrency=1`** during Stage 3 smoke tests; keep `1` `<ThreeCanvas>`, `0` React DOM particles, analytic shader glow as default (test optional half-res `UnrealBloomPass` only after stability check).

## 5. Stage 3 Implementation Roadmap *(Requires Approval Before Starting)*

1. **Resolve open audio decisions** (confirm whether to trim the `~51.72–52.10 s` `"डॉट"` syllable into a new working copy, isolate WAV copy into `public/audio/AV-YT-Short-hi/aim-of-yoga-hi/`, apply optional `+6.5 to +7.0 dB` / `-1 dBTP` loudness mastering, and confirm voice-only vs subtle drone).
2. *(Optional)* Run `scripts/precompute-aim-of-yoga-attractor.py` via `.venv-video-tools` (`numpy` + `numba`) to write `attractor-trails.bin` (`~135 KB`).
3. Build isolated `src/videos/AV-YT-Short-hi/AimOfYogaHi/` modules (math, OKLab utilities, 4 shader files, 3 geometry modules, single persistent `<ThreeCanvas>`, `AimOfYogaCaptions`, `AimOfYogaEpisode`) and add `'aim-of-yoga-hi'` branch to `src/Root.tsx` & `BookShort.tsx` **without touching** `anger-hi`, `sakshi`, `shiva-spiral`, or `vbt63-short`.
4. Run `npx tsc --noEmit` (isolating any pre-existing unrelated `PC-YT-Long-en` error) + non-sequential `npx remotion still` smoke test (`1700 → 100 → 960 → 1500 → 0`) on `--gl=vulkan` and `--gl=angle`.
5. Stop at **Remotion Studio preview** (`npm run dev -- --force-new --port=3005`), audit phone-scale contact sheet, muted first 3 seconds, Devanagari shaping, `श्री अरविंदो` spelling, and banding — **do not run final MP4 render until explicit user approval**.

## 6. Stage 1–2 Open Blockers & Risks Ledger

| # | Severity | Item | Required Decision / Action |
| :-: | :--- | :--- | :--- |
| 1 | **High** | Spoken `"डॉट"`/`"dot"` artifact at `~51.72–52.10 s` (`W187 रहे।`) | User audition & decide: leave untouched vs authorize surgical cut on working copy. |
| 2 | **High** | `anger-hi` WAV path collision (`voiceover.wav` replaced; no `39.76 s` backup in repo) | Confirm copying WAV into `aim-of-yoga-hi/` and changing `BookShort` default prop. |
| 3 | **Medium** | System RAM pressure (`0.92 GB` free / `7.35 GB` usable) | Close heavy apps; render with `--concurrency=1` first. |
| 4 | **Medium** | Raw voiceover loudness (`-21.8 LUFS` vs `-15 to -14 LUFS` target) | Approve non-destructive gain + limiter on working bus/copy (Stage 3). |
| 5 | **Medium** | Low-confidence alignment words (`W083 कि` `0.000`, `W181 इस` `0.002`, `W029 लक्ष्य` `0.207`, `W033 श्री` `0.208`) | Verify caption sync visually in Studio preview. |
| 6 | **Low** | Vulkan long-render memory stability check | Smoke-test consecutive frames in Stage 3; fall back to `--gl=angle` / `--gl=swangle` if needed. |
| 7 | **Low** | Primary source exact-text check (*Elements of Yoga*, Ch. 1) | Confirm before adding any verbatim quote credit card. |

## 7. Complete Stage 1–2 Deliverable Index (`public/data/AV-YT-Short-hi/aim-of-yoga-hi/`)

1. `production-context.md`
2. `audio-analysis.md`
3. `word-timestamps.json`
4. `sentence-timestamps.json`
5. `phrase-timestamps.json`
6. `technical-capabilities.md`
7. `animation-architecture.md`
8. `production-blueprint.md` *(this file)*
9. `mathematical-animation-plan.md`
10. `visual-style-guide.md`
11. `shot-plan.json`
12. `caption-plan.json`
13. `retention-plan.md`
