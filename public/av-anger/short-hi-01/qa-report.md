# QA Report — `AV-YT-Short-hi` (`anger-hi`)

**Title / Topic:** अगर गुस्सा आता है, तो क्या आप आध्यात्मिक नहीं हैं?  
**Source:** Sri Aurobindo, *Elements of Yoga*, Chapter 1, *The Call and Fitness* (indirect Hindi narration adapted from Q7 & Q10; zero fabricated quotes)  
**Composition:** `BookShort` (`episode: "anger-hi"`)  
**Status:** **Stage 3 complete — ready for Remotion Studio preview & review (no full MP4 render, no music/SFX, no commit/push).**

## 1. Composition & Timing Summary

| Metric | Value |
| :--- | :--- |
| Resolution | `1080 × 1920` (9:16 vertical) |
| FPS | `30` (`SHORT_FPS`) |
| Exact WAV Duration | `39.760000 s` (`1,908,480` frames/ch @ `48 kHz`, dual-mono `pcm_s16le`) |
| Composition Duration | **`1,193` frames** (`39.766667 s`, natural `ceil(39.76 × 30)` rounding = `+6.667 ms` past WAV) |
| Contiguous Shots | **`18`** (`H01`–`H18`, `[0, 1193)`, `0` gaps, `0` overlaps) |
| Source Caption Phrases | **`46`** (`phrase-timestamps.json`, `2–5` words each, `147` words exact) |
| Display Caption Cues | **`40`** (`C01`–`C40`, `[0, 1193)`, `0` gaps, `0` overlaps) |
| External Assets Bound | **`15`** unique active files (`14` reused from `AV-YT-Long-en` + `1` newly acquired Pixabay video `DV-164232`); `DV-260395` kept in ledger as documented soil fallback |
| Rejected Candidates Excluded | `s3b/s17-shelter-flame.mp4` (explicitly blocked in `assertValidShotPlan`) |
| AI-Generated Humans | **`0`** |
| Music / SFX Added | None (Stage 3 audio lock: untouched unity-gain voiceover only) |

## 2. Asset Acquisition & Licensing

- **Newly acquired for H18 (`plant-growing-through-cracked-stone`):**
  - Source: `https://pixabay.com/videos/id-164232/` — Creator: `KIMDAEJEUNG` — License: **Pixabay Content License** (commercial YouTube use allowed, attribution not required).
  - Raw download: `public/videos/AV-YT-Short-hi/anger-hi/stone-plant-164232.mp4` (`1920×1080`, `29.97 fps`, `29.062 s`, `11,315,869` bytes).
  - Working CFR 30 derivative: `public/videos/AV-YT-Short-hi/anger-hi/stone-plant-164232-30.mp4` (trimmed `[23.0, 27.0) s` liveliest breeze window, muted, `30/1` CFR, `119` frames, `3.967 s`, `2,861,152` bytes, `bt709`, `-g 15`, SHA-256 `ca87f1d21496...`).
  - Vertical crop: `fx = 0.38, fy = 0.50` (`608×1080` → `1080×1920`), verified at `360×640`: vertical cracked stone fissure anchors left third, green leaves push out of the crack, golden wildflower sits mid-right clear of UI rail and `y=306` captions.
- **Reused assets (14 active files):** all verified against `AV-YT-Long-en/production/CREDITS.json`, `asset-manifest.json`, and `shot-plan.json` SHA-256 records; episode-local ledger written to `public/data/AV-YT-Short-hi/anger-hi/CREDITS.json` (`16` total entries including fallback `DV-260395`). `AV-YT-Long-en/production/CREDITS.json` left untouched.
- **Archival portraits:** `rep-06-sri-aurobindo.jpg` (`1143×729`) and `s11-sri-aurobindo-write.jpg` (`857×570`) are presented in full inside warm espresso matte cards (`contain-on-matte`) with zero upscaling crop, zero colorization, zero source labels on screen. Note: confirm Wikimedia Commons India/global PD terms prior to commercial publication.

## 3. Creative & Motion Decisions Implemented

- **Opening (`H01`, `f0–58`):** Split composition visible on frame 0 — seated meditator (`REP-01` Astra 30 fps CFR, `1080×1080` at `y=0`) above anonymous clenched fist (`REP-04`, fixed behind rising horizontal mask). Over `f26–34`, smoothstep eases the mask boundary from `y=1080` → `y=1000` on `ध्यान` (tinted gold `#F8D487`) with `आप रोज़ ध्यान करते हैं,` (`C01`) centered at `y=932`. No logo, title screen, or fade-in.
- **Hard-cut emotional beats (zero-frame cuts):**
  - `f59` (`H02`): vertical fist → joined shrine palms (`DV-179477`, `fx=0.76`).
  - `f92` (`H03`): joined palms → reading hand on book (`REP-02` Astra 30 fps CFR).
  - `f137` (`H04`): page → night phone tension (`REP-03`, `sourceIn=10.8 s`, `fx=0.51`), cooler shadows, `बुरे` tints crimson `#FF9593` at `f189`.
  - `f217` (`H05`): **hard cut to full-height fist mid-`C06`** while `गुस्सा` tints crimson (`f217→220`).
  - `f240` (`H06`): unbroken regret profile (`REP-05`, `fx=0.718`, `sourceIn=6.2 s`); muted cool grey, `आखिर मुझमें क्या बदला?` (`C12`, `Mukta 700 84 px`) at `y=1360`.
  - `f409` (`H07`): seated Sri Aurobindo archival portrait (`REP-06`), smoothstep push `842 → 888 px` over `f409–490`, `श्री अरविंदो` in gold (`Noto Sans Devanagari 600 72 px`), `2 px` `#C6A15B` rule at `y=1050`.
  - `f499` (`H08`): macro page turn (`S08-BOOK`) with `7 px` output-space blur (+`1.04` border pad) so generic page copy stays unreadable behind sharp Hindi captions.
  - `f570` (`H09`): writing Sri Aurobindo archival portrait (`S11-SA-WRITE`), still at `840 px`; `ऐसा कहना ही` above `बेतुका है।` (`Tiro Devanagari Hindi 400 92 px`, revealed at `f617`), gold rule retracts symmetrically to `0` over `f617–623`.
  - `f635` / `f798` (`H10`/`H12`): phone typing hands (`REP-09`) resuming seamlessly at `sourceIn=7.033 s` across `H11` flame (`S07-WICK`, `क्रोध` crimson at `f681`, `परिवर्तन` gold at `f750`).
  - `f847` (`H13`): **hard cut to resting phone mid-`C28`** (`S18-PHONE-FLAT`, `fx=0.36`), `बचना` tints gold (`f847→850`).
  - `f872` (`H14`): real Hindu evening aarti (`DV-1636`), `सहायता` gold at `f896`.
  - `f934` (`H15`): meditation returns full-height (`REP-01` tail `[1.9, 3.9) s`), `शुरू` gold at `f974`.
  - `f994` (`H16`): neutral fist callback (`REP-04`, zero crimson).
  - `f1043` (`H17`): backlit opening hands (`S21-OPEN-HANDS`, `fx=0.53`), `नहीं` gold at `f1078`.
  - `f1091–1192` (`H18`): cracked-stone wildflower (`DV-164232`, `fx=0.38`), captions move cleanly to upper field `y=306`; `C40` reveals line 2 at `f1167` (`हिस्सा` gold at `f1172`) and holds through final frame `f1192`.
- **Captions (`AngerHiCaptions.tsx`):** Episode-scoped component with zero Shiva/VBT keyword reuse. Whole-word space-delimited runs preserve Devanagari grapheme clusters, conjuncts, matras, and nuktas (`रोज़`, `ज़रूरत`, `माँगनी`, `भावनाएँ`, `श्री अरविंदो`). Reserved 2-line center positions (`±56 px`) prevent row-1 jump on line-2 reveal. Feathered 5-stop espresso bell gradient ensures readable contrast on bright clips without hard box edges.

## 4. Technical Validation Results

| Check | Result |
| :--- | :--- |
| `npx tsc --noEmit` | **Passed for all `AV-YT-Short-hi` / `AngerHi` / `BookShort` / `Root` files** (`0` errors). Repo-wide exit code `2` due solely to 6 pre-existing errors in unrelated `PC-YT-Long-en` (missing `public/data/PC-YT-Long-en/script.json`, untouched). |
| `npx eslint src/videos/AV-YT-Short-hi/AngerHi src/Root.tsx` | **PASSED (`0` errors, `0` warnings)**. |
| `npx eslint src/videos/AV-YT-Short-hi/BookShort.tsx` | `1` pre-existing error in untouched `LegacyBookShort` (`line 253: @remotion/from-0`). `0` issues in `anger-hi` edits. |
| Runtime Metadata & Plan Validators | Verified via live Remotion bundle + `selectComposition`: `BookShort 1080×1920 @30fps 1193f`. Contiguous shot & cue coverage, asset ledger linkage, rejected-clip guard, and WAV duration check all passed. |
| Audio Architecture | Single persistent unity-gain `<Html5Audio useWebAudioApi pauseWhenBuffering={false} acceptableTimeShiftInSeconds={0.4} />` mounted outside all `<Sequence>` boundaries. Every `<OffthreadVideo>` carries `muted volume={0}`. |
| Untouched Source Files | `script.txt`, `voiceover.wav`, `word-timestamps.json`, `sentence-timestamps.json`, `phrase-timestamps.json`, `AV-YT-Long-en`, and all previous Hindi Shorts preserved. |

## 5. Visual QA & Fixes Applied During Inspection

- **Frames rendered & inspected:** `36` live frames across every shot and transition (`f0, 29, 34, 58, 59, 92, 137, 192, 216, 217, 240, 324, 386, 409, 427, 490, 524, 570, 593, 617, 624, 635, 684, 750, 798, 847, 896, 934, 994, 1043, 1081, 1091, 1132, 1167, 1175, 1192`), plus `9` peak-tint frames (`f59, 220, 412, 620, 753, 850, 896, 899, 977`) and `2` zoomed `360×640` mobile strips.
- **Refinements made after inspection:**
  1. Raised local espresso scrim opacity on bright `C02` (`0.74 → 0.78`) and `C29/C30` aarti flame (`0.64 → 0.78`) so `पूजा करते हैं,` and `सहायता माँगनी चाहिए।` read crisply.
  2. Replaced the 4-stop gradient plateau with a wider 5-stop bell falloff (`±210 px`, `0% → 42% → 100% → 42% → 0%`) and confirmed on re-rendered `f0, f59, f896, f977` that horizontal band edges vanished cleanly.
  3. Replaced non-Devanagari contact-sheet Pillow label glyphs (`□□□` tofu in labels only; actual video frames were already 100% shaped correctly) with clean ASCII labels in `stage3-qa-contact-sheet.png`.
- **Checks verified visually:** Frame 0 muted split impact, mask rise `f29–34`, fist hard cut `f217` + crimson `f220`, Sri Aurobindo cards (`f409, 427, 490, 570, 593, 617, 620, 624`) + rule retraction, `H08` defocus (`f524`), flame placement (`f750, 753`), resting phone pause (`f847, 850`), aarti (`f896, 899`), meditation return (`f934, 977`), neutral fist (`f994`), open hands (`f1043, 1081`), cracked-stone wildflower (`f1091–1192`), zero production labels on screen, zero black frames, zero tofu/broken matras in video output.

## 6. Remaining Limitations & Untested Checks

- **Real-time continuous playback & phone-speaker listening:** Cannot be auditioned automatically inside headless still checks — please play end-to-end in Remotion Studio (`http://localhost:3005`), specifically checking:
  - Smoothness of non-30fps sources (`REP-03` 23.976, `REP-05` 25, `S08-BOOK` 29.97, `S07-WICK` 29.97, `S21-OPEN-HANDS` 50 fps). `<OffthreadVideo>` guarantees frame accuracy in render, though Studio live scrubbing may benefit from CFR 30 trims if any clip lags.
  - The 10 Stage 1 low-confidence alignment words (`W30 शांत`, `W43 के`, `W45 भी,`, `W50 श्री`, `W55 कि`, `W69 शुद्ध`, `W72 है?`, `W86 क्रोध`, `W116 रखिए,`, `W119 शुरू`) against spoken audio.
  - Muted 3-second mobile viewing with actual YouTube Shorts UI overlays simulated on top/bottom/right margins.
- **Unrendered / unreleased:** No MP4 render, no loudness mastering, no BGM/SFX mix, no Git commit/push (hard stop awaiting review).
- **Pre-existing unrelated console warning:** `AV-YT-Short-en` (first composition in `Root.tsx`) logs `"Missing English Short script"` on Studio boot because `public/data/AV-YT-Short-en/script.json` is absent locally; this does not affect `BookShort`.
