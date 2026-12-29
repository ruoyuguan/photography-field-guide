import test from 'node:test';
import assert from 'node:assert/strict';
import { compareExposureStops } from '../../src/utils/photography/exposure-stops.ts';
import {
  imageSpeedPxPerSecond,
  referenceShutter,
  shutterSamples,
} from '../../src/utils/photography/shutter-comparison.ts';

test('the shutter lesson compares movement at one image speed, including the nominal 1/30 to 1/60 series', () => {
  assert.equal(imageSpeedPxPerSecond, 1500);
  assert.deepEqual(
    shutterSamples.map(s => [s.denominator, s.travelPx]),
    [
      [30, 50],
      [60, 25],
      [125, 12],
      [250, 6],
      [500, 3],
    ]
  );
  assert.ok(
    Math.abs(
      shutterSamples[0].travelPx / shutterSamples.at(-1)!.travelPx - 500 / 30
    ) < 1e-12
  );
});
test('every stationary-patch ratio agrees with the exposure tool without rounding shutter labels to full stops', () => {
  const before = { fNumber: 4, iso: 400, shutterSeconds: 1 / referenceShutter };
  for (const sample of shutterSamples) {
    const result = compareExposureStops(before, {
      ...before,
      shutterSeconds: 1 / sample.denominator,
    });
    assert.ok(result.ok);
    assert.ok(
      Math.abs(result.value.sensorExposureRatio - sample.exposureRatio) < 1e-12
    );
  }
});
test('ISO compensation restores the example nominal output without restoring light or motion travel', () => {
  const before = { fNumber: 4, iso: 400, shutterSeconds: 1 / 125 };
  const result = compareExposureStops(before, {
    ...before,
    iso: 1600,
    shutterSeconds: 1 / 500,
  });
  assert.ok(result.ok);
  assert.equal(result.value.apertureStops, 0);
  assert.equal(result.value.nominalOutputStops, 0);
  assert.equal(result.value.sensorExposureRatio, 0.25);
  assert.equal(result.value.sensorExposureStops, -2);
  assert.equal(shutterSamples[4].travelPx, shutterSamples[2].travelPx / 4);
});
