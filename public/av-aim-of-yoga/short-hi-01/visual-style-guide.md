---
name: "Integral Cosmos — Generative Sacred Geometry"
version: "1.0"
episode: "aim-of-yoga-hi"
style_prompt_short: "Deep midnight indigo void illuminated by restrained luminous gold, warm ivory, royal violet, and transient crimson particle fields, sacred polar geometry, and a sculpted 3D lotus — pure mathematical cinema."
style_prompt_full: "Cinematic 100% code-driven 3D generative spiritual film set in velvety deep midnight indigo (#060914) with generous negative space. Layered mathematical architecture combines a Fibonacci golden particle sphere, concentric translucent polyhedral shells, Lissajous and toroidal-rose curves, divergence-free curl currents, Lorenz-inspired strange-attractor filaments in crimson (#B83D42) and deep violet (#7254D8) that progressively unknot into luminous gold (#F5BD55), a razor-sharp polar SDF mandala, and a 36-petal parametric 3D lotus glowing warm ivory (#FFF1CE) at the rim. Restrained optical bloom, atmospheric depth falloff, OKLab perceptual color blending, subtle dithering against banding, and serene Devanagari captions anchored safely in the lower band."
colors:
  primary:
    - name: "Deep Midnight Indigo"
      hex: "#060914"
      role: "Opaque stage void, anti-flash root ground, atmospheric shadow floor"
    - name: "Luminous Gold"
      hex: "#F5BD55"
      role: "Divine harmony, awakened geometric edges, synchronized particle streams, gold keyword tint"
  accent:
    - name: "Warm Ivory"
      hex: "#FFF1CE"
      role: "Core luminescence, lotus tips, primary Devanagari caption ink"
    - name: "Deep Violet"
      hex: "#7254D8"
      role: "Contemplative outer shell depth, perceptual OKLab bridge between indigo and gold"
    - name: "Crimson (Geometry)"
      hex: "#B83D42"
      role: "Turbulent desire, anger, fear & anxiety filaments in 3D space only (recedes during integration)"
    - name: "Crimson (Accessible Text)"
      hex: "#FF8A8E"
      role: "Lifted crimson tint reserved exclusively for Devanagari keyword accents (8.78:1 contrast)"
---

# Visual Style Guide — `aim-of-yoga-hi` (*Integral Cosmos*)

A completely new visual language for `AV-YT-Short-hi`: **zero stock footage, zero AI images, zero warm-espresso archival cards, zero photographic slides.** Every pixel is luminous mathematics evolving inside one continuous midnight-indigo volume.

---

## 1. Palette, Perceptual Mixing & Contrast Audit

| Token | Hex | Verified Contrast vs `#060914` | Permitted Use |
| :--- | :--- | ---: | :--- |
| Deep Midnight Indigo | `#060914` | — | Opaque `#root` backing, void background, feathered caption scrim |
| Warm Ivory | `#FFF1CE` | **`17.72 : 1`** (AAA) | Base Devanagari caption text, brightest inner core, lotus petal rims |
| Luminous Gold | `#F5BD55` | **`11.63 : 1`** (AAA) | Active sacred geometry, synchronized particles, positive keyword tint |
| Crimson (Text Accent) | `#FF8A8E` | **`8.78 : 1`** (AAA) | **Only** for Devanagari tension accents (`क्रोध`, `बाहर`, `इच्छाओं, भय और चिंताओं`) |
| Deep Violet | `#7254D8` | `3.76 : 1` | 3D atmospheric depth, shell rims, OKLab gradient bridge (**never small text**) |
| Crimson (3D Geometry) | `#B83D42` | `3.58 : 1` | 3D turbulent curl currents & chaotic ribbons (**never caption text**) |

### Color Craft Rules (`color-motion`)
1. **Interpolate in OKLab/OKLCH — NEVER raw sRGB.** Raw sRGB mixing between `#060914` and `#F5BD55` yields muddy olive-gray midpoints. Route dark-to-warm blends softly through `#7254D8` violet-blue into `#F5BD55` gold and `#FFF1CE` ivory.
2. **Dither dark gradients.** Apply tiny deterministic triangular hash noise (`±0.5/255`) in the background shader so `#060914` encodes cleanly at H.264 `--crf=18` with zero visible banding rings.
3. **Earn brightness gradually.** Reserve peak ivory-gold radiance for **two** earned moments: `M04` (`पूर्ण एकता` mandala lock) and `M09–M10` (full lotus & union). Never blow out the frame to flat white!
4. **Crimson is strictly semantic.** `#B83D42` appears only for surface disturbance/turbulence (`M01` hint, `M02` `क्रोध`, `M07` `इच्छाओं, भय और चिंताओं`) and is **completely gone** by `M09` (`S10`) and `M10`.

## 2. Spatial Composition & 9:16 Safe Zones (`1080 × 1920`)

- **Hero 3D Focal Zone:** Centered horizontally at **`x ≈ 520 px`** (optical balance clearing right action rail), vertically at **`y ≈ 640–820 px` (`~38%` H)** — keeps the Fibonacci sphere, nested shells, meditating silhouette, and blooming 3D lotus majestically unobstructed above captions.
- **Negative Space:** Preserve generous velvety midnight-indigo breathing room around the top (`y = 0–240 px`) and edges; negative space makes glowing precision geometry feel cinematic rather than cramped.
- **Depth Hierarchy (`shot-composition`):**
  - *Background (Ambient, `0.15×` parallax):* Deep indigo subtle radial nebula + faint distant stars (< 3% luminance, never competing with hero!).
  - *Midground (Secondary, `0.6×`):* `L1–L4` translucent shells, polar SDF mandala plane, Voronoi lattice.
  - *Foreground (Primary, `1.0×`):* `S0` luminous core, meditating silhouette contour, active particle currents, hero ribbons, blooming 3D lotus.
- **Platform UI Clearance:**
  - Right margin **`150 px`** clear (`x ≤ 930 px`) for Shorts like/comment/share buttons.
  - Top margin **`180 px`** clear (`y ≥ 180 px`) for status/header chrome.
  - Bottom margin **`440 px`** clear (`y ≤ 1480 px`) for title/channel/audio bar.
- **Zero Page Chrome (`motionmaxxing` G5):** No corner brackets, no frame counters, no timecodes, no `"01 / TURBULENCE"` HUD headers, no progress bars, no watermarks.

## 3. Particle, Light & Bloom Craft

- **Particle Size Variation:** Seeded power-law distribution — `75%` micro-dust (`1.2–2.8 px`), `20%` mid-stars (`3–5.5 px`), `5%` luminous hero motes (`6–11 px`). Never uniform dots!
- **Depth-Dependent Brightness:** Attenuate particle size and alpha inversely with camera distance (`size = baseSize * (k / max(1.0, mvDepth))`) + exponential indigo fog so foreground streams glide crisply over soft background depth.
- **Controlled Bloom:** Crisp bright core + wide soft exponential falloff (`core * 0.72 + halo * 0.28`), keeping fine geometric edges (`L1` Lissajous, `L4` Voronoi seams, mandala SDF petals) razor-sharp — **zero foggy glow soup**.
- **Anti-Strobe Restraint:** Wave pulses, breathing drift, and shader oscillations stay gentle (`<= 0.4 Hz` calm phases; single smooth peak in `M02`/`M07` turbulence).

## 4. Devanagari Typography Hierarchy (`caption-plan.json`)

Fonts loaded via already-installed `@remotion/google-fonts` (`devanagari` + `latin` subsets, `fontSynthesisWeight: "none"`):

| Role | Font Family | Weight | Size | Placement / Usage |
| :--- | :--- | ---: | ---: | :--- |
| `opening` | `Mukta` | `700` | `72 px` | `C01` opening question setup (`y = 1290`) |
| `body` | `Mukta` | `600` | `70 px` | Primary narration cues (`y = 1290` / `1320`) |
| `question` | `Mukta` | `700` | `74 px` | `C04` (`अंतिम लक्ष्य?`), `C07` (`अर्थ क्या है?`) |
| `name` | `Noto Sans Devanagari` | `600` | `66 px` | `C05` & `C18` — keeps **`श्री अरविंदो`** intact on one clean line |
| `answer` | `Tiro Devanagari Hindi` | `400` | `82 px` | Literary serif reserved ONLY for `C06` (`पूर्ण एकता।`) & `C26` line 2 (`अछूता न रहे।`) |
| `final` | `Mukta` | `600` | `68 px` | `C29` closing payoff (`उस दिव्यता को जीना है।`) |

- **Line metrics:** `line-height: 1.32`, `maxWidth: 850 px`, `centerX: 505 px`, `lineCenterSpacing: 102 px` (reserve row-2 space in advance so row-1 never jumps!).
- **Shaping integrity:** Whole-word contiguous spans with natural spaces — **never split** matras, conjuncts, chandrabindus (`जाएँ`, `यहाँ`), anusvaras, or protected multi-word compounds (`श्री अरविंदो`, `पूर्ण एकता`, `संपूर्ण अस्तित्व`, `शारीरिक चेतना`, etc.).
- **Restrained motion:** 5-frame opacity ease-out, `0 px` vertical bounce, **no karaoke jumping or letter-by-letter typing**. Whole-word tint eases ivory → gold `#F5BD55` (or `#FF8A8E` on tension cues) over 6 frames using `1 - (1 - t)^3`.
- **Legibility scrim:** Wide feathered `#060914` gradient centered behind active lines (zero rectangular card/border/box!).

## 5. Motion Grammar & Explicit Anti-Patterns

- **Easing curves:** `C²` continuous ramps (`ShivaSpiral/ink.ts`) for camera orbits; **logarithmic magnification** (`z0 * (z1/z0)^p`) for dramatic `M03` and `M07` pull-backs; damped harmonic settling for `M01`; smoothstep coupling for `M08`. **Zero linear camera ramps.**
- **Explicitly Avoid:**
  - Simple spinning circles, flat UV sphere meshes, or generic starfield screensavers.
  - Neon cyberpunk cyan/magenta gaming aesthetics.
  - Hard slideshow cuts, crossfading `<section>` blocks, or camera shake.
  - Thick boxy subtitle plates or oversized text obstructing the central 3D sculpture.
  - Labeling concentric shells as literal biological chakras or scientific energy scans.
