// src/scenes/Scene2.tsx
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const COLORS = {
    bg: "#0F0E17",
    saffron: "#FF9933",
    gold: "#D4AF37",
    offWhite: "#F5F3EE",
};

const STEP_COUNT = 18;
const STEP_W = 86;
const STEP_H = 38;

export const Scene2: React.FC<{ durationInFrames: number; scene: any }> = ({
    durationInFrames,
}) => {
    const frame = useCurrentFrame();
    const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const fadeOut = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    const cycle = (frame * 0.04) % 1;
    const panY = interpolate(frame, [0, durationInFrames], [20, -45]);
    const glowPulse = 1 + 0.08 * Math.sin(frame * 0.08);

    return (
        <AbsoluteFill style={{ opacity: fadeIn * fadeOut }}>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
                <defs>
                    <radialGradient id="s2-horizon-glow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor={COLORS.saffron} stopOpacity="0.65" />
                        <stop offset="55%" stopColor={COLORS.saffron} stopOpacity="0.16" />
                        <stop offset="100%" stopColor={COLORS.bg} stopOpacity="0" />
                    </radialGradient>
                    <clipPath id="s2-frame-clip">
                        <rect x={160} y={160} width={1600} height={800} rx={12} />
                    </clipPath>
                </defs>

                <g clipPath="url(#s2-frame-clip)">
                    <circle cx={1480} cy={270} r={240 * glowPulse} fill="url(#s2-horizon-glow)" />
                    <line x1={180} y1={310} x2={1740} y2={310} stroke={COLORS.saffron} strokeWidth={2} strokeOpacity={0.55} />
                    <circle cx={1480} cy={310} r={44} fill="none" stroke={COLORS.saffron} strokeWidth={2.5} opacity={0.85} />

                    <g transform={`translate(0, ${panY})`}>
                        {Array.from({ length: STEP_COUNT }).map((_, i) => {
                            const idx = i - cycle;
                            const x = 320 + idx * 68;
                            const y = 890 - idx * STEP_H;
                            const opacity = interpolate(idx, [-0.5, 1.5, 13, 16.5], [0, 0.9, 0.9, 0], {
                                extrapolateLeft: "clamp",
                                extrapolateRight: "clamp",
                            });
                            return (
                                <g key={i} opacity={opacity}>
                                    <rect
                                        x={x}
                                        y={y}
                                        width={STEP_W}
                                        height={STEP_H}
                                        fill="#141222"
                                        stroke={COLORS.gold}
                                        strokeWidth={2}
                                    />
                                    <line x1={x} y1={y} x2={x + STEP_W} y2={y} stroke={COLORS.offWhite} strokeWidth={1.5} opacity={0.45} />
                                </g>
                            );
                        })}

                        {/* Climbing silhouette */}
                        {(() => {
                            const figStep = 5.2;
                            const fx = 320 + figStep * 68 + 38;
                            const fy = 890 - figStep * STEP_H;
                            const stride = Math.sin(frame * 0.25) * 10;
                            return (
                                <g transform={`translate(${fx}, ${fy})`}>
                                    <circle cx={0} cy={-92} r={16} fill="#121020" stroke={COLORS.offWhite} strokeWidth={2.2} />
                                    <path
                                        d={`M -6,-74 L 6,-74 L 12,-32 L -10,-32 Z`}
                                        fill="#121020"
                                        stroke={COLORS.offWhite}
                                        strokeWidth={2.2}
                                    />
                                    <line x1={-4} y1={-32} x2={-14 - stride} y2={0} stroke={COLORS.offWhite} strokeWidth={4} strokeLinecap="round" />
                                    <line x1={4} y1={-32} x2={18 + stride} y2={-18} stroke={COLORS.offWhite} strokeWidth={4} strokeLinecap="round" />
                                </g>
                            );
                        })()}
                    </g>
                </g>
            </svg>
        </AbsoluteFill>
    );
};