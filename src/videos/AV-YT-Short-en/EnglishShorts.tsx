import { Composition, staticFile } from "remotion";
import type { StoryProps } from "./PortraitStory";
import { BetweenThoughts } from "./BetweenThoughts";
import { RestlessMind } from "./RestlessMind";
import { MiddleSpace } from "./MiddleSpace";
import { PassingClouds } from "./PassingClouds";
import { MountainRiver } from "./MountainRiver";
import { LetGo } from "./LetGo";
import { ObjectlessAwareness } from "./ObjectlessAwareness";
import { TwoTechniques } from "./TwoTechniques";
import { SimplyPresent } from "./SimplyPresent";
import { BeyondLabels } from "./BeyondLabels";
import { EverydayPauses } from "./EverydayPauses";
import { FindingPeace } from "./FindingPeace";

const episodes = [
  { episode: "01", component: BetweenThoughts, frames: 1785 },
  { episode: "02", component: RestlessMind, frames: 1731 },
  { episode: "04", component: MiddleSpace, frames: 1115 },
  { episode: "05", component: PassingClouds, frames: 860 },
  { episode: "06", component: MountainRiver, frames: 1353 },
  { episode: "07", component: LetGo, frames: 629 },
  { episode: "08", component: ObjectlessAwareness, frames: 612 },
  { episode: "09", component: TwoTechniques, frames: 1730 },
  { episode: "10", component: SimplyPresent, frames: 1541 },
  { episode: "11", component: BeyondLabels, frames: 1308 },
  { episode: "12", component: EverydayPauses, frames: 1323 },
  { episode: "13", component: FindingPeace, frames: 1323 },
];

export const EnglishShorts = () => (
  <>
    {episodes.map(({ episode, component, frames }) => (
      <Composition
        key={episode}
        id={`AV-YT-Short-en-${episode}`}
        component={component}
        durationInFrames={frames}
        width={1080}
        height={1920}
        fps={30}
        defaultProps={{ captions: [] } as StoryProps}
        calculateMetadata={async () => {
          const response = await fetch(
            staticFile(`data/AV-YT-Short-en/${episode}/script.json`),
          );
          if (!response.ok)
            throw new Error(`Missing English Short ${episode} script`);
          const { captions } = (await response.json()) as StoryProps;
          return { props: { captions } };
        }}
      />
    ))}
  </>
);
