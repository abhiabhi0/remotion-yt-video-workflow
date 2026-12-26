import React from 'react';
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import type { TemplateVideoProps } from '../types/project';

export const SpiritualShort: React.FC<TemplateVideoProps> = ({
  config,
  voiceoverSrc,
  bgmSrc,
  captions,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;
  const activeCaption = captions?.find((c) => sec >= c.start && sec <= c.end);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0B0E17',
        color: '#F4EFE6',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 72,
      }}
    >
      {voiceoverSrc ? <Audio src={staticFile(voiceoverSrc)} /> : null}
      {bgmSrc ? <Audio src={staticFile(bgmSrc)} volume={0.08} loop /> : null}
      <div
        style={{
          border: '1px solid #D4AF37',
          borderRadius: 999,
          padding: '8px 20px',
          fontSize: 18,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: '#D4AF37',
          marginBottom: 24,
        }}
      >
        Atmanam Viddhi · Short
      </div>
      <div
        style={{
          fontSize: 54,
          fontWeight: 700,
          textAlign: 'center',
          lineHeight: 1.2,
          maxWidth: 900,
        }}
      >
        {config.title}
      </div>
      {activeCaption ? (
        <div
          style={{
            position: 'absolute',
            bottom: 220,
            left: 80,
            right: 80,
            textAlign: 'center',
            fontSize: 40,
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

