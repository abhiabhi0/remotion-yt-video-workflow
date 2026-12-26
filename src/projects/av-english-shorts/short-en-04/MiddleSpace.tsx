import { Focus, PortraitStory, type StoryProps } from '../PortraitStory';

export const MiddleSpace = ({ captions }: StoryProps) => (
  <PortraitStory
    episode="04"
    captions={captions}
    accent="#ffd28c"
    emphasis={/\b(Shiva|interval|awareness|Reality|thoughts?|transition)\b/gi}
    shots={[
      [0, 0],
      [4.9, 2],
      [12.9, 3],
      [16.9, 0],
      [23.2, 1],
      [28.9, 2],
      [34.4, 3],
    ]}
  >
    <Focus from={0} to={5.2}>
      Vijñāna Bhairava Tantra · 61
    </Focus>
    <Focus from={9.3} to={15.8}>
      The space between
    </Focus>
  </PortraitStory>
);
