import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

export const FadeTransition: React.FC<{
  readonly durationInFrames: number;
  readonly fadeFrames?: number;
  readonly children: React.ReactNode;
}> = ({ durationInFrames, fadeFrames = 12, children }) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, fadeFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(
    frame,
    [Math.max(0, durationInFrames - fadeFrames), durationInFrames],
    [1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    },
  );
  return <AbsoluteFill style={{ opacity: Math.min(fadeIn, fadeOut) }}>{children}</AbsoluteFill>;
};

