declare module 'react-native-reanimated' {
  import type { ComponentType } from 'react';

  export class Keyframe {
    constructor(definition: Record<string, unknown>);
    duration(duration: number): Keyframe;
    withCallback(callback: (finished: boolean) => void): Keyframe;
  }

  export const Easing: {
    elastic: (elasticity?: number) => (value: number) => number;
    out: (fn: (value: number) => number) => (value: number) => number;
  };

  export const FadeIn: {
    duration: (duration: number) => unknown;
  };

  const Animated: {
    View: ComponentType<any>;
  };

  export default Animated;
}
