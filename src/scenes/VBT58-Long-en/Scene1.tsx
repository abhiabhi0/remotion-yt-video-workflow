// src/scenes/Scene1.tsx
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

const COLORS = {
    bg: "#0F0E17",
    saffron: "#FF9933",
    gold: "#D4AF37",
    offWhite: "#F5F3EE",
};

const RINGS = [150, 210, 275, 340];
const SPARKS = [
    { angle: 0.3, dist: 135, speed: 0.42, phase: 0.1 },
    { angle: 1.1, dist: 165, speed: 0.55, phase: 1.4 },
    { angle: 2.0, dist: 145, speed: 0.48, phase: 2.3 },
    { angle: 2.8, dist: 185, speed: 0.62, phase: 0.7 },
    { angle: 3.7, dist: 150, speed: 0.51, phase: 3.1 },
    { angle: 4.5, dist: 175, speed: 0.58, phase: 1.9 },
    { angle: 5.3, dist: 140, speed: 0.46, phase: 4.2 },
    { angle: 5.9, dist: 195, speed: 0.65, phase: 2.8 },
];
const CLOCKS = [
    { x: -330, y: -150, r: 34, speed: 0.18 },
    { x: 340, y: -130, r: 30, speed: -0.22 },
    { x: -300, y: 170, r: 28, speed: 0.25 },
    { x: 310, y: 180, r: 32, speed: -0.16 },
];

export const Scene1: React.FC<{ durationInFrames: number; scene: any }> = ({
    durationInFrames,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const fadeIn = interpolate(frame, [0, 15], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });
    const fadeOut = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });
    const entrance = spring({ frame, fps, config: { damping: 18, stiffness: 90 } });

    return (
        <AbsoluteFill style={{ opacity: fadeIn * fadeOut }}>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
                <g transform="translate(960, 560)">
                    {RINGS.map((r, i) => {
                        const dir = i % 2 === 0 ? 1 : -1;
                        const rot = frame * (1.4 + i * 0.45) * dir;
                        return (
                            <g key={r} transform={`rotate(${rot}) scale(${entrance})`}>
                                <circle
                                    cx={0}
                                    cy={0}
                                    r={r}
                                    fill="none"
                                    stroke={COLORS.gold}
                                    strokeWidth={i % 2 === 0 ? 2 : 1.5}
                                    strokeOpacity={0.55 - i * 0.08}
                                    strokeDasharray={i % 2 === 0 ? "24 14 6 14" : "10 12"}
                                />
                                <circle cx={r} cy={0} r={4.5} fill={COLORS.gold} opacity={0.85} />
                            </g>
                        );
                    })}

                    {CLOCKS.map((c, idx) => (
                        <g key={idx} transform={`translate(${c.x}, ${c.y}) scale(${entrance})`} opacity={0.8}>
                            <circle cx={0} cy={0} r={c.r} fill="#121020" stroke={COLORS.gold} strokeWidth={2} />
                            <line
                                x1={0}
                                y1={0}
                                x2={Math.cos(frame * c.speed) * (c.r * 0.68)}
                                y2={Math.sin(frame * c.speed) * (c.r * 0.68)}
                                stroke={COLORS.offWhite}
                                strokeWidth={2}
                                strokeLinecap="round"
                            />
                            <line
                                x1={0}
                                y1={0}
                                x2={Math.cos(frame * c.speed * 0.25) * (c.r * 0.45)}
                                y2={Math.sin(frame * c.speed * 0.25) * (c.r * 0.45)}
                                stroke={COLORS.gold}
                                strokeWidth={2.5}
                                strokeLinecap="round"
                            />
                        </g>
                    ))}

                    {SPARKS.map((s, idx) => {
                        const flicker = Math.max(0, Math.sin(frame * s.speed + s.phase));
                        const sx = Math.cos(s.angle + frame * 0.015) * s.dist;
                        const sy = -70 + Math.sin(s.angle + frame * 0.015) * (s.dist * 0.72);
                        return (
                            <g key={idx} transform={`translate(${sx}, ${sy})`} opacity={flicker}>
                                <path
                                    d="M 0,-12 L 3,-3 L 12,0 L 3,3 L 0,12 L -3,3 L -12,0 L -3,-3 Z"
                                    fill={COLORS.saffron}
                                />
                            </g>
                        );
                    })}

                    <g transform={`scale(${0.92 + entrance * 0.08})`}>
                        <circle cx={0} cy={-95} r={30} fill="#121020" stroke={COLORS.offWhite} strokeWidth={2.5} />
                        <path
                            d="M -22,-65 C -52,-56 -74,-22 -80,26 L -102,84 C -126,94 -134,118 -118,134 C -100,148 -46,146 0,146 C 46,146 100,148 118,134 C 134,118 126,94 102,84 L 80,26 C 74,-22 52,-56 22,-65 Z"
                            fill="#121020"
                            stroke={COLORS.offWhite}
                            strokeWidth={2.6}
                            strokeLinejoin="round"
                        />
                    </g>
                </g>
            </svg>
        </AbsoluteFill>
    );
};