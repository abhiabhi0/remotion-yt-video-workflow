import React from "react";
import { LongComposition, type LongCompositionProps } from "../../av-legacy-long/long-en/LongComposition";
import { AngerEpisode } from "../../av-anger/long-en/AngerEpisode";
import { OneConsciousnessEpisode } from "./Episode";
import type { OneTimeline } from "./types";

export interface AvLongSlotProps extends LongCompositionProps {
  episode?: "anger" | "one-consciousness" | "legacy";
  oneTimeline?: OneTimeline;
  openingOnly?: boolean;
}

export const AvLongSlot: React.FC<AvLongSlotProps> = ({
  episode = "one-consciousness",
  oneTimeline,
  openingOnly = false,
  ...props
}) => {
  if (episode === "anger") {
    return (
      <AngerEpisode
        audioSrc={props.audioSrc}
        hasBgm={props.hasBgm}
        bgmSrc={props.bgmSrc}
        openingOnly={openingOnly}
      />
    );
  }
  if (episode === "legacy") return <LongComposition {...props} />;
  if (!oneTimeline)
    throw new Error(
      "Missing one-consciousness/timeline.json. Run the episode preparation scripts.",
    );
  return (
    <OneConsciousnessEpisode
      timeline={oneTimeline}
      audioSrc={props.audioSrc}
      showSubtitles={props.showSubtitles}
      hasBgm={props.hasBgm}
    />
  );
};
