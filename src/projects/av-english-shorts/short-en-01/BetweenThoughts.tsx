import { Focus, PortraitStory, type StoryProps } from '../PortraitStory';

export const BetweenThoughts = ({ captions }: StoryProps) => (
  <PortraitStory
    episode="01"
    artwork="01-shaiva"
    captions={captions}
    accent="#ffce83"
    emphasis={
      /\b(thoughts?|space|moon|ocean|mind|nothing|interval|true nature)\b/gi
    }
    shots={[
      [0, 0],
      [11.9, 1],
      [17.9, 2],
      [25.4, 1],
      [28.9, 2],
      [31.9, 0],
      [39, 1],
      [45.4, 3],
      [52.2, 0],
    ]}
  >
    <Focus from={-0.45} to={4.9}>
      Kashmir Shaivism
    </Focus>
    <Focus from={45.6} to={52}>
      Vijñāna Bhairava Tantra
    </Focus>
  </PortraitStory>
);
