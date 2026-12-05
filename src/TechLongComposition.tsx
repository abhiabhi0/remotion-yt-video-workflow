import React, { useMemo } from 'react';
import {
    AbsoluteFill,
    Audio,
    Series,
    interpolate,
    spring,
    staticFile,
    useCurrentFrame,
    useVideoConfig,
} from 'remotion';
import {
    TECH_THEME,
    TechScene,
    TechSceneProps,
    TechScriptData,
    getAccentForSceneType,
    hexToRgba,
    parseActNumber,
} from './design/techTheme';

import { Scene1 } from './scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene1';
import { Scene2 } from './scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene2';
import { Scene3 } from './scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene3';
import { Scene4 } from './scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene4';
import { Scene5 } from './scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene5';
import { Scene6 } from './scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene6';
import { Scene7 } from './scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene7';
import { Scene8 } from './scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene8';
import { Scene9 } from './scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene9';
import { Scene10 } from './scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene10';
import { Scene11 } from './scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene11';
import { Scene12 } from './scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene12';
import { Scene13 } from './scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene13';
import { Scene14 } from './scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene14';
import { Scene15 } from './scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene15';
import { Scene16 } from './scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene16';
import { Scene17 } from './scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene17';
import { Scene18 } from './scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene18';
import { Scene19 } from './scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene19';
import { Scene20 } from './scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene20';
import { Scene21 } from './scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene21';
import { Scene22 } from './scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene22';
import { Scene23 } from './scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene23';
import { Scene24 } from './scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene24';

export type TechLongCompositionProps = {
    script: TechScriptData;
    hasBgm: boolean;
    enableBgm?: boolean;
};

interface TimedScene {
    scene: TechScene;
    actNumber: number;
    startFrame: number;
    durationInFrames: number;
    endFrame: number;
}

interface ActSpan {
    actNumber: number;
    startFrame: number;
    endFrame: number;
}

const TOTAL_ACTS = 5;
const VIDEO_SLUG = 'PC-2026-12-05-WhyGoBetterThanOtherLang';
const VOICEOVER_PATH = `audio/${VIDEO_SLUG}/voiceover.mp3`;
const BGM_PATH = `audio/${VIDEO_SLUG}/bgm.mp3`;

const SCENE_REGISTRY: Record<number, React.FC<TechSceneProps>> = {
    1: Scene1,
    2: Scene2,
    3: Scene3,
    4: Scene4,
    5: Scene5,
    6: Scene6,
    7: Scene7,
    8: Scene8,
    9: Scene9,
    10: Scene10,
    11: Scene11,
    12: Scene12,
    13: Scene13,
    14: Scene14,
    15: Scene15,
    16: Scene16,
    17: Scene17,
    18: Scene18,
    19: Scene19,
    20: Scene20,
    21: Scene21,
    22: Scene22,
    23: Scene23,
    24: Scene24,
};

const SPOKEN_EXPANSIONS: Array<[RegExp, string]> = [
    [/\bCI\/CD\b/gi, 'see eye see dee'],
    [/\bgRPC\b/g, 'gee are pee see'],
    [/\bHTTP\b/g, 'aitch tee tee pee'],
    [/\bJSON\b/g, 'jay son'],
    [/\bJVM\b/g, 'jay vee em'],
    [/\bJIT\b/g, 'jay eye tee'],
    [/\bDVR\b/g, 'dee vee are'],
    [/\bOS\b/g, 'oh ess'],
    [/\bI\/O\b/g, 'eye oh'],
    [/\bAI\b/g, 'ay eye'],
    [/\bC\+\+/g, 'see plus plus'],
    [/\bNode\.js\b/gi, 'node jay ess'],
    [/\bgofmt\b/g, 'go format'],
];

const FallbackScene: React.FC<TechSceneProps> = ({ scene }) => {
    const accent = getAccentForSceneType(scene.type);
    return (
        <AbsoluteFill
            style={{
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: TECH_THEME.fonts.mono,
                color: TECH_THEME.colors.textSecondary,
                fontSize: 28,
            }}
        >
            <div
                style={{
                    padding: '24px 36px',
                    borderRadius: 16,
                    backgroundColor: TECH_THEME.colors.surface,
                    border: `1px solid ${hexToRgba(accent, 0.5)}`,
                }}
            >
                Missing component for Scene {scene.id} ({scene.onScreenHighlight})
            </div>
        </AbsoluteFill>
    );
};

/**
 * Estimates real spoken duration by expanding tech acronyms, counting spoken
 * alphanumeric characters, and adding weights for natural punctuation pauses.
 */
const estimateSpokenWeight = (text: string): number => {
    let expanded = text.trim();
    if (!expanded) return 1;

    for (const [pattern, spoken] of SPOKEN_EXPANSIONS) {
        expanded = expanded.replace(pattern, spoken);
    }

    const longPauses = (expanded.match(/[.!?—:]/g) ?? []).length * 11;
    const shortPauses = (expanded.match(/[,;]/g) ?? []).length * 5;
    const spokenChars = expanded.replace(/[^a-zA-Z0-9]/g, '').length;

    return Math.max(1, spokenChars + longPauses + shortPauses);
};

/**
 * Distributes exact `totalFrames` across scenes using the largest-remainder
 * method weighted by spoken characters and punctuation pauses (zero gaps).
 */
const buildWordWeightedTimeline = (
    scenes: TechScene[],
    totalFrames: number
): TimedScene[] => {
    if (scenes.length === 0 || totalFrames <= 0) {
        return [];
    }

    const weights = scenes.map((s) => estimateSpokenWeight(s.narration));
    const totalWeight = weights.reduce((sum, w) => sum + w, 0);

    const exactShares = weights.map((w) => (w / totalWeight) * totalFrames);
    const durations = exactShares.map((share) => Math.max(1, Math.floor(share)));

    let assigned = durations.reduce((sum, d) => sum + d, 0);
    const remainders = exactShares
        .map((share, index) => ({
            index,
            remainder: share - Math.floor(share),
        }))
        .sort((a, b) => b.remainder - a.remainder);

    let remCursor = 0;
    while (assigned < totalFrames) {
        const targetIdx = remainders[remCursor % remainders.length].index;
        durations[targetIdx] += 1;
        assigned += 1;
        remCursor += 1;
    }

    while (assigned > totalFrames) {
        const widestIdx = durations.indexOf(Math.max(...durations));
        if (durations[widestIdx] <= 1) break;
        durations[widestIdx] -= 1;
        assigned -= 1;
    }

    let cursor = 0;
    return scenes.map((scene, idx) => {
        const durationInFrames = durations[idx];
        const startFrame = cursor;
        const endFrame = cursor + durationInFrames;
        cursor = endFrame;

        return {
            scene,
            actNumber: parseActNumber(scene.act),
            startFrame,
            durationInFrames,
            endFrame,
        };
    });
};

const buildTimeline = (
    scenes: TechScene[],
    totalFrames: number,
    fps: number
): TimedScene[] => {
    if (scenes.length === 0 || totalFrames <= 0) {
        return [];
    }

    const allHaveStartSec = scenes.every(
        (s) => s.startSec !== undefined && s.startSec !== null && !Number.isNaN(Number(s.startSec))
    );

    if (!allHaveStartSec) {
        return buildWordWeightedTimeline(scenes, totalFrames);
    }

    const startFrames: number[] = [];
    for (let i = 0; i < scenes.length; i++) {
        if (i === 0) {
            startFrames.push(0);
        } else {
            const rawFrame = Math.round(Number(scenes[i].startSec) * fps) - 6;
            const minFrame = startFrames[i - 1] + 1;
            const maxFrame = totalFrames - (scenes.length - i);
            startFrames.push(Math.max(minFrame, Math.min(maxFrame, rawFrame)));
        }
    }

    return scenes.map((scene, idx) => {
        const startFrame = startFrames[idx];
        const endFrame = idx < scenes.length - 1 ? startFrames[idx + 1] : totalFrames;
        const durationInFrames = Math.max(1, endFrame - startFrame);

        return {
            scene,
            actNumber: parseActNumber(scene.act),
            startFrame,
            durationInFrames,
            endFrame,
        };
    });
};

const buildActSpans = (timeline: TimedScene[]): Record<number, ActSpan> => {
    const spans: Record<number, ActSpan> = {};

    for (const item of timeline) {
        const existing = spans[item.actNumber];
        if (!existing) {
            spans[item.actNumber] = {
                actNumber: item.actNumber,
                startFrame: item.startFrame,
                endFrame: item.endFrame,
            };
        } else {
            existing.startFrame = Math.min(existing.startFrame, item.startFrame);
            existing.endFrame = Math.max(existing.endFrame, item.endFrame);
        }
    }

    return spans;
};

export const TechLongComposition: React.FC<TechLongCompositionProps> = ({
    script,
    hasBgm,
    enableBgm = true,
}) => {
    const frame = useCurrentFrame();
    const { fps, durationInFrames } = useVideoConfig();

    const timeline = useMemo(
        () => buildTimeline(script.scenes, durationInFrames, fps),
        [script.scenes, durationInFrames, fps]
    );

    const actSpans = useMemo(() => buildActSpans(timeline), [timeline]);

    const activeItem = useMemo(() => {
        if (timeline.length === 0) {
            return null;
        }
        return (
            timeline.find((item) => frame >= item.startFrame && frame < item.endFrame) ??
            timeline[timeline.length - 1]
        );
    }, [timeline, frame]);

    const accentColor = activeItem
        ? getAccentForSceneType(activeItem.scene.type)
        : TECH_THEME.colors.go;

    const localFrame = activeItem ? Math.max(0, frame - activeItem.startFrame) : 0;
    const masterProgress = Math.min(
        1,
        Math.max(0, frame / Math.max(1, durationInFrames - 1))
    );

    const pulseOpacity = 0.55 + 0.45 * Math.sin((frame / fps) * Math.PI * 2.2);
    const pulseScale = 0.92 + 0.16 * Math.sin((frame / fps) * Math.PI * 2.2);

    const badgeSpring = spring({
        frame: localFrame,
        fps,
        config: TECH_THEME.springs.snappy,
    });

    const calloutSpring = spring({
        frame: localFrame,
        fps,
        config: TECH_THEME.springs.snappy,
    });

    const calloutExitOpacity = activeItem
        ? interpolate(
            localFrame,
            [Math.max(0, activeItem.durationInFrames - 10), activeItem.durationInFrames],
            [1, 0],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
        )
        : 1;

    const calloutText = activeItem?.scene.calloutText ?? null;
    const isLongCallout = (calloutText?.length ?? 0) > 88;
    const isMonoCallout =
        Boolean(calloutText) &&
        (calloutText!.includes('|') ||
            calloutText!.includes('gofmt') ||
            calloutText!.includes('go test') ||
            calloutText!.startsWith('MYTH:'));

    return (
        <AbsoluteFill
            style={{
                backgroundColor: TECH_THEME.colors.bg,
                fontFamily: TECH_THEME.fonts.sans,
                color: TECH_THEME.colors.textPrimary,
                overflow: 'hidden',
            }}
        >
            {/* Audio Tracks */}
            <Audio src={staticFile(VOICEOVER_PATH)} volume={1} />
            {hasBgm && enableBgm ? (
                <Audio src={staticFile(BGM_PATH)} volume={0.08} loop />
            ) : null}

            {/* Technical 32px Dot-Grid Layer */}
            <AbsoluteFill
                style={{
                    backgroundImage: `radial-gradient(circle, ${TECH_THEME.colors.gridDot} 1.5px, transparent 1.5px)`,
                    backgroundSize: '32px 32px',
                    backgroundPosition: '16px 16px',
                    pointerEvents: 'none',
                }}
            />

            {/* Subtle Top Ambient Radial Glow */}
            <AbsoluteFill
                style={{
                    background: `radial-gradient(ellipse 68% 36% at 50% -6%, ${hexToRgba(
                        accentColor,
                        0.16
                    )} 0%, ${hexToRgba(accentColor, 0.04)} 48%, rgba(11, 17, 32, 0) 78%)`,
                    pointerEvents: 'none',
                }}
            />

            {/* Center Stage Safe Zone (y: 120px -> 900px) */}
            <div
                style={{
                    position: 'absolute',
                    top: TECH_THEME.layout.stageTop,
                    left: 0,
                    width: TECH_THEME.layout.width,
                    height: TECH_THEME.layout.stageHeight,
                    overflow: 'hidden',
                }}
            >
                <Series>
                    {timeline.map((item) => {
                        const SceneComponent = SCENE_REGISTRY[item.scene.id] ?? FallbackScene;
                        return (
                            <Series.Sequence
                                key={item.scene.id}
                                durationInFrames={item.durationInFrames}
                                style={{
                                    translate: '-13px 0px'
                                }}
                            >
                                <SceneComponent durationInFrames={item.durationInFrames} scene={item.scene} />
                            </Series.Sequence>
                        );
                    })}
                </Series>
            </div>

            {/* Top Edge 3px Master Progress Bar */}
            <div
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: 3,
                    backgroundColor: 'rgba(148, 163, 184, 0.14)',
                    pointerEvents: 'none',
                }}
            >
                <div
                    style={{
                        height: '100%',
                        width: `${masterProgress * 100}%`,
                        backgroundColor: TECH_THEME.colors.go,
                        boxShadow: `0 0 10px ${hexToRgba(TECH_THEME.colors.go, 0.55)}`,
                    }}
                />
            </div>

            {/* Top HUD Safe Zone (y: 44px -> 108px) */}
            <div
                style={{
                    position: 'absolute',
                    top: 44,
                    left: TECH_THEME.layout.safeX,
                    right: TECH_THEME.layout.safeX,
                    height: 64,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    pointerEvents: 'none',
                }}
            >
                {/* Top-Left: Dynamic Semantic Highlight Pill */}
                {activeItem ? (
                    <div
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 14,
                            padding: '12px 22px',
                            borderRadius: 999,
                            backgroundColor: TECH_THEME.colors.surface,
                            border: `1px solid ${hexToRgba(accentColor, 0.55)}`,
                            boxShadow: `0 6px 20px rgba(0, 0, 0, 0.35), 0 0 0 1px ${hexToRgba(
                                accentColor,
                                0.12
                            )}`,
                            transform: `translateY(${interpolate(badgeSpring, [0, 1], [-8, 0])}px)`,
                            opacity: interpolate(badgeSpring, [0, 1], [0.4, 1]),
                        }}
                    >
                        <span
                            style={{
                                width: 10,
                                height: 10,
                                borderRadius: '50%',
                                backgroundColor: accentColor,
                                opacity: pulseOpacity,
                                transform: `scale(${pulseScale})`,
                                boxShadow: `0 0 8px ${hexToRgba(accentColor, 0.8)}`,
                            }}
                        />
                        <span
                            style={{
                                fontFamily: TECH_THEME.fonts.sans,
                                fontWeight: 700,
                                fontSize: 20,
                                letterSpacing: '0.12em',
                                textTransform: 'uppercase',
                                color: TECH_THEME.colors.textPrimary,
                                lineHeight: 1,
                            }}
                        >
                            {activeItem.scene.onScreenHighlight}
                        </span>
                    </div>
                ) : (
                    <div />
                )}

                {/* Top-Right: 5-Act Segmented Progress Indicator */}
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 16,
                        padding: '12px 20px',
                        borderRadius: 999,
                        backgroundColor: TECH_THEME.colors.surface,
                        border: `1px solid ${TECH_THEME.colors.border}`,
                    }}
                >
                    <span
                        style={{
                            fontFamily: TECH_THEME.fonts.mono,
                            fontSize: 16,
                            fontWeight: 600,
                            letterSpacing: '0.08em',
                            color: TECH_THEME.colors.textSecondary,
                        }}
                    >
                        ACT {activeItem?.actNumber ?? 1}/{TOTAL_ACTS}
                    </span>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        {Array.from({ length: TOTAL_ACTS }, (_, idx) => {
                            const actNum = idx + 1;
                            const currentAct = activeItem?.actNumber ?? 1;
                            const span = actSpans[actNum];

                            let fillRatio = 0;
                            if (actNum < currentAct) {
                                fillRatio = 1;
                            } else if (actNum === currentAct && span) {
                                const spanLength = Math.max(1, span.endFrame - span.startFrame);
                                fillRatio = Math.min(
                                    1,
                                    Math.max(0, (frame - span.startFrame) / spanLength)
                                );
                            }

                            const isCompleted = actNum < currentAct;
                            const isActive = actNum === currentAct;

                            return (
                                <div
                                    key={actNum}
                                    style={{
                                        width: isActive ? 54 : 38,
                                        height: 8,
                                        borderRadius: 999,
                                        backgroundColor: TECH_THEME.colors.mutedTrack,
                                        overflow: 'hidden',
                                    }}
                                >
                                    <div
                                        style={{
                                            width: `${fillRatio * 100}%`,
                                            height: '100%',
                                            borderRadius: 999,
                                            backgroundColor: isCompleted
                                                ? TECH_THEME.colors.go
                                                : isActive
                                                    ? accentColor
                                                    : 'transparent',
                                        }}
                                    />
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Bottom Callout Anchor (y: 905px -> 1010px) */}
            {calloutText ? (
                <div
                    style={{
                        position: 'absolute',
                        top: TECH_THEME.layout.calloutTop,
                        left: TECH_THEME.layout.safeX,
                        right: TECH_THEME.layout.safeX,
                        height: TECH_THEME.layout.calloutHeight,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        pointerEvents: 'none',
                    }}
                >
                    <div
                        style={{
                            maxWidth: 1560,
                            padding: isLongCallout ? '14px 32px' : '16px 34px',
                            borderRadius: 16,
                            backgroundColor: TECH_THEME.colors.surface,
                            border: `1px solid ${hexToRgba(accentColor, 0.7)}`,
                            boxShadow: `0 10px 28px rgba(0, 0, 0, 0.45), 0 0 0 1px ${hexToRgba(
                                accentColor,
                                0.14
                            )}`,
                            fontFamily: isMonoCallout
                                ? TECH_THEME.fonts.mono
                                : TECH_THEME.fonts.sans,
                            fontWeight: isMonoCallout ? 500 : 600,
                            fontSize: isLongCallout ? 22 : 26,
                            lineHeight: 1.32,
                            textAlign: 'center',
                            color: TECH_THEME.colors.textPrimary,
                            transform: `translateY(${interpolate(calloutSpring, [0, 1], [18, 0])}px) scale(${interpolate(
                                calloutSpring,
                                [0, 1],
                                [0.97, 1]
                            )})`,
                            opacity: calloutSpring * calloutExitOpacity,
                        }}
                    >
                        {calloutText}
                    </div>
                </div>
            ) : null}
        </AbsoluteFill>
    );
};