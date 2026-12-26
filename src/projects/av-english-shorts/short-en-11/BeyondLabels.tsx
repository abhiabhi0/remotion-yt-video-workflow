import { Focus, PortraitStory, type StoryProps } from '../PortraitStory';

export const BeyondLabels = ({ captions }: StoryProps) => (
  <PortraitStory
    episode="11"
    captions={captions}
    accent="#ffda99"
    emphasis={
      /\b(successful|unsuccessful|intelligent|afraid|thought|observed|subject|light)\b/gi
    }
    shots={[
      [0, 0],
      [5.7, 1],
      [13.8, 0],
      [20.7, 1],
      [27, 0],
      [35.9, 2],
      [40, 3],
    ]}
  >
    <Focus from={0.1} to={4.1}>
      Who are you?
    </Focus>
    <Focus from={14} to={20.6}>
      Who sees the labels?
    </Focus>
  </PortraitStory>
);
