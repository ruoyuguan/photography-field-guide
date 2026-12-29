// A point moves at a constant horizontal image speed during one exposure.
// This describes geometric displacement, not measured edge sharpness.
export const shutterDenominators = [30, 60, 125, 250, 500] as const;
export const referenceShutter = 125;
export const imageSpeedPxPerSecond = 1500;

export function shutterSample(
  denominator: (typeof shutterDenominators)[number]
) {
  const seconds = 1 / denominator;
  return {
    denominator,
    seconds,
    travelPx: imageSpeedPxPerSecond * seconds,
    // The same stationary patch, steady light, same aperture and transmission.
    exposureRatio: referenceShutter * seconds,
  };
}

export const shutterSamples = shutterDenominators.map(shutterSample);
