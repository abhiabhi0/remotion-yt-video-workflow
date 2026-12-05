import React from 'react';
import {Audio} from '@remotion/media';
import {staticFile} from 'remotion';

export const Voiceover2: React.FC = () => {
	return (
		<Audio
			src={staticFile("audio/PC-2026-12-05-WhyGoBetterThanOtherLang/voiceover.mp3")}
			durationInFrames={15244}
		/>
	);
};
