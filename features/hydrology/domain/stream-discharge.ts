import { requireFiniteOutput, requireNonNegative, requirePositive } from "./validation";

export type DischargeClassification = "measured" | "estimated";
export type DischargeResult = { dischargeM3PerS: number; classification: DischargeClassification };
export type VelocityAreaSubsection = { widthM: number; depthM: number; velocityMPerS: number };
export type VelocityAreaInput = { subsections: readonly VelocityAreaSubsection[]; channelWidthM?: number };
export type VelocityAreaResult = DischargeResult & { measuredWidthM: number; uncoveredWidthM: number; meanVelocityMPerS: number };

export function metresToFeet(valueM: number): number { requireNonNegative(valueM, "Metres"); return requireFiniteOutput(valueM * 3.280839895013123, "Feet"); }
export function feetToMetres(valueFt: number): number { requireNonNegative(valueFt, "Feet"); return requireFiniteOutput(valueFt / 3.280839895013123, "Metres"); }
export function litresToCubicMetres(valueL: number): number { requireNonNegative(valueL, "Litres"); return requireFiniteOutput(valueL / 1000, "Cubic metres"); }
export function cubicMetresToCubicFeet(valueM3: number): number { requireNonNegative(valueM3, "Cubic metres"); return requireFiniteOutput(valueM3 * 35.31466672148859, "Cubic feet"); }

export function calculateVelocityArea(input: VelocityAreaInput): VelocityAreaResult {
  if (!input.subsections.length) throw new RangeError("At least one subsection is required.");
  let width = 0, area = 0, discharge = 0;
  for (const [index, section] of input.subsections.entries()) {
    requirePositive(section.widthM, `Subsection ${index + 1} width`);
    requireNonNegative(section.depthM, `Subsection ${index + 1} depth`);
    requireNonNegative(section.velocityMPerS, `Subsection ${index + 1} velocity`);
    width += section.widthM;
    const subsectionArea = section.widthM * section.depthM;
    area += subsectionArea;
    discharge += subsectionArea * section.velocityMPerS;
  }
  if (input.channelWidthM !== undefined) {
    requirePositive(input.channelWidthM, "Channel width");
    if (width > input.channelWidthM) throw new RangeError("Measured subsection width cannot exceed channel width.");
  }
  const result = { dischargeM3PerS: discharge, classification: "measured" as const, measuredWidthM: width,
    uncoveredWidthM: input.channelWidthM === undefined ? 0 : input.channelWidthM - width,
    meanVelocityMPerS: area === 0 ? 0 : discharge / area };
  return requireFiniteOutput(result, "Velocity-area result");
}

export type FloatAreaInput = { floatDistanceM: number; travelTimeS: number; areaM2: number; velocityCoefficient?: number };
export function calculateFloatArea(input: FloatAreaInput): DischargeResult & { surfaceVelocityMPerS: number; meanVelocityMPerS: number } {
  requireNonNegative(input.floatDistanceM, "Float distance"); requirePositive(input.travelTimeS, "Travel time"); requirePositive(input.areaM2, "Area");
  const coefficient = input.velocityCoefficient ?? 0.8; requirePositive(coefficient, "Velocity coefficient");
  const surfaceVelocityMPerS = input.floatDistanceM / input.travelTimeS;
  return requireFiniteOutput({ dischargeM3PerS: input.areaM2 * surfaceVelocityMPerS * coefficient, classification: "estimated", surfaceVelocityMPerS, meanVelocityMPerS: surfaceVelocityMPerS * coefficient }, "Float-area result");
}

export type VolumetricInput = { volumeM3: number; timeS: number };
export function calculateVolumetric(input: VolumetricInput): DischargeResult {
  requireNonNegative(input.volumeM3, "Volume"); requirePositive(input.timeS, "Time");
  return requireFiniteOutput({ dischargeM3PerS: input.volumeM3 / input.timeS, classification: "measured" }, "Volumetric result");
}

export type CatchmentAreaRatioInput = { referenceDischargeM3PerS: number; referenceAreaM2: number; targetAreaM2: number; exponent?: number };
export function calculateCatchmentAreaRatio(input: CatchmentAreaRatioInput): DischargeResult {
  requireNonNegative(input.referenceDischargeM3PerS, "Reference discharge"); requirePositive(input.referenceAreaM2, "Reference catchment area"); requirePositive(input.targetAreaM2, "Target catchment area");
  const exponent = input.exponent ?? 1; requirePositive(exponent, "Catchment exponent");
  return requireFiniteOutput({ dischargeM3PerS: input.referenceDischargeM3PerS * (input.targetAreaM2 / input.referenceAreaM2) ** exponent, classification: "estimated" }, "Catchment-area-ratio result");
}

