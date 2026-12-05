export type SceneType =
    | 'hook'
    | 'pillar'
    | 'comparison'
    | 'architecture'
    | 'myth_buster'
    | 'takeaway';

export type SfxCue =
    | 'soft-whoosh'
    | 'tech-click'
    | 'subtle-chime'
    | 'alert-thud'
    | 'none';

export interface TechScene {
    id: number;
    act: string;
    type: SceneType;
    estimatedDurationSec: number;
    startSec?: number | string;
    narration: string;
    onScreenHighlight: string;
    calloutText: string | null;
    visualDescription: string;
    animationCue: string;
    sfxCue: SfxCue;
    pacingNote: string;
}

export interface TechScriptData {
    title: string;
    descriptionHook?: string;
    topic?: string;
    targetAudience?: string;
    targetDurationSec?: number;
    totalWordCount?: number;
    scenes: TechScene[];
}

export interface TechSceneProps {
    durationInFrames: number;
    scene: TechScene;
}

export const TECH_THEME = {
    colors: {
        bg: '#0B1120',
        surface: '#111827',
        border: '#1F2937',
        gridDot: 'rgba(148, 163, 184, 0.14)',
        go: '#00ADD8',
        win: '#10B981',
        tradeoff: '#F59E0B',
        danger: '#F43F5E',
        textPrimary: '#F8FAFC',
        textSecondary: '#94A3B8',
        mutedTrack: 'rgba(148, 163, 184, 0.2)',
    },
    fonts: {
        sans: "'Space Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        mono: "'JetBrains Mono', 'Fira Code', ui-monospace, SFMono-Regular, monospace",
    },
    springs: {
        snappy: { damping: 16, stiffness: 140, mass: 0.8 },
        impact: { damping: 12, stiffness: 220, mass: 0.6 },
        smooth: { damping: 22, stiffness: 90, mass: 1 },
    },
    layout: {
        width: 1920,
        height: 1080,
        safeX: 80,
        stageTop: 120,
        stageHeight: 780, // y: 120px -> 900px
        calloutTop: 905,
        calloutHeight: 105, // y: 905px -> 1010px (leaves bottom 60px+ clear for YouTube UI)
    },
} as const;

export const getAccentForSceneType = (type: SceneType): string => {
    switch (type) {
        case 'pillar':
        case 'architecture':
            return TECH_THEME.colors.go;
        case 'comparison':
            return TECH_THEME.colors.tradeoff;
        case 'hook':
        case 'myth_buster':
            return TECH_THEME.colors.danger;
        case 'takeaway':
            return TECH_THEME.colors.win;
        default:
            return TECH_THEME.colors.go;
    }
};

export const hexToRgba = (hex: string, alpha: number): string => {
    const clean = hex.replace('#', '');
    const r = parseInt(clean.substring(0, 2), 16);
    const g = parseInt(clean.substring(2, 4), 16);
    const b = parseInt(clean.substring(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

export const parseActNumber = (actLabel: string): number => {
    const match = actLabel.match(/Act\s*(\d+)/i);
    if (!match) {
        return 1;
    }
    const parsed = Number(match[1]);
    return Math.min(5, Math.max(1, Number.isNaN(parsed) ? 1 : parsed));
};

export const getBeatFrame = (
    beatSec: number,
    sceneStartSec: number,
    fps: number,
    durationInFrames: number
): number => {
    const raw = Math.round((beatSec - sceneStartSec) * fps);
    return Math.min(Math.max(0, durationInFrames - 15), Math.max(0, raw));
};