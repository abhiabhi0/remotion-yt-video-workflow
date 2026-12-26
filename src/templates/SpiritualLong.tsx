import React from 'react';
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import type { TemplateVideoProps } from '../types/project';

interface BaseTemplateProps extends TemplateVideoProps {
  readonly backgroundColor: string;
  readonly accentColor: string;
  readonly textColor: string;
  readonly badgeLabel: string;
}

const BaseTemplate: React.FC<BaseTemplateProps> = ({
  config,
  voiceoverSrc,
  bgmSrc,
  captions,
  backgroundColor,
  accentColor,
  textColor,
  badgeLabel,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;
  const activeCaption = captions?.find((c) => sec >= c.start && sec <= c.end);

  return (
    <AbsoluteFill
      style={{
        backgroundColor,
        color: textColor,
        fontFamily: 'system-ui, -apple-system, sans-serif',
        justifyContent: 'center',
        alignItems: 'center',
        padding: config.format === 'short' ? 72 : 120,
      }}
    >
      {voiceoverSrc ? <Audio src={staticFile(voiceoverSrc)} /> : null}
      {bgmSrc ? <Audio src={staticFile(bgmSrc)} volume={0.08} loop /> : null}
      <div
        style={{
          border: `1px solid ${accentColor}`,
          borderRadius: 999,
          padding: '8px 20px',
          fontSize: 18,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: accentColor,
          marginBottom: 24,
        }}
      >
        {badgeLabel}
      </div>
      <div
        style={{
          fontSize: config.format === 'short' ? 54 : 64,
          fontWeight: 700,
          textAlign: 'center',
          lineHeight: 1.2,
          maxWidth: config.format === 'short' ? 900 : 1400,
        }}
      >
        {config.title}
      </div>
      {activeCaption ? (
        <div
          style={{
            position: 'absolute',
            bottom: config.format === 'short' ? 220 : 80,
            left: 80,
            right: 80,
            textAlign: 'center',
            fontSize: config.format === 'short' ? 40 : 34,
            fontWeight: 600,
            backgroundColor: 'rgba(0, 0, 0, 0.55)',
            padding: '14px 24px',
            borderRadius: 12,
          }}
        >
          {activeCaption.text}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

export const SpiritualLong: React.FC<TemplateVideoProps> = (props) => (
  <BaseTemplate
    {...props}
    backgroundColor="#0B0E17"
    accentColor="#D4AF37"
    textColor="#F4EFE6"
    badgeLabel="Atmanam Viddhi · Long"
  />
);

