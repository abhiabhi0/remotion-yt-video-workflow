import { Focus, PortraitStory, type StoryProps } from '../PortraitStory';

export const MountainRiver = ({ captions }: StoryProps) => (
  <PortraitStory
    episode="06"
    captions={captions}
    accent="#b5efed"
    emphasis={/\b(mountain|river|transition|notice|interval|quiet|natural)\b/gi}
    shots={[
      [0, 0],
      [5, 1],
      [10, 2],
      [16.5, 0],
      [21, 1],
      [23.2, 2],
      [28.5, 3],
      [35.9, 2],
      [39.6, 3],
    ]}
  >
    <Focus from={0.1} to={4.8}>
      An experiment in attention
    </Focus>
    <Focus from={16.6} to={22.7}>
      Try it once more
    </Focus>
  </PortraitStory>
);
