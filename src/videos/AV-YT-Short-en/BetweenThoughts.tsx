import { Focus, PortraitStory, type StoryProps } from "./PortraitStory";

export const BetweenThoughts = ({ captions }: StoryProps) => (
  <PortraitStory
    episode="01"
    captions={captions}
    accent="#b9e6ff"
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
    <Focus from={5.9} to={10.1}>
      Between two thoughts
    </Focus>
    <Focus from={45.6} to={52}>
      Vijñāna Bhairava Tantra
    </Focus>
  </PortraitStory>
);
