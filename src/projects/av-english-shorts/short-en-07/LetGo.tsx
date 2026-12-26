import { Focus, PortraitStory, type StoryProps } from '../PortraitStory';

export const LetGo = ({ captions }: StoryProps) => (
  <PortraitStory
    episode="07"
    captions={captions}
    accent="#ffd68e"
    emphasis={
      /\b(river|leaves|leaf|pass|thoughts|come|go|fighting|stories)\b/gi
    }
    shots={[
      [0, 0],
      [4, 1],
      [8.3, 2],
      [13, 0],
      [15.4, 3],
    ]}
  >
    <Focus from={12.8} to={16.9}>
      Let it pass
    </Focus>
  </PortraitStory>
);
