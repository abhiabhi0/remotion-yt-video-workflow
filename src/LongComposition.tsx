import { loadFont as loadAcme } from '@remotion/google-fonts/Acme';
import React, { useEffect, useMemo, useState } from 'react';
import {
    AbsoluteFill,
    Audio,
    Series,
    continueRender,
    delayRender,
    interpolate,
    spring,
    staticFile,
    useCurrentFrame,
    useVideoConfig,
    Interactive,
} from 'remotion';

import { Scene1 } from './scenes/VBT58-Long-en/Scene1';
import { Scene2 } from './scenes/VBT58-Long-en/Scene2';
import { Scene3 } from './scenes/VBT58-Long-en/Scene3';
import { Scene4 } from './scenes/VBT58-Long-en/Scene4';
import { Scene5 } from './scenes/VBT58-Long-en/Scene5';
import { Scene6 } from './scenes/VBT58-Long-en/Scene6';
import { Scene7 } from './scenes/VBT58-Long-en/Scene7';
import { Scene8 } from './scenes/VBT58-Long-en/Scene8';
import { Scene9 } from './scenes/VBT58-Long-en/Scene9';
import { Scene10 } from './scenes/VBT58-Long-en/Scene10';
import { Scene11 } from './scenes/VBT58-Long-en/Scene11';
import { Scene12 } from './scenes/VBT58-Long-en/Scene12';
import { Scene13 } from './scenes/VBT58-Long-en/Scene13';
import { Scene14 } from './scenes/VBT58-Long-en/Scene14';
import { Scene15 } from './scenes/VBT58-Long-en/Scene15';
import { Scene16 } from './scenes/VBT58-Long-en/Scene16';
import { Scene17 } from './scenes/VBT58-Long-en/Scene17';
import { Scene18 } from './scenes/VBT58-Long-en/Scene18';
import { Scene19 } from './scenes/VBT58-Long-en/Scene19';
import { Scene20 } from './scenes/VBT58-Long-en/Scene20';
import { Scene21 } from './scenes/VBT58-Long-en/Scene21';
import { Scene22 } from './scenes/VBT58-Long-en/Scene22';
import { Scene23 } from './scenes/VBT58-Long-en/Scene23';
import { Scene24 } from './scenes/VBT58-Long-en/Scene24';

// Remotion Studio generated Google Font loading
loadAcme('normal', {
    weights: ['400'],
    subsets: ['latin']
});

export interface LongSceneData {
    id: number;
    act?: string;
    type: 'hook' | 'book_quote' | 'metaphor' | 'practice' | 'takeaway' | string;
    estimatedDurationSec?: number;
    narration: string;
    onScreenHighlight: string;
    quoteText?: string | null;
    visualDescription?: string;
    animationCue?: string;
    sfxCue?: string;
    pacingNote?: string;
}

export interface LongScriptData {
    title: string;
    descriptionHook?: string;
    bookTitle: string;
    author?: string;
    targetDurationSec?: number;
    totalWordCount?: number;
    scenes: LongSceneData[];
}

export interface SceneComponentProps {
    durationInFrames: number;
    scene: LongSceneData;
}

export type LongCompositionProps = {
    script: LongScriptData;
    hasBgm?: boolean;
};

const SCENE_REGISTRY: Record<number, React.ComponentType<SceneComponentProps>> = {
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

const countWords = (text: string): number => {
    const trimmed = text.trim();
    if (!trimmed) return 1;
    return Math.max(1, trimmed.split(/\s+/).length);
};

/**
 * Distributes exact `totalFrames` across scenes proportionally by narration word count
 * using the largest-remainder method so sum(sceneFrames) === totalFrames with zero gaps.
 */
const allocateSceneFrames = (scenes: LongSceneData[], totalFrames: number): number[] => {
    if (scenes.length === 0) return [];
    if (totalFrames <= 0) return scenes.map(() => 1);

    const weights = scenes.map((s) => countWords(s.narration));
    const totalWeight = weights.reduce((acc, w) => acc + w, 0);

    const exactShares = weights.map((w) => (w / totalWeight) * totalFrames);
    const floored = exactShares.map((share) => Math.max(1, Math.floor(share)));

    let assigned = floored.reduce((acc, f) => acc + f, 0);
    const remainders = exactShares
        .map((share, index) => ({
            index,
            remainder: share - Math.floor(share),
        }))
        .sort((a, b) => b.remainder - a.remainder);

    let cursor = 0;
    while (assigned < totalFrames) {
        const targetIdx = remainders[cursor % remainders.length].index;
        floored[targetIdx] += 1;
        assigned += 1;
        cursor += 1;
    }

    while (assigned > totalFrames) {
        const widestIdx = floored.indexOf(Math.max(...floored));
        if (floored[widestIdx] <= 1) break;
        floored[widestIdx] -= 1;
        assigned -= 1;
    }

    return floored;
};

const SacredMandalaWatermark: React.FC<{ rotationDeg: number }> = ({ rotationDeg }) => {
    const petals = Array.from({ length: 12 }, (_, i) => i * 30);
    const outerTicks = Array.from({ length: 24 }, (_, i) => i * 15);

    return (
        <AbsoluteFill
            style={{
                justifyContent: 'center',
                alignItems: 'center',
                pointerEvents: 'none',
            }}
        >
            <svg
                width="1160"
                height="1160"
                viewBox="-580 -580 1160 1160"
                style={{
                    opacity: 0.05,
                    transform: `rotate(${rotationDeg}deg)`,
                }}
            >
                <circle cx="0" cy="0" r="540" fill="none" stroke="#D4AF37" strokeWidth="1.5" />
                <circle cx="0" cy="0" r="460" fill="none" stroke="#D4AF37" strokeWidth="1" strokeDasharray="6 10" />
                <circle cx="0" cy="0" r="340" fill="none" stroke="#D4AF37" strokeWidth="1.5" />
                <circle cx="0" cy="0" r="190" fill="none" stroke="#D4AF37" strokeWidth="1.2" />
                <circle cx="0" cy="0" r="24" fill="none" stroke="#D4AF37" strokeWidth="1.5" />

                {/* Interlocking Sacred Triangles (Sri Yantra inspired) */}
                <polygon
                    points="0,-340 294.4,170 -294.4,170"
                    fill="none"
                    stroke="#D4AF37"
                    strokeWidth="1.2"
                />
                <polygon
                    points="0,340 294.4,-170 -294.4,-170"
                    fill="none"
                    stroke="#D4AF37"
                    strokeWidth="1.2"
                />
                <polygon
                    points="0,-240 207.8,120 -207.8,120"
                    fill="none"
                    stroke="#D4AF37"
                    strokeWidth="1"
                />
                <polygon
                    points="0,240 207.8,-120 -207.8,-120"
                    fill="none"
                    stroke="#D4AF37"
                    strokeWidth="1"
                />

                {/* 12-Petal Lotus Ring */}
                {petals.map((angle) => (
                    <g key={`petal-${angle}`} transform={`rotate(${angle})`}>
                        <path
                            d="M 0,-340 Q 46,-405 0,-460 Q -46,-405 0,-340 Z"
                            fill="none"
                            stroke="#D4AF37"
                            strokeWidth="1.2"
                        />
                    </g>
                ))}

                {/* 24 Radial Rays */}
                {outerTicks.map((angle) => (
                    <line
                        key={`tick-${angle}`}
                        x1="0"
                        y1="-460"
                        x2="0"
                        y2="-540"
                        stroke="#D4AF37"
                        strokeWidth="1"
                        transform={`rotate(${angle})`}
                    />
                ))}
            </svg>
        </AbsoluteFill>
    );
};

const HighlightBadge: React.FC<{
    text: string;
    sceneDurationFrames: number;
}> = ({ text, sceneDurationFrames }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    if (!text) return null;

    const enterProgress = spring({
        frame,
        fps,
        config: { damping: 20, stiffness: 120, mass: 0.8 },
    });

    const fadeOutStart = Math.max(15, sceneDurationFrames - 15);
    const exitOpacity = interpolate(frame, [fadeOutStart, sceneDurationFrames], [1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    const translateY = interpolate(enterProgress, [0, 1], [-10, 0]);
    const opacity = enterProgress * exitOpacity;

    return (
        <div
            style={{
                position: 'absolute',
                top: 64,
                left: 80,
                zIndex: 20,
                opacity,
                transform: `translateY(${translateY}px)`,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 12,
                padding: '10px 22px',
                borderRadius: 999,
                backgroundColor: 'rgba(15, 14, 23, 0.78)',
                border: '1px solid rgba(212, 175, 55, 0.35)',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.35)',
                backdropFilter: 'blur(6px)',
            }}
        >
            <span
                style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    backgroundColor: '#FF9933',
                    boxShadow: '0 0 10px rgba(255, 153, 51, 0.7)',
                    flexShrink: 0,
                }}
            />
            <span
                style={{
                    color: '#D4AF37',
                    fontSize: 22,
                    fontWeight: 600,
                    letterSpacing: '0.04em',
                    fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                    lineHeight: 1.2,
                }}
            >
                {text}
            </span>
        </div>
    );
};

export const LongComposition: React.FC<LongCompositionProps> = ({ script, hasBgm }) => {
    const frame = useCurrentFrame();
    const { durationInFrames } = useVideoConfig();

    // Optional auto-detection for public/audio/bgm.mp3 if not passed via calculateMetadata
    const [detectedBgm, setDetectedBgm] = useState<boolean>(Boolean(hasBgm));

    useEffect(() => {
        if (typeof hasBgm === 'boolean') {
            setDetectedBgm(hasBgm);
            return;
        }

        const handle = delayRender('Checking optional public/audio/VBT58-Long-en/bgm.mp3');
        fetch(staticFile('audio/VBT58-Long-en/bgm.mp3'), { method: 'HEAD' })
            .then((res) => {
                setDetectedBgm(res.ok);
            })
            .catch(() => {
                setDetectedBgm(false);
            })
            .finally(() => {
                continueRender(handle);
            });
    }, [hasBgm]);

    const scenes = script?.scenes ?? [];

    const sceneFrameDurations = useMemo(
        () => allocateSceneFrames(scenes, durationInFrames),
        [scenes, durationInFrames]
    );

    // Slow continuous clockwise rotation (~1 full rotation every 4 minutes at 30fps)
    const mandalaRotation = (frame / 7200) * 360;

    // Top progress bar percentage
    const progressPercent =
        durationInFrames > 1
            ? Math.min(100, Math.max(0, (frame / (durationInFrames - 1)) * 100))
            : 0;

    return (
        <>
            <AbsoluteFill style={{ backgroundColor: '#0F0E17', overflow: 'hidden' }}>
                {/* Primary Voiceover Audio (100% Volume) */}
                <Audio src={staticFile('audio/VBT58-Long-en/voiceover.mp3')} volume={1} />
            
                {/* Optional Looping Ambient BGM (10% Volume) */}
                {detectedBgm ? (
                    <Audio src={staticFile('audio/VBT58-Long-en/bgm.mp3')} volume={0.1} loop />
                ) : null}
            
                {/* Background Sacred Geometry Watermark (5% Opacity) */}
                <SacredMandalaWatermark rotationDeg={mandalaRotation} />
            
                {/* Word-Count Weighted Scene Sequence */}
                <Series>
                    {scenes.map((scene, index) => {
                        const sceneFrames = sceneFrameDurations[index] ?? 1;
                        const SceneComponent = SCENE_REGISTRY[scene.id];
            
                        return (
                            <Series.Sequence key={scene.id} durationInFrames={sceneFrames}>
                                <AbsoluteFill>
                                    {SceneComponent ? (
                                        <SceneComponent durationInFrames={sceneFrames} scene={scene} />
                                    ) : null}
            
                                    <HighlightBadge
                                        text={scene.onScreenHighlight}
                                        sceneDurationFrames={sceneFrames}
                                    />
                                </AbsoluteFill>
                            </Series.Sequence>
                        );
                    })}
                </Series>
            
                {/* 4px Top-Edge Gold Progress Bar */}
                <div
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: 4,
                        backgroundColor: 'rgba(212, 175, 55, 0.15)',
                        zIndex: 50,
                    }}
                >
                    <div
                        style={{
                            width: `${progressPercent}%`,
                            height: '100%',
                            backgroundColor: '#D4AF37',
                        }}
                    />
                </div>
            </AbsoluteFill>
            <Interactive.Div
                name="Text"
                style={{
                    position: 'absolute',
                    translate: '1682.1px 961.7px',
                    fontFamily: 'Acme',
                    fontSize: 25,
                    color: '#6d2626'
                }}
            >atmanam.viddhi</Interactive.Div>
        </>
    );
};