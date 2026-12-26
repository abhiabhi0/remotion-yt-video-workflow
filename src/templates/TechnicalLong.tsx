import React from 'react';
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import type { TemplateVideoProps } from '../types/project';

export const TechnicalLong: React.FC<TemplateVideoProps> = ({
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
        backgroundColor: '#060A14',
        color: '#E2E8F0',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 120,
      }}
    >
      {voiceoverSrc ? <Audio src={staticFile(voiceoverSrc)} /> : null}
      {bgmSrc ? <Audio src={staticFile(bgmSrc)} volume={0.06} loop /> : null}
      <div
        style={{
          border: '1px solid #38BDF8',
          borderRadius: 999,
          padding: '8px 20px',
          fontSize: 18,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: '#38BDF8',
          marginBottom: 24,
        }}
      >
        Programming Channel · Long
      </div>
      <div
        style={{
          fontSize: 64,
          fontWeight: 700,
          textAlign: 'center',
          lineHeight: 1.2,
          maxWidth: 1400,
        }}
      >
        {config.title}
      </div>
      {activeCaption ? (
        <div
          style={{
            position: 'absolute',
            bottom: 80,
            left: 120,
            right: 120,
            textAlign: 'center',
            fontSize: 34,
            fontWeight: 600,
            backgroundColor: 'rgba(15, 23, 42, 0.78)',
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

