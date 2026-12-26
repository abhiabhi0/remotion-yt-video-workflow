# Mathematical Animation Plan — `AV-YT-Short-hi` (`aim-of-yoga-hi`)

Every mathematical construct below is chosen **strictly for what philosophical idea it communicates** — never as random generative wallpaper. All structures are **symbolic artistic metaphors** for Sri Aurobindo's Integral Yoga teaching (never empirical scientific diagrams or literal anatomical energy systems).

---

## 1. Evaluation & Selection Matrix (All 29 Requested Techniques)

| # | Technique | Decision | Where Used / Philosophical Role | Why Selected or Deferred |
| :-: | :--- | :---: | :--- | :--- |
| 1 | **GPU particle systems** | **Selected (Core)** | `M01–M10` (`15k` Tier A / `9k` B / `5k` C `THREE.Points`) | Single draw call; represents the living field of consciousness and everyday impulses. |
| 2 | **Instanced geometry** | **Selected (Core)** | `M02` rings, `M09` 36-petal 3D lotus, `M02/M07` ribbons | Keeps draw calls < `15` total on RX 5500M and iGPU. |
| 3 | **Curl noise** | **Selected (Core)** | `M01` collar, `M02` anger flare, `M07` relapse turbulence | Divergence-free flow ($\nabla \cdot \mathbf{v} = 0$) reads as fluid mental/emotional currents rather than exploding dust. |
| 4 | **Perlin noise** | **Skipped** | — | Superseded by Simplex/analytic trig curl (fewer directional grid artifacts, cheaper on GPU). |
| 5 | **Simplex noise** | **Selected (Supporting)** | Subtle organic drift & petal/shell micro-breathing | Isotropic 3D noise with zero axis bias; GLSL closed-form. |
| 6 | **Flow fields** | **Selected (Core)** | `M01–M02`, `M07–M10` | Visually distinguishes chaotic swirling eddies (`M07`) from coherent laminar harmony (`M09–M10`). |
| 7 | **Vector fields** | **Selected (Core)** | `M08` wavefront realignment | Velocity alignment behind the wave literally shows scattered forces gaining unified direction. |
| 8 | **Strange attractors** | **Selected (Hero M07)** | `M07` `L3` desire/fear/anxiety tangle | Visually embodies compulsive looping patterns (*"उन्हीं इच्छाओं, भय और चिंताओं में उलझ जाएँ"*). |
| 9 | **Lorenz attractors** | **Selected (via Python RK4)** | `M07` optional `.bin` (`180 × 64 × 3 float32 ≈ 135 KB`) | Authentic mathematical chaos loop around dual lobes (craving vs aversion); falls back to closed-form coupled trig ribbons if `.bin` omitted. |
| 10 | **Parametric equations** | **Selected (Core)** | `L1–L4` shells, lotus petals, silhouette splines | Exact smooth control & arbitrary-frame seek-safety. |
| 11 | **Spherical coordinates** | **Selected (Core)** | `S0–L4` radial stratification & spherical wavefront | Clean separation of inner vs outer layers of existence. |
| 12 | **Fibonacci sphere distributions** | **Selected (Opening & Core)** | `M01` Frame 0 sphere, `M09` lotus seed dome, `M10` loop return | Uniform organic packing without polar bunching — feels serene and intentional, not a cheap UV sphere grid. |
| 13 | **Lissajous curves** | **Selected (`L1` Mind)** | `M05–M09` thought-layer crystalline wireframe | Interlocking orthogonal frequency ratios `(3:4:5)` symbolize harmonious vs discordant thought cycles. |
| 14 | **Rose curves** | **Selected (`L2` Heart)** | `M04` mandala petals, `M06–M09` toroidal rose heart layer | Smooth radial symmetry evoking emotional blossoming. |
| 15 | **Hypotrochoids** | **Selected (`L3` Cage)** | `M03`, `M05–M08` outer vital orbital tracery | Complex looping paths convey entanglement when unlit, sacred weave when gold-lit. |
| 16 | **Epicycloids** | **Skipped** | — | Visually redundant alongside rose curves + hypotrochoids; keeping motif vocabulary disciplined avoids clutter. |
| 17 | **Fourier-based transformations** | **Selected (Core)** | `M04` mandala harmonics & `M09` tri-stream weave | Superposition of harmonic modes visually expresses multiplicity emerging from and returning to unity. |
| 18 | **Reaction-diffusion patterns** | **Deferred** | — | True Gray-Scott RD requires stateful multi-step ping-pong simulation (breaks O(1) arbitrary seeking unless precomputed into large video/textures). Out of budget on 7.35 GB RAM. |
| 19 | **Voronoi patterns** | **Selected (`L4` Physical)** | `M07` dark unhealed fractures → `M08` molten gold healing | Cellular cracks literally "seal" with gold light when physical consciousness (`शारीरिक चेतना`) awakens. |
| 20 | **Fractal geometry** | **Deferred / Minimal** | Subtle 2-octave self-similar rim ticks on mandala only | Deep recursive 3D fractals (Mandelbulb raymarching) overwhelm `1080×1920` iGPU/SwiftShader budgets. |
| 21 | **Procedural mandalas** | **Selected (Hero M04/M09)** | `M04` thesis reveal, `M09` lotus crown | Crisp infinite-resolution polar SDF symmetry rooted in Indian sacred geometry. |
| 22 | **Signed distance fields (SDF)** | **Selected (2D Polar SDF)** | `mandalaField.ts` + radial glow discs + soft silhouette halo | `fwidth` anti-aliasing produces razor-sharp print-quality linework at phone size. |
| 23 | **Volumetric light** | **Adapted (Pseudo-volumetric)** | Soft layered additive Fresnel shells + radial falloff cones | True raymarched volumetrics are too costly; layered Fresnel + depth fog achieves cinematic depth cleanly. |
| 24 | **Shader-based glow** | **Selected (Default Tier 1)** | Dual-falloff gaussian core + wide halo in fragment shaders | Zero extra render targets; identical look across Vulkan, ANGLE D3D11, and SwiftShader. |
| 25 | **Fresnel effects** | **Selected (Core)** | Shells `S0–L4`, lotus petals, silhouette rim, `M10` dissolution | Gives authentic 3D volume, glassiness, and delicate boundary release without harsh opacity cuts. |
| 26 | **Particle trails** | **Selected (Time-lagged)** | `lightTrails.ts` (`t - u * trailLag` strip vertices) | Produces silky curved motion ribbons with **zero framebuffer history**. |
| 27 | **Wave propagation** | **Selected (Hero M08)** | `M08` Integral Yoga spherical wave sweeping `S0 → L4` | Single shared uniform `uWaveRadius` visually binds the entire philosophical climax together. |
| 28 | **Parametric lotus geometry** | **Selected (Hero M09)** | 36 instanced curved 3D petals in 3 Fibonacci tiers | Replaces flat 2D cutouts with sculpted, curling, light-catching 3D geometry. |
| 29 | **Mathematical phase synchronization** | **Selected (Hero M06/M08)** | Kuramoto-inspired coupling $\theta_i(t) \to \theta_{\text{core}}(t)$ | Makes *partial* (`M06`) vs *complete* (`M08–M09`) union immediately felt visually without explanatory labels! |

---

## 2. Exact Mathematical Specifications & Governing Equations

### A. Shared Seeded Coordinates & Morph Buffer (`particleField.ts`)
Every particle $i \in \{0, \dots, N-1\}$ ($N = 15000$ Tier A) is initialized **once** using deterministic Mulberry32 PRNG:
- `aSeed` $\in [0, 1)$, `aLayer` $\in \{0, 1, 2, 3, 4\}$ (Core, Mind, Heart, Desire, Physical), `aPhase` $\in [0, 2\pi)$.
- **Fibonacci Sphere (`S0` & `M01`/`M10`):**
  $$\varphi = \pi(3 - \sqrt{5}) \approx 2.399963\text{ rad},\quad y_i = 1 - \frac{2i}{N_0 - 1},\quad r_i = \sqrt{1 - y_i^2}$$
  $$\mathbf{p}^{\text{fib}}_i = R_0 \bigl(r_i \cos(i\varphi),\; y_i,\; r_i \sin(i\varphi)\bigr)$$
- **Analytical Divergence-Free Curl Field (`M01`, `M02`, `M07`):**
  Using smooth vector potential $\mathbf{\Psi}(\mathbf{p}, t) = (\psi_x, \psi_y, \psi_z)$ built from orthogonal harmonics:
  $$\mathbf{v}_{\text{curl}} = \left(\frac{\partial \psi_z}{\partial y} - \frac{\partial \psi_y}{\partial z},\;\frac{\partial \psi_x}{\partial z} - \frac{\partial \psi_z}{\partial x},\;\frac{\partial \psi_y}{\partial x} - \frac{\partial \psi_x}{\partial y}\right)$$
  Weighted spatially by `smoothstep(R_L2, R_L3, |p|)` in `M07` so the inner sanctuary remains visibly still while outer desire/fear ribbons churn!

### B. Kuramoto-Inspired Analytic Phase Coupling (`M06` vs `M08`)
Instead of stateful ODE integration, encode deterministic phase lock per layer $k \in \{0..4\}$:
$$\theta_{i,k}(t) = \omega_{\text{core}} t + \bigl(1 - K_k(t)\bigr)\bigl((\omega_i - \omega_{\text{core}})t + \phi_{i,0}\bigr)$$
- In **`M06` (Partial Realization):** $K_0 = 1.0$, $K_1 \to 1.0$ (`f568 मन`), $K_2 \to 1.0$ (`f581 हृदय`), while $K_3 = 0.08, K_4 = 0.0$ (visibly unsynchronized drift!).
- In **`M08` (Integral Yoga):** A single spherical wave $R_{\text{wave}}(t)$ sweeps past each shell radius:
  $$K_k(t) = \text{smoothstep}\!\left(f^{\text{cue}}_k - 4,\; f^{\text{cue}}_k + 18,\; \text{frame}\right)$$
  Locking `L1` (`f1044 विचारों`) → `L2` (`f1059 भावनाओं`) → `L3` (`f1074 इच्छाओं`) → `L4` (`f1122–1134 शारीरिक चेतना`).

### C. Time-Lagged Ribbon Trails (`lightTrails.ts`) & Optional Python RK4 Precompute
- Each ribbon is a triangle strip with vertex attribute $u \in [0, 1]$ along its length and $v \in [-1, +1]$ across its width.
- **Closed-form position:** $\mathbf{p}(u, t) = \mathbf{F}\bigl(\text{id},\; t - u \cdot \Delta\tau\bigr)$ with tapered width $w(u) = w_0 \cdot (1 - u)^{1.4} \sin(\pi u)^{0.25}$ and alpha fading gracefully along the tail. **Zero framebuffer persistence!**
- **Optional Lorenz RK4 Precompute (`scripts/precompute-aim-of-yoga-attractor.py`):**
  $$\dot{x} = \sigma(y - x),\quad \dot{y} = x(\rho - z) - y,\quad \dot{z} = xy - \beta z$$
  Standard parameters $(\sigma=10, \rho=28, \beta=8/3)$ integrated with RK4 at $\Delta t = 0.008$, normalized to $R_{L3} \in [2.1, 2.9]$, saved as `180 × 64 × 3 float32` (`138,240` bytes ≈ `135 KB`). During `M08` (`f1074 इच्छाओं`), `mix(p_lorenz, p_goldenHelix, uShellLit[2])` visibly **unknots chaos into sacred symmetry**!

### D. Polar SDF Mathematical Mandala (`mandalaField.ts`)
Evaluated per pixel on a single transparent plane in GLSL ES:
- Polar coordinates $(r, \theta) = (|\mathbf{q}|, \operatorname{atan}(q_y, q_x))$.
- Three harmonic rose-petal rings ($n_1=6, n_2=12, n_3=24$):
  $$d_k = \left|r - \left(R_k + A_k \cos(n_k \theta + \omega_k t)\right)\right|$$
- Anti-aliased line intensity via screen-space derivatives: `1.0 - smoothstep(0.0, fwidth(d)*1.8 + width, d)`.

### E. Parametric 3D Lotus (`lotusGeometry.ts`)
Custom curved `BufferGeometry` (`12 × 18` grid Tier A; `10 × 14` B; `8 × 10` C) with vertex attributes `(u, v)` along rib $u \in [0, 1]$ and breadth $v \in [-1, 1]$:
- Width envelope: $W(u) = w_{\max} \cdot \sin(\pi u^{0.72}) \cdot (1 - 0.18 u)$ (tapered graceful tip, broad belly).
- Cup curvature: $C(u, v) = c_0 \cdot v^2 \cdot \sin(\pi u)$.
- Dynamic opening curl driven by `uBloom` $\in [0, 1]$: tilts each tier (`8 + 12 + 16 = 36` instanced petals staggered by golden angle offset) from closed bud (`M08`) to full open serenity (`M09`, `दिव्यता` `f1348`).
- Shading: warm Fresnel rim (`pow(1.0 - abs(dot(N, V)), 2.8)`) blending deep violet shadow bases → luminous gold edges → warm ivory tips.

### F. Voronoi Fracture & Healing Shader (`L4` Physical Lattice)
On the translucent outermost dodecahedral/spherical shell:
- Procedural 3D Worley/Voronoi distance-to-edge metric $d_{\text{edge}}(\mathbf{p}) = F_2(\mathbf{p}) - F_1(\mathbf{p})$.
- In `M07`: dark indigo interior with faintly glowing crimson/violet stress along cracks ($d_{\text{edge}} < 0.05$).
- In `M08` (`शारीरिक चेतना` `f1122–1134`): `uWaveRadius` sweeps across each fragment; behind the wavefront, the dark fracture channels fill with **molten luminous gold `#F5BD55` + warm ivory `#FFF1CE`**, transforming "fractured matter" into "living luminous lattice" (`M09`).

### G. Programmatic Meditating Silhouette (`silhouetteContour.ts`)
**Zero AI or stock human image.** Hand-authored symmetric cubic Bezier contour in normalized 2D coordinates (crown → serene neck → relaxed sloping shoulders → folded forearms → crossed padmasana knees), mirrored cleanly across $x = 0$, sampled via `THREE.Path.getPoints(160)` into:
1. A whisper-soft inner contour `TubeGeometry` / ribbon with subtle Fresnel breathing glow.
2. `~1,800` core-layer particles subtly converging along the silhouette contour during `M06–M07` and gracefully dissolving back into the lotus-cosmos in `M10`.

### H. OKLab Perceptual Color Mixing & Dithering
Implemented in GLSL (`rgb -> linear -> OKLab -> mix -> linear -> sRGB`) so `#060914` ↔ `#7254D8` ↔ `#F5BD55` ↔ `#FFF1CE` and `#B83D42` ↔ `#F5BD55` never turn muddy olive-gray. Final background fragment adds tiny triangular hash dither `±0.5/255` to prevent 8-bit H.264 banding.

### I. Logarithmic Camera Spline (`math.ts`)
- Position & target follow smooth `CatmullRomCurve3` control points mapped to `M01–M10`.
- Radial zoom distances interpolate **in log-space** (`z = z0 * Math.pow(z1/z0, eased)`) matching `ShivaSpiral/ink.ts`, giving constant apparent speed during dramatic `M03` and `M07` scale pull-backs!
- Focal center deliberately offset slightly upward so the hero occupies `y ≈ 40%` (`~720–780 px`) of the `1080 × 1920` frame, giving generous room to captions at `y = 1290 px` without obstruction.

---

## 3. Shader & Buffer Budget Summary

| Module | Draw Calls | GPU Buffer / VRAM | Key Uniforms |
| :--- | ---: | ---: | :--- |
| `energyShells.ts` (sky + fog + `S0–L4` fresnel/Voronoi) | `5–6` | `< 0.5 MB` | `uTime`, `uWaveRadius`, `uShellLit[4]`, `uRelapse`, `uDissolve` |
| `particleField.ts` (`15k` `THREE.Points`) | `1` | `~1.8 MB` | `uTime`, `uCurlAmp`, `uMorph[4]`, `uWaveRadius`, `uShellLit[4]` |
| `lightTrails.ts` (`180` ribbons) | `1` | `~0.8 MB` | `uTime`, `uLag`, `uUnknot`, `uCrimsonMix` |
| `mandalaField.ts` (Polar SDF quad) | `1` | `< 0.05 MB` | `uTime`, `uBloom`, `uOpacity` |
| `lotusGeometry.ts` (`36` instanced petals) | `1` | `~0.6 MB` | `uTime`, `uBloom`, `uGlow`, `uDissolve` |
| `sacredGeometry.ts` (wireframe `L1–L4`) | `4` | `< 0.3 MB` | `uExplode`, `uShellLit[4]`, `uDissolve` |
| `silhouetteContour.ts` | `1` | `< 0.1 MB` | `uTime`, `uOpacity`, `uRim` |
| **TOTAL (Tier A)** | **`~15` draw calls** | **`~4.2 MB` buffers** (+ ~16 MB optional half-res bloom RT) | Effortless inside RX 5500M's `3.98 GB` VRAM & safe under `7.35 GB` RAM! |
