# Technical Capabilities Audit — `AV-YT-Short-hi` (`aim-of-yoga-hi`)

All hardware specs, versions, installed addons, and WebGL2 capabilities below were **measured directly on this machine** during Stage 1. No packages were installed or modified.

---

## 1. Local Hardware Capabilities

| Component | Measured Specification | Impact on Procedural Animation |
| :--- | :--- | :--- |
| **OS** | Microsoft Windows 11 Home Single Language (`10.0.26300`) | Standard Windows PowerShell 5.1 shell; Chromium ANGLE/Vulkan supported. |
| **CPU** | **AMD Ryzen 7 5800H** (`8` cores / `16` threads, `3.2 GHz` base) | Fast JS/Python math, offline alignment, and SwiftShader fallback if needed. |
| **RAM** | **`7.35 GB` usable** (**`0.92 GB` free** at audit time!) | **PRIMARY BOTTLENECK.** Keep `--concurrency=1` (max `2` after testing), close heavy background apps before Stage 2 render, avoid large JSON particle dumps or duplicate render targets. |
| **Discrete GPU** | **Radeon RX 5500M** (`0x7340`, **`3.98 GB` VRAM**, Driver `32.0.21045.5002`) | Strong WebGL2 / Vulkan 1.4.315 shader performance; plenty of headroom for 10k–30k shader-driven particles & half-res bloom. **No CUDA (`nvidia-smi` absent).** |
| **Integrated GPU** | **AMD Radeon(TM) Graphics** (`0x1638`, `0.5 GB` reported dedicated / shared RAM, `1920×1080 @ 144 Hz`, Driver `31.0.21921.1000`) | Used automatically by Remotion `--gl=angle` (D3D11). Adequate for moderate shader loads, shares scarce system RAM. |
| **Disk Space** | `C:` `27.3 GB` free / `167.3 GB` used; **`D:` `170.7 GB` free** / `110.1 GB` used | Repo & `out/` live on `D:` — ample space for frames, caches, and optional binary precomputes. |
| **Browsers** | Chrome (`Program Files`), Edge (`Program Files (x86)`), Playwright `chromium-1248`, Remotion **`chrome-headless-shell 158.0.8127.2-remotion-v3`** | Remotion's bundled headless shell is installed and ready for rendering. |

## 2. Empirical WebGL2 Probe (Remotion `chrome-headless-shell 158.0.8127.2`)

Tested directly via `@remotion/renderer` `openBrowser('chrome-headless-shell', { chromiumOptions: { gl } })`:

| `--gl` Backend | WebGL2 | Unmasked Renderer | Max Tex / RB | Frag Uniforms | Vertex Tex Units | Max MSAA | Float / Half-Float RT | Verdict |
| :--- | :---: | :--- | ---: | ---: | ---: | ---: | :---: | :--- |
| **`vulkan`** | **Yes** | **AMD Radeon RX 5500M (`0x7340`), Vulkan 1.4.315 AMD proprietary driver** | `16384` | **`4096`** | **`32`** | `8` | `true / true` | **Preferred render backend** (uses discrete 4 GB GPU!). Smoke-test stability over long renders in Stage 2. |
| **`angle`** | **Yes** | AMD Radeon(TM) Graphics (`0x1638`), D3D11 vs/ps 5.0 | `16384` | `1024` | `16` | `8` | `true / true` | **Secondary GPU fallback** (iGPU; watch fragment uniform count & shared RAM). |
| **`default` (unset)** | Yes | Google **SwiftShader** (CPU Vulkan 1.3.0) | `8192` | `4096` | `32` | `4` | `true / true` | **Surprising gotcha!** Silently falls back to slow CPU SwiftShader with deprecation warning. Do **not** rely on unset default. |
| **`swangle`** | Yes | Google **SwiftShader** (CPU Vulkan 1.3.0) | `8192` | `4096` | `32` | `4` | `true / true` | **Deterministic CPU fallback** if GPU driver stalls/crashes; lower particle count / bloom resolution. |
| **`angle-egl`** | Yes* | Microsoft Basic Render Driver (CPU D3D11) | `16384` | `1024` | `16` | `16` | `true / true` | **Avoid** — emitted `WEBGL: CONTEXT_LOST_WEBGL` during probe. |

*(All backends confirmed `EXT_color_buffer_float`, `EXT_color_buffer_half_float`, `OES_texture_float_linear`, GLSL ES 3.00, and WebGL2 instancing. Note `remotion.config.ts` does not currently set a GL renderer — keep Stage 2 smoke tests explicit with `--gl=vulkan` / `--gl=angle` / `--gl=swangle`.)*

## 3. Installed vs. Missing Dependencies

### Node.js / Remotion (`node v22.14.0`, `remotion.config.ts`: Rspack `true`, JPEG frames, `defaultPremountInSeconds: 2`)

| Package / Capability | Status | Version / Note |
| :--- | :---: | :--- |
| `remotion` / `@remotion/cli` | **Installed** | `4.0.548` |
| `react` / `react-dom` | **Installed** | `19.3.1` (`@types/react 19.3.0`) |
| `typescript` | **Installed** | `5.9.3` (strict mode, `noUnusedLocals: true`) |
| **`three`** | **Installed** | **`0.187.0`** (r187; includes `InstancedBufferGeometry`, `HalfFloatType`, `TubeGeometry`, `LatheGeometry`, `ParametricGeometry`) |
| **`@remotion/three`** | **Installed** | **`4.0.548`** (`<ThreeCanvas>`, `<Sequence layout="none">` supported) |
| **`@react-three/fiber`** | **Installed** | **`9.8.2`** (React 19 compatible) |
| `three/examples/jsm/postprocessing/*` | **Installed** | `EffectComposer.js`, `RenderPass.js`, `UnrealBloomPass.js`, `OutputPass.js`, `ShaderPass.js` (bundled inside `three@0.187.0`!) |
| `three/examples/jsm/math/*` | **Installed** | `ImprovedNoise.js`, `SimplexNoise.js` |
| `three/examples/jsm/loaders/SVGLoader.js` | **Installed** | Used already in `Vbt63Short/svgShapes.ts` |
| `three/examples/jsm/geometries/ParametricGeometry.js` | **Installed** | Ready for custom parametric petals / shells |
| `three/examples/jsm/curves/CurveExtras.js` | **Installed** | Parametric spline helpers |
| `@remotion/paths` | **Installed** | `4.0.548` (SVG procedural path math & drawing) |
| `@remotion/google-fonts` | **Installed** | `4.0.548` (`Mukta`, `Noto Sans Devanagari`, `Tiro Devanagari Hindi`) |
| `@remotion/captions` / `media` / `media-utils` | **Installed** | `4.0.548` |
| `mediabunny` | **Installed** | `1.66.0` |
| `@react-three/drei` | Missing | **Not needed** (avoid install bloat; write minimal R3F primitives) |
| `@react-three/postprocessing` / `postprocessing` | Missing | **Not needed** (`three/examples/jsm/postprocessing/` is already bundled, or use analytic additive glow!) |
| `@remotion/noise` | Missing | **Not needed** (implement deterministic GLSL/TS simplex & curl noise directly) |
| `@remotion/shapes` / `motion-blur` / `light-leaks` / `transitions` / `skia` | Missing | **Not needed** for this procedural WebGL design |
| `gsap` / `d3` / `p5` / `simplex-noise` | Missing | **Not needed** (deterministic easing curves already exist in `Sakshi/math.ts` & `ShivaSpiral/ink.ts`) |

### System CLI & Python Environments

| Tool / Environment | Status | Version / Key Libraries |
| :--- | :---: | :--- |
| **`ffmpeg` / `ffprobe`** | **Installed** | `N-121031-g799c133273-20250912` (gpl-shared) |
| **System Python** | **Installed** | `3.13.1` (`C:\Python313\python.exe`) |
| **`.venv-video-tools`** | **Installed** | Python `3.13.1`: **`numpy 2.5.5`**, **`scipy 1.18.1`**, **`numba 0.68.1`**, **`torch 2.8.0`**, **`whisperx 3.8.6`**, **`faster-whisper 1.2.1`**, `transformers 4.57.6`, `librosa 1.0.1`, `soundfile 0.14.0`, `pillow 13.0.0`, `matplotlib 3.11.2`, `onnxruntime 1.32.0` |
| **`.venv-whisper`** | **Installed** | Python `3.13.1`: `numpy`, `faster-whisper` |
| **`.venv-tts` / `.venv-tts-misaki`** | **Installed** | Python `3.13.1` / `3.12.10` (not needed — voiceover approved) |
| **Cached HF Aligner** | **Installed** | `theainerd/Wav2Vec2-large-xlsr-hindi` (offline forced alignment verified!) |
| **Blender** | **Missing** | Not on PATH (`NOT FOUND`) |
| **Manim** | **Missing** | Not on PATH and not in any `.venv-*` |
| `moderngl` / `pyglet` / `cv2` / `cairo` | **Missing** | Not in `.venv-video-tools` |
| `cargo` / `rustc` | **Missing** | Not needed |
| `g++` / `clang++` / `cl` / `cmake` / `dotnet` | **Missing** | Not found on PATH; **not needed** (Python `numba 0.68.1` + `numpy 2.5.5` handle any offline ODE precompute in `< 0.5 s` with zero C++ toolchain overhead!) |
| `go` | **Installed** | `C:\Program Files\Go\bin\go.exe` (unrelated; not needed for graphics/ODE here) |

## 4. Recommended Technology Stack (Zero New Installs!)

| Layer | Recommended Tech | Why |
| :--- | :--- | :--- |
| **Timeline, Audio & Export** | Remotion `4.0.548` (`BookShort`, `1080×1920`, `30 fps`, `1,750` frames) + `<Html5Audio>` | Reuses slot architecture, deterministic seeking, continuous narration playback. |
| **Primary Visual Engine** | **`@remotion/three` + `three@0.187.0` + custom GLSL `ShaderMaterial` + `InstancedBufferGeometry` / `Points`** | Already installed, hardware-accelerated on RX 5500M (`--gl=vulkan`) & iGPU (`--gl=angle`), supports thousands of GPU particles, parametric 3D geometry, analytic curl-noise fields, OKLab shading, and continuous 3D camera moves in ONE unified WebGL context. |
| **Post / Glow Layer** | **Tier 1 (Default): Analytic additive shader glow + radial halos.** **Tier 2 (Optional): `EffectComposer` + half-res `UnrealBloomPass` + `OutputPass` from bundled `three/examples/jsm/postprocessing/`** | Tier 1 has zero extra render targets, deterministic identical output on GPU & SwiftShader, and zero risk of R3F postprocessing desync. Test Tier 2 in Stage 2 only after Tier 1 smoke tests pass. |
| **Devanagari Typography & Safe Scrim** | **HTML/CSS overlay** reusing `AngerHiCaptions` pattern (`Mukta`, `Noto Sans Devanagari`, `Tiro Devanagari Hindi`) | Crisp HarfBuzz complex-script Devanagari shaping (matras, conjuncts, nukta/chandrabindu) — never render Hindi text inside WebGL textures unless strictly required. |
| **Optional Offline Precompute** | **`.venv-video-tools` (`numpy` + `scipy` + `numba`) → compact binary `.bin` (`Float32Array`)** | Only if a visual requires a true history-dependent N-body / ODE trajectory (e.g., particle ribbon trails integrated over a real curl field). Otherwise prefer closed-form GPU shaders (`0` bytes payload!). |
| **2D Precision Geometry (Hybrid optional)** | Offscreen `<canvas>` / inline SVG (`@remotion/paths`) for ultra-crisp 2D mandala linework or meditating silhouette profile contours fed into `SVGLoader` → 3D mesh/points | Already proven in `Vbt63Short/svgShapes.ts` and `ShivaSpiral/ink.ts`. |

## 5. Relevant Installed Skills Inventory (Discovered & Checked)

| Category | Installed Skills | Application |
| :--- | :--- | :--- |
| **Core & Verification** | `video-production`, `research-and-verification`, `production-quality-gates`, `whisperx` | Orchestration, source honesty, QA gates, Hindi alignment (completed). |
| **Motion & Direction (requested)** | `remotion-best-practices` (`rules/3d.md`), `bang-motion`, `video-shotcraft`, `visual-style`, `visual-explanation-design`, `cinetic`, `reanimate`, `motionmaxxing` | Anti-slideshow single-world continuity, exponential curves, no HUD chrome, vertical layout rules, deterministic timing, critique rubric. |
| **Additional Discovered Skills** | `threejs-fundamentals`, `threejs-geometry`, `threejs-shaders`, `threejs-lighting`, `threejs-materials`, `threejs-postprocessing`, `threejs-animation`, `threejs-textures`, `threejs-world-generation`, `color-motion`, `shot-composition`, `manim-composer`, `manimce-best-practices`, `manimgl-best-practices`, `svg-character-animation`, `remotion`, `remotion-captions`, `remotion-render`, `remotion-studio`, `ffmpeg`, `video-understand`, `yt-package`, `yt-retention` | Shaders/instancing/bloom, OKLab/OKLCH palette transitions, 9:16 framing, math staging patterns (Manim skills used as design concepts only since binary isn't installed). |
| **Not Used (Constraint)** | `ai-video-gen`, `video-asset-sources`, `seedance-*`, `kling-official`, `bfl-api`, `comfyui`, `gemini-omni*`, `avatar-video` | Excluded — 100% code-driven procedural visuals only. |

## 6. Performance Constraints & Fallback Strategy

### Hard Constraints on This Machine
- **RAM (`7.35 GB` usable, `0.92 GB` free during audit):** Heavy Chromium tabs can trigger OOM or paging stalls. **Use `--concurrency=1`** during Stage 2 WebGL smoke tests and only test `--concurrency=2` if RSS stays comfortably below available RAM. Keep **only ONE `<ThreeCanvas>` mounted** for the entire Short (never swap/mount multiple WebGL contexts across `<Sequence>` cuts!).
- **Single-pass vs multi-pass shaders:** Fullscreen multi-octave 3D raymarching at `1080×1920` (2.07M pixels/frame) is expensive on iGPU/SwiftShader — avoid heavy fragment raymarching; prefer analytic vertex-shader particles + parametric meshes + lightweight screen-space harmonic/dither shaders.
- **No React DOM particle sprawl:** Zero per-particle `<div>` or `<circle>` DOM nodes. All thousands of particles live inside **one `THREE.Points` or `THREE.InstancedMesh` draw call**.
- **Preview scaling:** Reuse `ShivaSpiral`'s `useCurrentScale()` idea — cap `<ThreeCanvas>` backing `dpr` to `Math.min(1, previewScale)` during Remotion Studio preview if playback stutters, and lock **full `1080×1920` (`dpr=1`)** when `getRemotionEnvironment().isRendering === true`.

### Three-Tier Rendering & Fallback Matrix

| Tier | Backend Flag | Target Hardware | Particle Budget | Trail / Shell Quality | Bloom Method | Est. Frame Budget |
| :--- | :--- | :--- | ---: | :--- | :--- | :--- |
| **Tier A (Primary)** | `--gl=vulkan` | Radeon RX 5500M (`4 GB` VRAM) | `12,000–20,000` `THREE.Points` + `200` ribbon curves | Full parametric 3D lotus (`24–36` petals) + nested geodesic/harmonic shells | Analytic shader glow + optional half-res `UnrealBloomPass` (`540×960` HalfFloat) | Fast (verify ms/frame in Stage 2) |
| **Tier B (GPU Fallback)** | `--gl=angle` | AMD Radeon Graphics iGPU (D3D11) | `8,000–12,000` `THREE.Points` + `120` ribbons | Same geometry, reduced segment count (`24` petals, lower curve segs) | Analytic shader glow only (avoids shared-RAM RT stalls & 1024-uniform limit) | Moderate (verify in Stage 2) |
| **Tier C (CPU Emergency)** | `--gl=swangle` | Ryzen 7 5800H (SwiftShader) | `4,000–6,000` `THREE.Points` + `60` ribbons | Reduced tessellation, single silhouette contour | Analytic shader glow only (no `EffectComposer`, no MSAA) | Slow but 100% deterministic |

## 7. Known Technical Risks & Mitigations

- **Driver/memory-leak risk:** Remotion's `gl.js` documents historical memory-leak risks on long Chromium ANGLE renders; and `--gl=vulkan` on Windows AMD drivers must be verified for stable frame determinism across 1,750 frames. *Mitigation:* smoke-test frames `0, 225, 639, 971, 1404, 1749` + a short consecutive clip (e.g., 60 frames) on both `--gl=vulkan` and `--gl=angle` before recommending full render; keep all `BufferGeometry`, `ShaderMaterial`, and textures memoized & properly `.dispose()`d on unmount.
- **`EffectComposer` + R3F inside Remotion:** Naive `EffectComposer` setups often rely on `useFrame()`, causing blank or stale frames when Remotion seeks arbitrarily. *Mitigation:* default to **analytic shader glow** (works natively with `<ThreeCanvas>`'s frame render); if adding `UnrealBloomPass`, render it synchronously inside `useLayoutEffect` driven strictly by `useCurrentFrame()` and verify with non-sequential frame seeks (`1500 → 120 → 900`).
- **Existing `remotion.config.ts` JPEG format:** `Config.setVideoImageFormat("jpeg")` is fine for final speed, but dark indigo `#060914` gradients can show subtle JPEG/H.264 banding — add deterministic blue-noise/hash dithering in the final sky/vignette shader so gradients encode cleanly at `--crf=18`.
