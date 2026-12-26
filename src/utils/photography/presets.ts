import type { SensorDimensions } from './crop-factor.ts';

// Fujifilm X-T5 specifications, Image Sensor. Shared with the format overlay.
export const X_T5_SENSOR = { widthMm: 23.5, heightMm: 15.7 } as const;

export const SENSOR_PRESETS = {
  fullFrame: { widthMm: 36, heightMm: 24 },
  // Representative APS-C geometry; this preset is not a camera specification.
  // Keep the stable key to preserve existing controller and form integrations.
  fujifilmApsC: { widthMm: 23.5, heightMm: 15.6 },
  xT5: X_T5_SENSOR,
} as const satisfies Record<string, SensorDimensions>;

export type SensorPresetId = keyof typeof SENSOR_PRESETS;
