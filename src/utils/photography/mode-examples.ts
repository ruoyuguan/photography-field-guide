import {
  compareExposureStops,
  type ExposureSettings,
} from './exposure-stops.ts';

// Identical starting point, one stop brighter requested, continuous light, no flash.
// These are possible outcomes, not a manufacturer's exposure program.
export const baseSettings = {
  fNumber: 4,
  shutterSeconds: 1 / 250,
  iso: 400,
} as const;
const outcomes = {
  P: { ...baseSettings, shutterSeconds: 1 / 125 },
  A: { ...baseSettings, shutterSeconds: 1 / 125 },
  S: { ...baseSettings, fNumber: 2.8 },
  M: baseSettings,
  auto: { ...baseSettings, iso: 800 },
} satisfies Record<string, ExposureSettings>;
export type ModeExample = keyof typeof outcomes;

export const modeExamples = (Object.keys(outcomes) as ModeExample[]).map(
  mode => {
    const after = outcomes[mode];
    const change = compareExposureStops(baseSettings, after);
    if (!change.ok) throw new Error('Invalid mode example: ' + mode);
    return {
      mode,
      after,
      light: change.value.sensorExposureRatio,
      nominal: change.value.nominalOutputRatio,
    };
  }
);
