import { Focus, PortraitStory, type StoryProps } from '../PortraitStory';

export const TwoTechniques = ({ captions }: StoryProps) => (
  <PortraitStory
    episode="09"
    captions={captions}
    accent="#ffcf89"
    emphasis={
      /\b(sixty-two|middle|consciousness|first|second|train|interval)\b/gi
    }
    shots={[
      [0, 0],
      [6.5, 3],
      [12.2, 0],
      [22.4, 1],
      [30.5, 3],
      [33, 2],
      [39.9, 1],
      [44.6, 3],
      [48.4, 0],
      [52.7, 3],
    ]}
  >
    <Focus from={0.1} to={6.7}>
      Vijñāna Bhairava Tantra · 62
    </Focus>
    <Focus from={16} to={22.5}>
      61 · Release both thoughts
    </Focus>
    <Focus from={22.7} to={30.3}>
      62 · Let one fade
    </Focus>
    <Focus from={48.6} to={52.8}>
      61 · Between two thoughts
    </Focus>
    <Focus from={53} to={57.5}>
      62 · Before the next
    </Focus>
  </PortraitStory>
);
