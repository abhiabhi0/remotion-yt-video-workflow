# The hand before it answers

Keep the light recognisable as window light, lamp light or the light of a screen. Start with warm skin and a dark fist sharing the frame. Let cool shadow take over as the phone appears. Give the historical photographs the quiet of a reading room. Bring back warmth at the wick and let a small area of living green carry the last three seconds.

## Frame and light

- Work at 1080 × 1920. The optical text axis is x505. Keep type within x80–930 and y180–1480. Keep critical action left of the engagement rail. Use the available depth of the footage. Avoid texture over skin, artificial grain on faces, decorative particles and lens effects.
- For **full-height** crops use scale = 1920 / sourceHeight. In source pixels take width = sourceHeight × 9 / 16, left = clamp(fx × sourceWidth − width / 2, 0, sourceWidth − width), top = 0. Allow subpixel placement. CSS object-position percentages alone give a different result. A 1080-high landscape file contributes about 608 px of width, already enlarged 1.78×. Use zero additional zoom on footage.
- **Opening.** Put the 1080-square window of REP-01 at y0. Position REP-04 from y930 to 1920 using the rectangles in H01. Its visible top moves up 80 px on ध्यान. Keep the image fixed behind the mask. A soft falloff behind the line at y932 separates the two planes. The eyes, resting hand and bank of knuckles must all read at f0. Give the fist natural colour. Save crimson for the spoken hurt and anger.
- **Contact.** The original sheet uses fx 0.66 on REP-05. Sampling 6–11.6 s showed the right edge hiding the hand. Centre at 0.718 for H06. At the deepest bow protect the eye, bridge of the nose and hand contact above the type. If the lower face competes, darken the shirt locally before moving the rail.
- **Archive.** Use #17100D espresso falling to #100B09, original monochrome photographs above the captions and a single #C6A15B rule. No faux handwriting or floating paper. Keep the whole print, including all four edges. A single slow move on H07 and the stillness of H09 distinguish question from reply.
- **End.** DV-260395 bends to camera right in the chosen window. The tested fx 0.61 keeps the leaf inside the right edge better than 0.58. The caption moves to the upper darkness to leave the stem free. For a new stone take repeat the framing check from scratch.
- Deepen the camera shadows on the bright morning clips without flattening skin. Let the phone bring the change of temperature. Preserve cool greys through regret. Keep prayer fire luminous with visible orange edges and avoid colourising the archive. Preserve the existing green in the plant.

## One reading path

Use Hindi language shaping and the exact Unicode strings. Sizes are output pixels. The timing and line design live in [caption-plan.json](caption-plan.json).

| Role | Typeface and size | Placement |
|---|---|---|
| First line | Mukta 700, 78 | C01 at y932 |
| Speech | Mukta 600, 80 | y1330. Regret y1360, archive y1280, growth y306 |
| Self-question | Mukta 700, 84 | C12, आखिर above मुझमें क्या बदला? |
| Name | Noto Sans Devanagari 600, 72 | C13, keep श्री अरविंदो together as the second line arrives |
| Answer | Tiro Devanagari Hindi 400, 92 | Only the second line of C20. Preserve narrator context above it |
| Resolution | Mukta 600, 73 | C40 at y306. Keep both lines through f1192 |

Each line has line-height 1.32, natural tracking and a 112 px centre-to-centre distance for two lines. Reserve the second line in advance. No movement of the first when the next appears. Keep combining marks, nukta and punctuation with their words. Use whole runs with normal spaces, no synthetic bold, no upper clipping and no typewriter effect. Fall back to Noto Sans Devanagari. Wait for all fonts and measure again in Studio.

Use #FFF4DF ivory as the base, #F8D487 for chosen meaning and #FF9593 as a light crimson tint on the three tension accents. The only highlights are the explicit spans in the cue data. Leave surrounding words ivory. Check colour against the brightest part of each backing. Aim for at least 4.5:1. Use a feathered espresso gradient across the image behind the active lines, widening the feather beyond the type by about 110 px. Add a restrained 0 3px 9px dark shadow. Start around 70% local darkening on bright video and verify contrast. Use less on charcoal. Avoid patches with visible edges.

## Motion grammar

Use global frame numbers. Changes of scale come from the size of hands in successive images. Leave actors, pages, flame and leaves to move within fixed frames. Use smoothstep t²(3−2t) with t clamped to [0,1] for the opening mask, portrait move and rule retraction. Only the text tint uses cubic ease-out. Cuts consume zero frames. The only deliberate arrests of action are still photographs. Avoid footage loops, fake slow motion, camera bob, crossfades through faces and speculative morphs.

The state change at f217 is a cut to the fist inside a stable line. At f847 the same device removes hands from the screen. Compare these two cuts together at phone size. The second should feel like a choice.
