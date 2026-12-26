import { Focus, PortraitStory, type StoryProps } from '../PortraitStory';

export const SimplyPresent = ({ captions }: StoryProps) => (
  <PortraitStory
    episode="10"
    captions={captions}
    accent="#d1ebb5"
    emphasis={/\b(relax|breathing|experience|thought|fade|aware|present)\b/gi}
    shots={[
      [0, 0],
      [8.6, 2],
      [12, 3],
      [20.2, 1],
      [27.8, 0],
      [34, 3],
      [42.8, 2],
      [47, 3],
    ]}
  >
    <Focus from={0.1} to={4.5}>
      A moment of stillness
    </Focus>
  </PortraitStory>
);
