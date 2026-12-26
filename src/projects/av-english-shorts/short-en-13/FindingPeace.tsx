import { Focus, PortraitStory, type StoryProps } from '../PortraitStory';

export const FindingPeace = ({ captions }: StoryProps) => (
  <PortraitStory
    episode="13"
    captions={captions}
    accent="#ffcca0"
    emphasis={
      /\b(peace|discovered|consciousness|experience|middle|silence)\b/gi
    }
    shots={[
      [0, 0],
      [3.9, 1],
      [9.4, 2],
      [16.3, 3],
      [22.2, 1],
      [28.9, 0],
      [34.3, 2],
      [41, 3],
    ]}
  >
    <Focus from={0.1} to={5.8}>
      Where do you look for peace?
    </Focus>
    <Focus from={29.1} to={34.2}>
      Pause here
    </Focus>
  </PortraitStory>
);
