import { loadFont as loadAcme } from "@remotion/google-fonts/Acme";
import { Audio } from "@remotion/media";
import React from "react";
import {
  AbsoluteFill,
  Sequence,
  staticFile,
  useCurrentFrame,
  Interactive,
} from "remotion";
import { GlobalBackground } from "../../components/GlobalBackground";
import { SyncedCaptions } from "../../components/SyncedCaptions";
import { TopHighlightBadge } from "../../components/TopHighlightBadge";
import { Scene1Hook } from "../../scenes/VBT58-Short-hi/Scene1Hook";
import { Scene2BookQuote } from "../../scenes/VBT58-Short-hi/Scene2BookQuote";
import { Scene3CosmicVoid } from "../../scenes/VBT58-Short-hi/Scene3CosmicVoid";
import { Scene4UntanglingMind } from "../../scenes/VBT58-Short-hi/Scene4UntanglingMind";
import { Scene5CosmicBindu } from "../../scenes/VBT58-Short-hi/Scene5CosmicBindu";
import { Scene6MeditatingYogi } from "../../scenes/VBT58-Short-hi/Scene6MeditatingYogi";
import type { BookShortProps, TimedScene } from "../../types/short";

// Remotion Studio generated Google Font loading
loadAcme("normal", {
  weights: ["400"],
  subsets: ["latin"]
});

const ActiveHighlightOverlay: React.FC<{
  readonly scenes: readonly TimedScene[];
}> = ({ scenes }) => {
  const frame = useCurrentFrame();
  const activeScene =
    scenes.find((s) => frame >= s.startFrame && frame < s.endFrame) ??
    scenes[scenes.length - 1];

  if (!activeScene) {
    return null;
  }

  return (
    <TopHighlightBadge
      text={activeScene.onScreenHighlight}
      sceneStartFrame={activeScene.startFrame}
    />
  );
};

const renderSceneVisual = (scene: TimedScene, bookTitle: string) => {
  switch (scene.id) {
    case 1:
      return <Scene1Hook />;
    case 2:
      return (
        <Scene2BookQuote
          bookTitle={bookTitle}
          quoteText={scene.quoteText ?? ""}
        />
      );
    case 3:
      return <Scene3CosmicVoid />;
    case 4:
      return <Scene4UntanglingMind />;
    case 5:
      return <Scene5CosmicBindu />;
    case 6:
      return <Scene6MeditatingYogi />;
    default:
      return null;
  }
};

export const BookShort: React.FC<BookShortProps> = ({
  bookTitle,
  scenes,
  captionPages,
}) => {
  return (
    <>
      <AbsoluteFill>
        <Audio src={staticFile("audio/VBT58-Short-hi/voiceover.mp3")} volume={1} />

        <GlobalBackground />

        {scenes.map((scene) => (
          <Sequence
            key={scene.id}
            name={`Scene ${scene.id} (${scene.type})`}
            from={scene.startFrame}
            durationInFrames={scene.durationInFrames}
          >
            {renderSceneVisual(scene, bookTitle)}
          </Sequence>
        ))}

        <ActiveHighlightOverlay scenes={scenes} />

        <SyncedCaptions pages={captionPages} />
      </AbsoluteFill>
      <Interactive.Div
        name="Text"
        style={{
          position: "absolute",
          translate: "420px 1700.5px",
          fontFamily: "Acme",
          fontSize: 35,
          color: "#6d2626"
        }}
        from={10}
        durationInFrames={1343}
        trimBefore={10}
      >atmanam.viddhi</Interactive.Div>
    </>
  );
};
