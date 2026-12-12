import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import {
  CameraStage,
  ChiaroscuroBackdrop,
  PhilosophicalTitle,
  SafeVisualStage,
  SubtleEmberMotes,
  ThoughtRibbon,
  useAudioSync,
  useSceneEnvelope,
} from "./Shared";
import type { SceneComponentProps } from "./Shared";
import { CLAMP, COLORS, DEVANAGARI_FONT_FAMILY } from "./constants";

/**
 * SCENE 08 (Scene H) — PAST AND FUTURE THOUGHTS (52.00s -> 67.25s, 3 beats)
 * "मान लीजिए एक विचार आपके मन से गया... अब दूसरा विचार आने से ठीक पहले, मन को वहीं रोक लीजिए।
 *  अब एक तरफ बीता हुआ विचार है, और दूसरी तरफ वो विचार जो अभी आया ही नहीं।
 *  इस बीच के शांत खालीपन में मन को टिका दीजिए।"
 */
export const Scene08: React.FC<SceneComponentProps> = ({
  durationInFrames,
  sceneStartSec,
}) => {
  const envelope = useSceneEnvelope(durationInFrames, 8, 9);
  const { timeSec, progressBetween } = useAudioSync(sceneStartSec);

  // Beat H1 (52.00 -> 58.60s): Past thought recedes left, gate halts incoming thought
  const pastFade = progressBetween(53.3, 55.2, Easing.inOut(Easing.sin));
  const haltFuture = progressBetween(56.6, 58.1, Easing.out(Easing.cubic));

  // Beat H2 (58.60 -> 63.80s): Highlight Left ("बीता विचार") then Right ("अगला विचार")
  const leftLabelIn = progressBetween(59.4, 60.4, Easing.out(Easing.cubic));
  const rightLabelIn = progressBetween(61.8, 62.9, Easing.out(Easing.cubic));

  // Beat H3 (63.80 -> 67.25s): Center expands & illuminates ("शांत अंतराल")
  const centerFocus = progressBetween(63.85, 65.3, Easing.inOut(Easing.cubic));

  const pastWaveOpacity = interpolate(pastFade, [0, 1], [0.88, 0.36], CLAMP) *
    (1 - 0.35 * centerFocus);
  const futureWaveOpacity = interpolate(haltFuture, [0, 1], [0.42, 0.28], CLAMP) *
    (1 - 0.35 * centerFocus);
  const wavePhase = Math.sin(timeSec * 1.4) * 10;

  return (
    <AbsoluteFill style={{ opacity: envelope }}>
      <CameraStage
        durationInFrames={durationInFrames}
        startScale={1.0}
        endScale={1.06}
        origin="50% 50%"
      >
        <ChiaroscuroBackdrop
          lampOpacity={0.22 + 0.16 * centerFocus}
          lampX="50%"
          lampY="50%"
          beamOpacity={0.06 + 0.08 * centerFocus}
          darkness={0.86}
        />
      </CameraStage>

      <SafeVisualStage>
        {/* Subtle left ember remnants of past thought */}
        <SubtleEmberMotes
          count={7}
          seed="s08-past"
          cx={145}
          cy={470}
          spreadX={75}
          spreadY={75}
          opacity={0.42 * (1 - 0.4 * centerFocus)}
        />

        {/* LEFT: Fading Past Thought */}
        <g opacity={pastWaveOpacity}>
          <ThoughtRibbon
            d={`M 24 ${470 + wavePhase} C 82 ${422 - wavePhase}, 168 ${518 + wavePhase}, 256 470`}
            strokeWidth={3.2}
            color={COLORS.copper}
            glowColor={COLORS.copper}
          />
          <ThoughtRibbon
            d={`M 48 ${492 - wavePhase * 0.5} C 102 ${458 + wavePhase}, 178 ${504 - wavePhase}, 246 478`}
            strokeWidth={1.6}
            color={COLORS.sandstone}
            glowColor={COLORS.copper}
            opacity={0.65}
          />
        </g>

        {/* CENTER: Profound Empty Space ("शांत अंतराल") */}
        <g>
          {/* Quiet vertical threshold lines */}
          <line
            x1={290}
            y1={330}
            x2={290}
            y2={610}
            stroke={COLORS.gold}
            strokeWidth={1.5}
            strokeOpacity={0.35 + 0.5 * centerFocus}
          />
          <line
            x1={560}
            y1={330}
            x2={560}
            y2={610}
            stroke={COLORS.gold}
            strokeWidth={1.5}
            strokeOpacity={0.35 + 0.5 * centerFocus}
          />
          {/* Smooth radial inner aura when center is highlighted */}
          <defs>
            <radialGradient id="gap-center-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={COLORS.amber} stopOpacity={0.06 + 0.16 * centerFocus} />
              <stop offset="65%" stopColor={COLORS.gold} stopOpacity={0.02 + 0.06 * centerFocus} />
              <stop offset="100%" stopColor={COLORS.amber} stopOpacity={0} />
            </radialGradient>
          </defs>
          <circle
            cx={425}
            cy={470}
            r={138}
            fill="url(#gap-center-glow)"
          />
        </g>

        {/* RIGHT: Latent Future Thought (dashed, unmaterialized) */}
        <g opacity={futureWaveOpacity}>
          <ThoughtRibbon
            d={`M 594 470 C 682 ${422 + wavePhase}, 768 ${518 - wavePhase}, 826 ${470 - wavePhase}`}
            strokeWidth={2.6}
            color={COLORS.parchment}
            glowColor={COLORS.gold}
            dashArray="8 10"
            dashOffset={-timeSec * 12}
          />
          {/* Gentle arrest vertical tick */}
          <line
            x1={586}
            y1={432}
            x2={586}
            y2={508}
            stroke={COLORS.amber}
            strokeWidth={2}
            strokeOpacity={0.65 * haltFuture}
          />
        </g>
      </SafeVisualStage>

      {/* Mobile-readable 3-column conceptual diagram labels inside SafeVisualStage */}
      <div
        style={{
          position: "absolute",
          top: 790,
          left: 80,
          width: 850,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          padding: "0 18px",
          pointerEvents: "none",
        }}
      >
        {/* Left label */}
        <div
          style={{
            width: 225,
            textAlign: "center",
            opacity: leftLabelIn * (1 - 0.35 * centerFocus),
          }}
        >
          <div
            style={{
              fontFamily: DEVANAGARI_FONT_FAMILY,
              fontSize: 32,
              fontWeight: 700,
              color: COLORS.sandstone,
            }}
          >
            बीता विचार
          </div>
          <div
            style={{
              marginTop: 4,
              fontFamily: DEVANAGARI_FONT_FAMILY,
              fontSize: 20,
              color: COLORS.parchment,
              opacity: 0.72,
            }}
          >
            जो विलीन हो गया
          </div>
        </div>

        {/* Center label */}
        <div
          style={{
            width: 280,
            textAlign: "center",
            opacity: 0.35 + 0.65 * centerFocus,
            transform: `scale(${interpolate(centerFocus, [0, 1], [0.95, 1.04], CLAMP)})`,
          }}
        >
          <div
            style={{
              fontFamily: DEVANAGARI_FONT_FAMILY,
              fontSize: 36,
              fontWeight: 700,
              color: COLORS.gold,
              textShadow: "0 0 18px rgba(198, 161, 91, 0.35)",
            }}
          >
            शांत अंतराल
          </div>
          <div
            style={{
              marginTop: 4,
              fontFamily: DEVANAGARI_FONT_FAMILY,
              fontSize: 21,
              color: COLORS.ivory,
              opacity: 0.9,
            }}
          >
            यहाँ मन को टिकाएँ
          </div>
        </div>

        {/* Right label */}
        <div
          style={{
            width: 225,
            textAlign: "center",
            opacity: rightLabelIn * (1 - 0.35 * centerFocus),
          }}
        >
          <div
            style={{
              fontFamily: DEVANAGARI_FONT_FAMILY,
              fontSize: 32,
              fontWeight: 700,
              color: COLORS.parchment,
            }}
          >
            अगला विचार
          </div>
          <div
            style={{
              marginTop: 4,
              fontFamily: DEVANAGARI_FONT_FAMILY,
              fontSize: 20,
              color: COLORS.parchment,
              opacity: 0.72,
            }}
          >
            जो अभी आया नहीं
          </div>
        </div>
      </div>

      <PhilosophicalTitle
        text="दोनों के बीच ठहराव"
        top={236}
        fontSize={48}
        color={COLORS.ivory}
        opacity={progressBetween(52.2, 53.0, Easing.out(Easing.cubic))}
      />
    </AbsoluteFill>
  );
};
