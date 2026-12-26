import { Focus, PortraitStory, type StoryProps } from '../PortraitStory';

export const EverydayPauses = ({ captions }: StoryProps) => (
  <PortraitStory
    episode="12"
    captions={captions}
    accent="#ffe2a7"
    emphasis={
      /\b(message|conversation|silence|memory|task|present|gently|naturally)\b/gi
    }
    shots={[
      [0, 1],
      [7.5, 0],
      [12.1, 2],
      [16.8, 1],
      [21.4, 3],
      [27, 0],
      [30.4, 2],
      [34.9, 3],
      [39.3, 1],
    ]}
  >
    <Focus from={7.7} to={12.1}>
      After a message
    </Focus>
    <Focus from={12.3} to={16.8}>
      Between voices
    </Focus>
    <Focus from={17} to={21.3}>
      As a memory fades
    </Focus>
    <Focus from={21.6} to={27}>
      Between tasks
    </Focus>
  </PortraitStory>
);
