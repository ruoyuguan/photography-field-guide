import assert from 'node:assert/strict';
import test from 'node:test';
import {
  exposureExamples,
  exposureExample,
  exampleResult,
  markerPercent,
} from '../../src/utils/photography/exposure-examples.ts';
import {
  shiftedLogValue,
  formatShutter,
  compactInputNumber,
} from '../../src/components/tools/tool-dom.ts';
import {
  parsePositiveInput,
  PHOTOGRAPHY_LIMITS as limits,
} from '../../src/utils/photography/validation.ts';

test('the three lesson comparisons use explicit settings and independently expected ratios', () => {
  assert.deepEqual(
    exposureExamples.map(sample => {
      const result = exampleResult(sample);
      return [
        sample.id,
        result.apertureStops,
        result.shutterStops,
        result.nominalIsoMappingStops,
        result.sensorExposureRatio,
        result.nominalOutputRatio,
      ];
    }),
    [
      ['iso', 0, 0, 1, 1, 2],
      ['motion', 0, -2, 2, 0.25, 1],
      ['aperture', -2, 2, 0, 1, 1],
    ]
  );
  assert.equal(exposureExample('motion').after.shutterSeconds, 1 / 500);
  assert.equal(exposureExample('aperture').before.fNumber, 4);
  assert.equal(exposureExample('aperture').after.fNumber, 8);
  for (const id of [null, '', 'toString', 'unknown', '__proto__'])
    assert.equal(exposureExample(id).id, 'iso');
});

test('visual markers saturate independently, while the numeric comparison retains the actual stops', () => {
  assert.deepEqual(
    [-15, -4, -2, 0, 1, 4, 10].map(markerPercent),
    [0, 0, 25, 50, 62.5, 100, 100]
  );
  const result = exampleResult({
    ...exposureExample('iso'),
    after: { fNumber: 2.8, shutterSeconds: 1 / 125, iso: 51200 },
  });
  assert.equal(result.nominalOutputStops, 7);
  assert.equal(markerPercent(result.nominalOutputStops), 100);
  assert.equal(markerPercent(result.sensorExposureStops), 50);
});

test('a one-third-stop key step starts at the typed setting, even off the original slider grid', () => {
  for (const [kind, start, multiplier] of [
    ['iso', 800, 1],
    ['shutterSeconds', 0.63, 1],
    ['shutterSeconds', 1 / 125, 1],
    ['fNumber', 2.8, 2],
  ] as const) {
    const range = limits[kind];
    const next = shiftedLogValue(
      Math.log2(start),
      1,
      1 / (3 * multiplier),
      Math.log2(range.min),
      Math.log2(range.max)
    );
    const text =
      kind === 'shutterSeconds'
        ? formatShutter(2 ** next)
        : compactInputNumber(2 ** next);
    const parsed = parsePositiveInput(
      text,
      kind,
      range,
      kind === 'shutterSeconds'
    );
    assert.ok(parsed.ok);
    assert.ok(
      Math.abs(multiplier * Math.log2(parsed.value / start) - 1 / 3) < 1e-6
    );
    assert.equal(
      shiftedLogValue(
        Math.log2(range.min),
        -1,
        1 / 3,
        Math.log2(range.min),
        Math.log2(range.max)
      ),
      Math.log2(range.min)
    );
    assert.equal(
      shiftedLogValue(
        Math.log2(range.max),
        1,
        1 / 3,
        Math.log2(range.min),
        Math.log2(range.max)
      ),
      Math.log2(range.max)
    );
  }
});
