import {
  compareExposureStops,
  type ExposureSettings,
} from './exposure-stops.ts';

export interface ExposureExample {
  id: 'iso' | 'motion' | 'aperture';
  before: ExposureSettings;
  after: ExposureSettings;
}

export const exposureExamples = [
  {
    id: 'iso',
    before: { fNumber: 2.8, shutterSeconds: 1 / 125, iso: 400 },
    after: { fNumber: 2.8, shutterSeconds: 1 / 125, iso: 800 },
  },
  {
    id: 'motion',
    before: { fNumber: 4, shutterSeconds: 1 / 125, iso: 400 },
    after: { fNumber: 4, shutterSeconds: 1 / 500, iso: 1600 },
  },
  {
    id: 'aperture',
    before: { fNumber: 4, shutterSeconds: 1 / 500, iso: 400 },
    after: { fNumber: 8, shutterSeconds: 1 / 125, iso: 400 },
  },
] as const satisfies readonly ExposureExample[];

export function exposureExample(id: string | null) {
  return (
    exposureExamples.find(example => example.id === id) ?? exposureExamples[0]
  );
}

export function exampleResult(example: ExposureExample) {
  const comparison = compareExposureStops(example.before, example.after);
  if (!comparison.ok)
    throw new Error('Invalid exposure example: ' + example.id);
  return comparison.value;
}

// The visible axis ends at four stops. Labels retain the calculated change.
export function markerPercent(stops: number) {
  return 50 + 12.5 * Math.min(4, Math.max(-4, stops));
}
