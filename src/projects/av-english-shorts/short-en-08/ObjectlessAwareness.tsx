import { Focus, PortraitStory, type StoryProps } from '../PortraitStory';

export const ObjectlessAwareness = ({ captions }: StoryProps) => (
  <PortraitStory
    episode="08"
    captions={captions}
    accent="#ffcc81"
    emphasis={/\b(image|sound|sensation|idea|awareness|Unmesha|Reality)\b/gi}
    shots={[
      [0, 2],
      [3.8, 0],
      [4.7, 1],
      [6.5, 2],
      [13.2, 3],
    ]}
  >
    <Focus from={0.1} to={3.8}>
      What holds your attention?
    </Focus>
    <Focus from={13.4} to={19.9}>
      Unmesha
    </Focus>
  </PortraitStory>
);
