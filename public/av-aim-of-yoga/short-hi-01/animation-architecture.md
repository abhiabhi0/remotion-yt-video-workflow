# Procedural Animation Architecture — `AV-YT-Short-hi` (`aim-of-yoga-hi`)

**Goal:** One continuously evolving, 100% code-driven 3D generative spiritual film (`1080×1920`, `30 fps`, **`1,750` frames** / `58.32 s`) inside `BookShort` (`episode: 'aim-of-yoga-hi'`), visually manifesting:

> **Turbulence → Inner Peace → Partial Realization → Incomplete Transformation → Complete Integration → Union with the Divine**

All visuals are **artistic symbolic metaphors** — never scientific diagrams or literal anatomical energy systems. Zero stock footage, zero AI images, zero external generation APIs, zero unnecessary npm installs.

---

## 1. Core Architectural Laws (Determinism & Performance)

1. **Pure Function of Frame Time:** Every position, rotation, shader uniform, camera matrix, color blend, and caption state is a **pure mathematical function** of `t = useCurrentFrame() / fps` (`0 <= t <= 58.333`).
   - **Forbidden:** `useFrame()`, `requestAnimationFrame()`, `Date.now()`, `performance.now()`, `Math.random()`, `THREE.Clock`, and uncached stateful physics accumulators (`pos += vel * dt` played forward).
   - **Required:** Seeded PRNG (`mulberry32` / integer hash), exact closed-form evaluation at `t`, and `useLayoutEffect` updates synchronized with Remotion's frame render.
2. **One Persistent `<ThreeCanvas>` World:** Mount **one** WebGL context for the entire 1,750-frame Short. Scenes are **continuous state transitions** (never hard `<section>` opacity fades or separate WebGL contexts). Only 2–3 lightweight DOM/CSS layers exist outside it: `<Html5Audio>` narration, optional subtle feathered scrim, and the Devanagari caption rail (`AngerHiCaptions` pattern).
3. **One Draw Call per Particle Layer:** Never mount thousands of React/SVG/DOM elements. All particles use `THREE.Points` or `THREE.InstancedMesh` with static seeded attributes (`aSeed`, `aHomeA`, `aHomeB`, `aLayer`, `aPhase`) and GPU vertex-shader morphing.
4. **Arbitrary Seek-Safety Verified:** Jumping straight to `frame = 1500 → 120 → 971 → 1749` produces pixel-identical frames to sequential playback.
5. **Pre-allocated GPU Memory (Zero Per-Frame Garbage):** Create all `BufferGeometry`, `ShaderMaterial`, `Float32Array`, and `THREE.Vector3` scratch objects once via `useMemo` and `.dispose()` on unmount — critical given `7.35 GB` usable RAM (`0.92 GB` free at audit time!).

---

## 2. Evaluation of All 14 Procedural Animation Approaches

| # | Requested Effect | Recommended Technique | Compute / Memory | Seek-Safe? | Fallback (iGPU / SwiftShader) |
| :-: | :--- | :--- | :--- | :---: | :--- |
| 1 | **Thousands of luminous particles** | Single `THREE.Points` with `ShaderMaterial` + custom `BufferAttribute`s (`aSeed`, `aRadius`, `aLayer`, `aTargetLotus`, `aTargetSphere`); soft gaussian disk computed in fragment shader (`gl_PointCoord`). | **1 draw call**; `15,000` pts ≈ `1.2 MB` GPU buffer | **Yes** (analytic) | Drop count `15k → 9k → 5k` via quality tier prop. |
| 2 | **Noise-driven particle movement** | Analytic 3D Simplex / trigonometric multi-octave FBM noise evaluated directly in GLSL vertex shader at `(seedPos, t * speed)`. | O(1) memory, zero CPU per frame | **Yes** | Use 2-octave FBM or sum-of-sines noise on Tier C. |
| 3 | **Curl-noise vector fields** | **Primary:** Closed-form divergence-free analytic curl potential in GLSL (analytical partial derivatives of 3 orthogonal sine/simplex potentials $\nabla \times \Psi(p, t)$ — zero finite-difference overhead!). **Optional upgrade:** Precompute true integrated curl trajectories via Python (`numpy`/`numba`) into a compact `.bin` LUT if curved multi-second filaments demand real path integration. | Analytic: `0` bytes; LUT: e.g., `256` particles × `32` steps × `12 B` = `96 KB` | **Yes** (closed-form or indexed LUT) | Analytic trig-curl field (blazing fast everywhere). |
| 4 | **Procedural light trails** | **Instanced curved ribbons** (`BufferGeometry` strip along analytic curve parameterized by `u` in `[0, 1]`, displaced at `t - u * trailLag` directly in the vertex shader!). Creates genuine silky tapered light trails with **zero framebuffer persistence or previous-frame feedback**! | 1 draw call; `180` ribbons × `24` segments ≈ `0.7 MB` | **Yes** (`t - u * lag` is pure!) | Reduce ribbon count (`180 → 100 → 50`) and segments (`24 → 14`). |
| 5 | **Mathematical mandalas** | Hybrid **GLSL Polar SDF Shader** on a transparent plane (crisp infinite-resolution symmetry: $r$, $\theta$, $\cos(n\theta)$, concentric lotus-petal roses, golden-ratio lattice rings, smooth `fwidth` anti-aliasing) + subtle extruded/line 3D rings for parallax depth. | 1 quad draw call, ultra sharp at `1080×1920` | **Yes** | Same shader (already trivial GPU cost; disable extra octaves on Tier C). |
| 6 | **Parametric 3D lotus flowers** | Custom parametric `BufferGeometry` petal mesh (curved midrib spline + bilateral width profile + cup/curl deformation controlled by vertex uniform `uBloom` in `[0, 1]`), duplicated via **`THREE.InstancedMesh`** across `3–4` Fibonacci/staggered tiers (`8 + 12 + 16 = 36` petals). Shaded with translucent ivory-gold Fresnel rim + subtle subsurface-like glow. *(Upgrades `Vbt63Short/BrassLotus.tsx`'s flat extruded SVG petals.)* | 1 instanced draw call (`~12k` tris total) | **Yes** | Reduce tiers to `24` petals and mesh grid from `12×18` to `8×12`. |
| 7 | **Nested geometric structures** | Concentric wireframe/edge-lit polyhedra (`IcosahedronGeometry`, `DodecahedronGeometry`, `TorusKnotGeometry`, `OctahedronGeometry` via `EdgesGeometry` or instanced slim tubes/shader fresnel shells) representing layered existence: **thought (mind) / feeling (heart) / desire (vital) / physical lattice**. Each shell independently scaled, rotated, and lit by `uShellLit[4]`. | 4–6 lightweight draw calls (`< 5k` tris) | **Yes** | Use crisp `LineSegments` (`EdgesGeometry`) instead of tube meshes. |
| 8 | **Concentric animated energy fields** | Expanding spherical/toroidal **Fresnel + harmonic ripple `ShaderMaterial`** shells (`AdditiveBlending`, `depthWrite: false`, OKLab color blend from indigo/violet to luminous gold) — clearly artistic & symbolic, non-strobing slow phase (`<= 0.4 Hz`). | 2–3 draw calls | **Yes** | Identical (very cheap). |
| 9 | **Particle formation & dissolution** | **Morph-target attribute interpolation in vertex shader:** each particle stores pre-seeded deterministic destinations (`aPosChaos`, `aPosShells`, `aPosLotus`, `aPosSilhouette`, `aPosCosmos`). Staggered cubic/expo easing `smoothstep` based on particle `aSeed` + radial distance produces liquid swirling reformation between every stage (using curl displacement weighted by `4 * m * (1 - m)` so particles swirl organically mid-morph!). | Single buffer upload at mount (`~1.5 MB`) | **Yes** | Same approach with lower particle count. |
| 10 | **Programmatically constructed meditating silhouettes** | **Procedural spline contour + particle shell (zero AI/stock image):** Author clean symmetric Bezier/Catmull-Rom silhouette paths (padmasana seated figure, calm upright spine, relaxed shoulders, folded hands) in TypeScript, sample them via `THREE.Path.getPoints()` + `SVGLoader` into: (a) a subtle **translucent Fresnel rim shell / lathe-hybrid volume**, AND (b) **2,000–3,000 glowing contour-hugging points** (`aPosSilhouette`) so the figure naturally emerges from and dissolves back into the cosmos! | `< 50 KB` geometry + shared particle buffer | **Yes** | Contour ribbon + inner core glow (no heavy boolean CSG). |
| 11 | **Shader-based wave propagation** | Single global `uWaveOrigin`, `uWaveRadius`, and `uWaveWidth` uniform shared across all nested shells, particles, mandala plane, and lotus petals. As the "complete integration" wave expands outward in `S08–S10`, **every element lights up and stabilizes in mathematical lockstep** (from inner core → thoughts → feelings → desires → physical lattice). | Uniforms only (`0` extra memory) | **Yes** | Identical. |
| 12 | **Cinematic bloom & glow** | **Default (Tier 1):** Analytic dual-layer additive glow (sharp core + wide exponential halo falloff directly in fragment shaders + soft radial sprite `CanvasTexture` + OKLab tone lift + subtle ACESFilmic-inspired rolloff + hash dithering). **Optional (Tier 2):** Bundled `EffectComposer` + `RenderPass` + **half-resolution (`540×960`) `HalfFloatType` `UnrealBloomPass`** + `OutputPass`, driven synchronously inside `useLayoutEffect`. | Tier 1: `0` extra RTs; Tier 2: `~8–16 MB` VRAM | **Yes** (must verify Tier 2 seek-order!) | Always default-safe on Tier 1 when on `--gl=angle` or `--gl=swangle`. |
| 13 | **Continuous 3D camera movement** | Keyframed **`CatmullRomCurve3` position & lookAt target** splines + **log-space FOV/radius easing** (`zoom` pattern from `ShivaSpiral/ink.ts`!) evaluated strictly from `t`. One dominant camera intent per philosophical beat (no jittery stacked pan+push+roll); subtle breathing drift `<= 0.08 rad` during contemplative holds. Safe vertical offset keeps hero in upper-middle (`y ≈ 38%–45%` of `1920 px`) clear of Devanagari captions (`y ≈ 1160–1500 px`). | Pure CPU math (< `0.05 ms`/frame) | **Yes** | Identical. |
| 14 | **Seamless scene transformations** | **Single timeline state vector `FilmState(t)`** outputting continuous normalized weights (`wTurbulence`, `wInnerPeace`, `wPartialLit`, `wRelapse`, `wWaveProgress`, `wLotusBloom`, `wDissolveToUnion`, `uShellLit[4]`, `uBgPaletteMix`). Zero hard slide cuts or opacity fades between `<section>`s! Every beat inherits the exact particles and geometry of the previous beat. | Pure TS function (`< 0.1 ms`/frame) | **Yes** | Identical. |

> **Why Python precomputation is OPTIONAL rather than mandatory:**
> With `THREE.Points` + closed-form analytic curl fields + `t - u * trailLag` ribbons, **every single visual runs in real time on the RX 5500M and deterministically on arbitrary frame seeks with zero multi-megabyte data files**. Reserve `.venv-video-tools` (`numpy` + `numba`) offline precomputation strictly for one hero effect if desired in Stage 2 — e.g., a compact `Float32Array` `.bin` file of true RK4-integrated curl-field filament streamlines or optimal blue-noise sphere packing (Poisson disk / Fibonacci lattice), kept `< 2 MB` and fetched/imported cleanly outside `git` (under `public/data/AV-YT-Short-hi/aim-of-yoga-hi/`).

---

## 3. Continuous Timeline & State-Vector Blueprint (`1,750` frames @ `30 fps`)

All beats map directly onto verified `sentence-timestamps.json` boundaries (zero gaps, zero dead holds):

| Beat | Sentences | Time (s) | Frames | Narrative / Philosophical State | Dominant Camera Move | Visual State Transition (`FilmState`) |
| :--- | :--- | ---: | ---: | :--- | :--- | :--- |
| **B1 · The Surface Calm** | S01 | `0.04–7.50` | `0–225` | *If mind calms, anger ends, desires controlled — is that the final goal?* | Slow push-in from wide eddy toward silhouette (`z: 8.5 → 5.6`) | Outer crimson `#B83D42` & violet `#7254D8` curl-field turbulence; brief rigid gold ring tries to contain particles (`शांत`, `नियंत्रण`), subtle tremor underneath hints control ≠ union. Frame 0 already alive & readable muted. |
| **B2 · Core Promise** | S02–S03 | `7.62–13.93` | `226–418` | *Sri Aurobindo: complete union with the Divine. What does it mean?* | Gentle vertical arc rise & orbit (`18°`) into polar alignment | On `श्री अरविंदो` (`7.62 s`), particles sweep cleanly along gold streamlines to condense a single luminous core mandala (`पूर्ण एकता`). At `S03` (`11.86 s`), camera drifts closer as the mandala breathes open into 4 nested translucent shells. |
| **B3 · Partial Realization** | S04–S05 | `14.01–21.21` | `419–636` | *Some experience union spiritually; some in mind & heart too.* | Slow orbital elevation around upper shells | Crown/upper field lights in warm ivory-gold (`S04`); then mind & heart inner nested geometric shells ignite smoothly (`S05`). Outer desire/vital and physical lattice shells remain **dim indigo wireframe** — immediate visual proof of "partial". |
| **B4 · Relapse / Incomplete** | S06–S07 | `21.31–32.35` | `637–971` | *In meditation you feel Divine presence; step outside, desires, fear & worries return.* | Pull-back revealing full shell stack (`z: 5.0 → 8.8`) | During `ध्यान में` (`22.27 s`), inner core glows serene ivory-gold; on `बाहर आते ही` (`25.03 s`), outer crimson/violet curl ribbons surge inward, pulling loose particles away from the unlit outer shells (`इच्छाओं, भय और चिंताओं`). On `S07`, silhouette sits glowing inside while dark cracked outer lattice stays disconnected. |
| **B5 · Complete Integration** | S08–S10 | `32.37–52.10` | `972–1563` | *Integral Yoga: union established in thoughts, feelings, desires & physical consciousness — daily life — nothing left untouched.* | Hero continuous reveal: pull up into elevated 3/4 view as lotus blooms | At `श्री अरविंदो` (`32.37 s`), a golden harmonic **propagation wave** launches from the core, sequentially illuminating **every shell in sync with spoken words**: विचारों → भावनाओं → इच्छाओं → **शारीरिक चेतना** (`37.41 s`, outermost geometric lattice turns luminous gold!). `S09` (`39.23 s`): swirling light trails orbit through all 4 shells in daily-life harmony, unfolding the **parametric 3D lotus** (36 instanced petals). `S10` (`46.80 s`): micro-sweep inspects the outer edge — *zero* dark crimson pockets remain (`अछूता न रहे`). |
| **B6 · Living Union (Payoff)** | S11 | `52.18–58.32` | `1564–1749` | *Not merely experiencing the Divine in meditation, but living that Divinity in our whole being.* | Serene slow dolly-out (`z: 6.2 → 9.4`), returning to centered opening symmetry | Inner meditation sphere dissolves its boundary wall; lotus, silhouette, nested geometry, and all `15k` luminous particles breathe as **one unified cosmos** in OKLab indigo → violet → gold → warm ivory. Opening turbulence motif returns **completely transformed into calm golden currents**. Gentle breathing hold to frame `1749`. |

*(Note: verify the `51.72–52.10 s` `"डॉट"` audio artifact before finalizing B5→B6 cut frame `1563/1564`!)*

---

## 4. Proposed Stage 2 Module Layout (Isolated — Do NOT Create in Stage 1)

```text
src/videos/AV-YT-Short-hi/AimOfYogaHi/
  index.ts                  # Public exports + constants (1080x1920, 30 fps, 1750 frames)
  types.ts                  # Strict plan, caption & FilmState types
  timeline.ts               # FilmState(t) pure function driven by sentence/phrase JSONs
  math.ts                   # Seeded PRNG, OKLab/OKLCH mixer, C² easing, Catmull-Rom camera helper
  shaders/
    particleField.ts        # Curl-noise + morph-target + wave-lit GLSL particle shader
    lightTrails.ts          # Analytic time-lagged ribbon trail shader
    mandalaField.ts         # Polar SDF mathematical mandala + OKLab + dither shader
    energyShells.ts         # Fresnel + wave-propagation shell shader + cosmos backdrop
  geometry/
    lotusGeometry.ts        # Parametric curved 3D lotus petal BufferGeometry
    silhouetteContour.ts    # Programmatic meditating silhouette splines & contour sampler
    sacredGeometry.ts       # Nested polyhedra & golden-ratio ring builders
  AimOfYogaScene3D.tsx      # Single persistent <ThreeCanvas> mounting all layers
  AimOfYogaCaptions.tsx     # Adapted indigo/gold Devanagari caption rail (AngerHi pattern)
  AimOfYogaEpisode.tsx      # Root episode: <Html5Audio> + Scene3D + scrim + Captions
```

### Typography & 9:16 Safe-Area Contract
- **Fonts:** Reuse bundled `@remotion/google-fonts`: `Mukta` (`600/700`, body captions), `Noto Sans Devanagari` (`600`, names/anchors), `Tiro Devanagari Hindi` (`400`, poetic emphasis: `पूर्ण एकता`, `अछूता न रहे`, `उस दिव्यता को जीना`).
- **Safe Area (`1080×1920`):** Right edge clears `150 px` Shorts action rail (`left: 80, width: 850`); hero visual focal center at **`y ≈ 720–800 px` (`~40%` H)**; captions cleanly anchored in **`y ≈ 1180–1460 px`** over a wide feathered `#060914` radial/linear gradient scrim (no boxy plate, no HUD chrome/counters/corner brackets per `motionmaxxing` G5).
- **Caption Highlights:** Parameterized `aim-of-yoga-hi` keywords only (zero Shiva/VBT/anger leakage): `अंतिम लक्ष्य`, `श्री अरविंदो`, `पूर्ण एकता`, `आध्यात्मिक`, `मन और हृदय`, `इच्छाओं`, `भय`, `चिंताओं`, `संपूर्ण अस्तित्व`, `पूर्ण योग`, `शारीरिक चेतना`, `दैनिक जीवन`, `दिव्यता`, `अछूता न रहे`, `जीना`.
- **Single Highlight per Phrase:** At most 1 gold `#F5BD55` (or crimson `#B83D42` on `इच्छाओं`/`भय`/`चिंताओं`) tint animation per phrase cue, keeping Devanagari conjuncts/matras intact across contiguous space-delimited runs.

## 5. Preview vs. Final Render Separation

- **Remotion Studio Preview:**
  - Read `useCurrentScale()` to render `<ThreeCanvas>` cleanly at preview scale (`Math.min(1, scale)`), optionally toggle `qualityTier="preview"` (`8k` particles, Tier 1 analytic glow, no `EffectComposer`).
  - Keep **one continuous `<Html5Audio>`** mounted at episode root so scrubbing never cuts narration.
- **Stage 2 Smoke Verification (Before Full Render Approval):**
  1. `npx tsc --noEmit` (confirm zero errors in `AimOfYogaHi/` — note unrelated pre-existing `PC-YT-Long-en` error separately).
  2. Test non-sequential frame seeks (`1700 → 100 → 960 → 1500 → 0`) via `npx remotion still` with **`--gl=vulkan`** (RX 5500M), comparing against **`--gl=angle`** (iGPU) and checking VRAM/RAM stability.
  3. Inspect contact sheet at phone width (muted readability of first frame, partial-vs-complete shell clarity, Devanagari shaping on `श्री अरविंदो` & `संपूर्ण`, safe margins, zero banding in `#060914` gradients).
- **Final Render (Requires Explicit User Approval After Preview):**
  - `npx remotion render BookShort out/aim-of-yoga-hi-1080p.mp4 --props='{"episode":"aim-of-yoga-hi"}' --gl=vulkan --crf=18 --scale=1 --concurrency=1` (test `--concurrency=2` only if RAM headroom allows; fall back to `--gl=angle` or `--gl=swangle` if Vulkan driver exhibits instability).

## 6. Stage 1 Blockers Summary

1. **`anger-hi` audio path collision** (`public/audio/AV-YT-Short-hi/voiceover.wav` replaced; no `39.76 s` backup in repo).
2. **Spoken `"डॉट"`/`"dot"` artifact at `~51.72–52.10 s`** inside the approved voiceover (left untouched; needs user decision).
3. **System RAM pressure** (`0.92 GB` free of `7.35 GB` usable at audit time) — close heavy background apps before Stage 2 render/preview.
4. **Remotion default `--gl` fallback to CPU SwiftShader** — must pass `--gl=vulkan` (or `--gl=angle`) explicitly and smoke-test stability across 1,750 frames.
5. **Low-confidence alignment words** (`W083 कि` `0.000`, `W181 इस` `0.002`, `W029 लक्ष्य` `0.207`, `W033 श्री` `0.208`, `W174 अर्थात,` spanning pause, `W187 रहे।` spanning artifact) — verify visually during Stage 2 preview.
6. **Raw voiceover loudness (`-21.8 LUFS`)** — plan non-destructive mastering (+6.5 to +7.0 dB / `-1 dBTP`) in Stage 2 if approved.
