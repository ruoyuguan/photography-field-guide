import test from 'node:test';
import assert from 'node:assert/strict';
import {
  baseSettings,
  modeExamples,
} from '../../src/utils/photography/mode-examples.ts';

test('only a delegated control changes in each mode, within the example limits', () => {
  assert.deepEqual(baseSettings, {
    fNumber: 4,
    shutterSeconds: 1 / 250,
    iso: 400,
  });
  const changed = modeExamples.map(({ mode, after }) => [
    mode,
    (Object.keys(baseSettings) as (keyof typeof baseSettings)[]).filter(
      key => baseSettings[key] !== after[key]
    ),
  ]);
  assert.deepEqual(changed, [
    ['P', ['shutterSeconds']],
    ['A', ['shutterSeconds']],
    ['S', ['fNumber']],
    ['M', []],
    ['auto', ['iso']],
  ]);
});
test('a +1 EV request may change light, change only ISO or do neither', () => {
  const rows = modeExamples.map(({ mode, light, nominal }) => [
    mode,
    Number(light.toFixed(3)),
    Number(nominal.toFixed(3)),
  ]);
  assert.deepEqual(rows, [
    ['P', 2, 2],
    ['A', 2, 2],
    ['S', 2.041, 2.041],
    ['M', 1, 1],
    ['auto', 1, 2],
  ]);
});
