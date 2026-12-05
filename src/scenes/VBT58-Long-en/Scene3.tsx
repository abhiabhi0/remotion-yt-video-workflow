// src/scenes/Scene3.tsx
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const COLORS = {
    bg: "#0F0E17",
    saffron: "#FF9933",
    gold: "#D4AF37",
    offWhite: "#F5F3EE",
};

const SHAPES = [
    { x: 1080, y: 310, sides: 6, r: 52 },
    { x: 1360, y: 400, sides: 4, r: 56 },
    { x: 1520, y: 630, sides: 5, r: 50 },
    { x: 1220, y: 770, sides: 3, r: 58 },
    { x: 930, y: 690, sides: 8, r: 46 },
];

const polyPoints = (sides: number, r: number) =>
    Array.from({ length: sides })
        .map((_, i) => {
            const a = (i / sides) * Math.PI * 2 - Math.PI / 2;
            return `${Math.cos(a) * r},${Math.sin(a) * r}`;
        })
        .join(" ");

export const Scene3: React.FC<{ durationInFrames: number; scene: any }> = ({
    durationInFrames,
}) => {
    const frame = useCurrentFrame();
    const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const fadeOut = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    const stepFrames = Math.max(40, Math.floor((durationInFrames * 0.72) / SHAPES.length));
    const activeIdx = Math.min(SHAPES.length - 1, Math.floor(frame / stepFrames));
    const target = SHAPES[activeIdx];
    const translucentProgress = interpolate(
        frame,
        [durationInFrames * 0.72, durationInFrames * 0.95],
        [1, 0.22],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
    );

    return (
        <AbsoluteFill style={{ opacity: fadeIn * fadeOut }}>
            <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
                {/* Saffron thread snapping to active polyhedron */}
                <path
                    d={`M 540,480 Q ${(540 + target.x) / 2},${(480 + target.y) / 2 - 70} ${target.x},${target.y}`}
                    fill="none"
                    stroke={COLORS.saffron}
                    strokeWidth={3}
                    strokeOpacity={0.9 * translucentProgress}
                />
                <circle cx={target.x} cy={target.y} r={9} fill={COLORS.saffron} opacity={translucentProgress} />

                {/* Constellation of golden polyhedrons */}
                {SHAPES.map((s, idx) => {
                    const isFadedOut = idx < activeIdx;
                    const baseOpacity = isFadedOut ? 0.14 : 0.92;
                    const rot = frame * (0.35 + idx * 0.1);
                    return (
                        <g
                            key={idx}
                            transform={`translate(${s.x}, ${s.y}) rotate(${rot})`}
                            opacity={baseOpacity * translucentProgress}
                        >
                            <polygon
                                points={polyPoints(s.sides, s.r)}
                                fill={COLORS.gold}
                                fillOpacity={0.14}
                                stroke={COLORS.gold}
                                strokeWidth={2.6}
                            />
                            <polygon
                                points={polyPoints(s.sides, s.r * 0.55)}
                                fill="none"
                                stroke={COLORS.offWhite}
                                strokeWidth={1.2}
                                strokeOpacity={0.5}
                            />
                        </g>
                    );
                })}

                {/* Meditating head silhouette on left */}
                <g transform="translate(460, 560)">
                    <circle cx={0} cy={-85} r={54} fill="#121020" stroke={COLORS.offWhite} strokeWidth={2.8} />
                    <path
                        d="M -42,-30 C -85,-10 -110,45 -116,130 L 116,130 C 110,45 85,-10 42,-30 Z"
                        fill="#121020"
                        stroke={COLORS.offWhite}
                        strokeWidth={2.8}
                    />
                    <circle cx={60} cy={-80} r={7} fill={COLORS.saffron} />
                </g>
            </svg>
        </AbsoluteFill>
    );
};