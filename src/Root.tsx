import type { CalculateMetadataFunction } from "remotion";
import { Composition, staticFile } from "remotion";
import { BookShort } from "./BookShort";
import { buildCompositionMetadata } from "./lib/timing";
import type { BookShortProps } from "./types/short";

const FPS = 30;

const calculateMetadata: CalculateMetadataFunction<BookShortProps> = async ({
  abortSignal,
}) => {
  return buildCompositionMetadata({
    scriptUrl: staticFile("data/script.json"),
    timestampsUrl: staticFile("data/timestamps.json"),
    audioUrl: staticFile("audio/voiceover.mp3"),
    fps: FPS,
    abortSignal,
  });
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="BookShort"
      component={BookShort}
      durationInFrames={1353}
      fps={FPS}
      width={1080}
      height={1920}
      defaultProps={{
        bookTitle: "Vijñānabhairava Tantra",
        scenes: [],
        captionPages: [],
      }}
      calculateMetadata={calculateMetadata}
    />
  );
};
