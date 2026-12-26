# Stage 3 Prototype Review — `AV-YT-Short-hi` (`aim-of-yoga-hi`)

**Topic:** योग का अंतिम लक्ष्य क्या है?  
**Composition:** `BookShort` (`episode: "aim-of-yoga-hi"`, `prototypeOnly: true`)  
**Resolution / FPS:** **`1080 × 1920`** · **`30 fps`**  
**Prototype Boundary:** **`0.000 → 11.867 s` (`356` frames, `f0–f355`)** — completes **`S01` + `S02`** (*Surface Calm → Anger → Competing Desires → Containment → First Revelation Pull-Back → Sri Aurobindo & 12-Fold Polar SDF Union Mandala*), ending cleanly before `S03` (`11.864 s`).  
**Source Media Integrity:** Original `public/data/AV-YT-Short-hi/script.txt` and `public/audio/AV-YT-Short-hi/voiceover.wav` (`58.320000 s`) preserved untouched; zero stock footage, zero AI images, zero BGM/SFX added.

---

## 1. Studio Preview & Diagnostic Artifacts

| Item | Value / Path |
| :--- | :--- |
| **Remotion Studio URL** | **`http://localhost:3000`** (select **`BookShort`** at **`http://localhost:3000/BookShort`**; started via `npm run dev`, built in `962 ms`) |
| **How to Select Episode** | Click **`BookShort`** in the left composition rail (note: ignore the unrelated first-item `AV-YT-Short-en` `"Missing English Short script"` error). `aim-of-yoga-hi` is now the default prop (`prototypeOnly: true`, `quality: "preview"`). To inspect `FINAL` density in Studio, override `quality` to `"final"` in the Props panel. |
| **Diagnostic Preview MP4** | `out/aim-of-yoga-hi-prototype-11s.mp4` (`356` frames, H.264 `1080×1920 @ 30 fps`, AAC `48 kHz` stereo, `11.883 s`, `51.2 MB`, `I: -21.7 LUFS`, `LRA: 3.0 LU`, `TP: -6.5 dBFS`, rendered with `--gl=vulkan --crf=18 --concurrency=1`) |
| **Representative Contact Sheet** | `public/data/AV-YT-Short-hi/aim-of-yoga-hi/prototype-contact-sheet.png` (`1510 × 2060`, 12 frames extracted **directly from the encoded MP4**: `f0, f15, f30, f60, f79, f90, f128, f150, f210, f245, f305, f355`) |

## 2. Mathematical Techniques & Architecture Implemented

All code lives isolated inside `src/videos/AV-YT-Short-hi/AimOfYogaHi/` (preserving `anger-hi`, `sakshi`, `shiva-spiral`, `vbt63-short`, and legacy `scenes/` intact):

| File | Mathematical / Shader Responsibility |
| :--- | :--- |
| `types.ts` | Strict `FilmState`, `CameraState`, `QualityProfile`, and `AimOfYogaProps` contracts. |
| `math.ts` | Deterministic `mulberry32` PRNG, `C²` acceleration-coast-brake `easeC2()`, `smoothPulse()`, golden-angle Fibonacci sphere distribution, and **Catmull-Rom + logarithmic radius spherical camera spline** (constant apparent pull-back velocity!). |
| `timeline.ts` | Pure `computeFilmState(frame, fps)` synced directly to verified Stage 1 word timestamps (`शांत f43`, `क्रोध f79`, `समाप्त f87`, `इच्छाओं f127`, `नियंत्रण f139`, `अंतिम लक्ष्य f192–208`, `श्री अरविंदो f229–244`, `पूर्ण एकता f337–355`). |
| `shaders/commonGlsl.ts` | **Björn Ottosson OKLab ↔ linear sRGB color mixing**, soft highlight rolloff shoulder (`c / (1 + 0.42c)`), triangular hash dithering, and **analytical closed-form divergence-free curl-noise potential field** ($\nabla \cdot \mathbf{v} = 0$, 2-octave `PREVIEW` / 3-octave `FINAL`). |
| `shaders/backdropShader.ts` | Pure linear velvet midnight-indigo `#060914` sky with subtle sapphire/royal-violet nebula drift, tight core scatter, dark caption pocket, and linear anti-banding dither. |
| `shaders/particleShader.ts` | **1-draw-call GPU particle system** (`10k PREVIEW` / `24k FINAL`) across 5 seeded layers (Fibonacci core, Hopf `(3,5)` weave dust, equatorial collar reacting to `क्रोध` radial wave & 3 competing `इच्छाएँ` attractors, hidden `L1–L4` outer cosmos shells, distant parallax dust) with **dual-falloff optical airy-disk bokeh cores**, power-law sizing, and exponential atmospheric fog. |
| `shaders/ribbonShader.ts` | **1-draw-call analytical time-lagged light trails** (`130 PREVIEW` / `240 FINAL` billboarded ribbons evaluated at `t - u * trailLag` — zero framebuffer feedback!). |
| `shaders/shellShader.ts` | Translucent Fresnel + **3D cellular Voronoi fracture shell** (`L4`), spun-glass traveling-pulse Hopf filament shader, graduated astronomical drafting rings (`नियंत्रण`), swirling crimson-violet desire vortex reticles (`इच्छाओं`), and restrained core glow aura. |
| `shaders/mandalaShader.ts` | Infinite-resolution **12-fold Polar SDF mathematical mandala** (`fwidth` AA, 6-fold interlocking twin-triangle star, 12-fold Fourier lotus rose, 24-petal outer lace, cardinal ticks, Bindu glow). |
| `geometry/builders.ts` | Memoized pure geometry builders (`.dispose()`d on unmount): particle buffers, batched ribbons, `(3,5)` Hopf `TubeGeometry`, `L1` icosahedral geodesic + 3D Lissajous `(3:4:5)`, `L2` parametric toroidal rose with incomplete arcs, `L3` tilted hypotrochoid twin rings, `L4` dodecahedral cage + Voronoi sphere, core seed icosahedron, meridians, and containment torus. |
| `AimOfYogaScene3D.tsx` | **Single persistent `<ThreeCanvas>`** (`useLayoutEffect`, **zero `useFrame()`**), `useCurrentScale()` preview DPR scaling, full GPU cleanup. |
| `AimOfYogaCaptions.tsx` | Episode-scoped Devanagari rail (`Mukta` / `Noto Sans Devanagari` / `Tiro Devanagari Hindi`), whole-word cubic tinting (`#FFF1CE` `17.72:1`, `#F5BD55` `11.63:1`, accessible crimson `#FF8A8E` `8.78:1`), wide feathered `#060914` scrim, zero bounce. |
| `AimOfYogaEpisode.tsx` | Continuous root-level `<Html5Audio>` (untouched WAV, unity gain) + `AimOfYogaScene3D` + subtle edge vignette + `AimOfYogaCaptions`. |

## 3. Quality Profiles & Measured Performance (RX 5500M `--gl=vulkan`)

| Setting | `PREVIEW` Profile | `FINAL` Profile |
| :--- | ---: | ---: |
| GPU Particles (`THREE.Points`, 1 draw call) | **`10,000`** | **`24,000`** |
| Time-Lagged Ribbons (1 draw call) | **`130` × `20` segs** | **`240` × `32` segs** |
| Analytic Curl Octaves | `2` | `3` |
| Hopf Tube Segments | `260` | `360` |
| Lissajous / Torus Rose / Hypotrochoid Segs | `220 / 120×24 / 240` | `320 / 180×32 / 360` |
| Measured `renderStill` latency (RX 5500M Vulkan) | **`1,233 ms`** (`f0210`) | **`1,199–1,634 ms`** (`12` frames avg `1,306 ms`) |
| Full `356`-frame MP4 render + H.264/AAC encode (`--concurrency=1`) | — | **`56.68 s`** (`~6.28 fps` end-to-end; extrapolated `1,750f` ≈ **`4.6 min`**) |
| Seek-Safety (`f0` SHA-256 === post-`f355` re-seek `f0`) | **PASS (`f1a49466dccf`)** | **PASS (`9851bda026d4`)** |

## 4. Visual Self-Critique & Refinement Pass Performed (`v1 → v2 → v2.1`)

Direct inspection of `v1` diagnostic stills caught **five real visual defects**, all fixed before rendering the diagnostic MP4:

1. **Double-gamma brown sky wash (`v1`) → Velvety deep midnight indigo (`v2`):** `backdropShader.ts` manually called `linearToSrgb()` on top of Three.js's automatic ACES/sRGB output encoding, lifting `#060914` into muddy brown. Removing the manual gamma call and tightening core golden scatter restored deep sapphire-indigo shadow richness immediately.
2. **Flat pink attractor disc on `f0128` (`v1`) → Swirling crimson-violet vortex wells (`v2`):** Replaced solid `SphereGeometry` + un-oriented plane with camera-billboarded logarithmic spiral gravity-well shaders.
3. **Flat pasta-like Hopf loops & laser-bar containment rings (`v1`) → Spun-glass traveling pulse filaments + drafting rings (`v2`):** Added custom `createFilamentTubeMaterial()` (traveling energy waves + cylindrical Fresnel), inner crystalline icosahedron seed, and segmented `createDraftingRingMaterial()` with higher tube tessellation (`260`/`360`).
4. **Blown-out white mandala center (`v1`) → Balanced ivory-gold Bindu (`v2`):** Reduced `coreGlow` and mandala Bindu additive stack so the inner twin-triangle star stays crisp inside luminous warmth with zero chalk-white hole.
5. **Mandala edge tightness & mobile shell visibility (`v2` → `v2.1`):** Pulled `f312–f356` camera radius from `9.25` to `10.65` (`targetY: -1.18`) and boosted `L1–L4` wireframe opacity during `f0210` so the hidden nested shells read cleanly on dimmed mobile screens.

## 5. Honest Validation Status & Known Limitations

- **ESLint (`src/videos/AV-YT-Short-hi/AimOfYogaHi`):** **PASS** (`0` errors, `0` warnings).
- **TypeScript (`npx tsc --noEmit`):** **0 errors** in `AimOfYogaHi/`, `BookShort.tsx`, and `Root.tsx` (exit code `2` due solely to 6 pre-existing unrelated `PC-YT-Long-en/script.json` missing errors).
- **Continuous playback inspection:** Diagnostic MP4 (`out/aim-of-yoga-hi-prototype-11s.mp4`) was generated cleanly and probed via `ffprobe`/`ebur128`, and **12 MP4-extracted frames** were inspected visually; continuous real-time playback inside the chat viewer returned `unavailable` (verify live motion & audio sync in Remotion Studio at `http://localhost:3000/BookShort`).
- **Two minor polish notes for Stage 4 (after approval):**
  1. **`f0355` outer mandala edge:** outer gold ring still *barely touches* the left/right edges at `radius = 10.65` (`f0355.png`); nudge `mandalaGeo` (`6.4 → 5.7`) or `radius` (`10.65 → 11.4`) for generous 360° margin as Stage 4 transitions into `M05`!
  2. **Diagnostic MP4 bitrate:** `51.2 MB` for `11.87 s` (`~34.5 Mbps` at `--crf=18`) due to crisp sparkling particle entropy + dithering on dark indigo. Use `--crf=20` or `--crf=21` for final release comparison to balance size vs sharpness.
  3. **Existing Stage 1–2 audio items remain unresolved (awaiting user decision):** raw loudness `-21.8 LUFS` (proto MP4 `-21.7 LUFS`), extraneous spoken syllable (`"डॉट"`/`"dot"`) at `~51.72–52.10 s` (outside the `11.87 s` prototype window), and missing backup of `anger-hi`'s prior `39.76 s` WAV.
