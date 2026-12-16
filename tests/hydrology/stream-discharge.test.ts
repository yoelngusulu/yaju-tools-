import assert from "node:assert/strict";
import test from "node:test";
import { calculateCatchmentAreaRatio, calculateFloatArea, calculateVelocityArea, calculateVolumetric, cubicMetresToCubicFeet, feetToMetres, litresToCubicMetres, metresToFeet } from "../../features/hydrology/domain/stream-discharge";

test("velocity-area sums subsection discharge and reports uncovered width", () => {
  const result = calculateVelocityArea({ channelWidthM: 5, subsections: [
    { widthM: 2, depthM: 1, velocityMPerS: 0.5 }, { widthM: 1, depthM: 2, velocityMPerS: 1 },
  ] });
  assert.equal(result.dischargeM3PerS, 3); assert.equal(result.measuredWidthM, 3); assert.equal(result.uncoveredWidthM, 2); assert.equal(result.classification, "measured");
});
test("zero velocity is valid, including all-zero mean", () => {
  const result = calculateVelocityArea({ subsections: [{ widthM: 2, depthM: 1, velocityMPerS: 0 }] });
  assert.equal(result.dischargeM3PerS, 0); assert.equal(result.meanVelocityMPerS, 0);
});
test("float-area estimates discharge from travel velocity and coefficient", () => {
  const result = calculateFloatArea({ floatDistanceM: 10, travelTimeS: 5, areaM2: 3, velocityCoefficient: 0.8 });
  assert.ok(Math.abs(result.dischargeM3PerS - 4.8) < 1e-12); assert.equal(result.classification, "estimated");
});
test("volumetric method returns measured volume per time", () => {
  assert.deepEqual(calculateVolumetric({ volumeM3: 2, timeS: 4 }), { dischargeM3PerS: 0.5, classification: "measured" });
});
test("catchment ratio defaults to exponent one and accepts a custom exponent", () => {
  assert.equal(calculateCatchmentAreaRatio({ referenceDischargeM3PerS: 2, referenceAreaM2: 10, targetAreaM2: 20 }).dischargeM3PerS, 4);
  assert.equal(calculateCatchmentAreaRatio({ referenceDischargeM3PerS: 2, referenceAreaM2: 10, targetAreaM2: 40, exponent: 0.5 }).dischargeM3PerS, 4);
});
test("explicit unit conversions use SI factors", () => {
  assert.ok(Math.abs(metresToFeet(1) - 3.280839895) < 1e-8); assert.ok(Math.abs(feetToMetres(3.280839895) - 1) < 1e-8);
  assert.equal(litresToCubicMetres(1000), 1); assert.ok(Math.abs(cubicMetresToCubicFeet(1) - 35.31466672) < 1e-8);
});
test("invalid, non-finite, and overflow inputs are rejected", () => {
  assert.throws(() => calculateVelocityArea({ subsections: [{ widthM: 1, depthM: 1, velocityMPerS: Number.NaN }] }));
  assert.throws(() => calculateVelocityArea({ channelWidthM: 1, subsections: [{ widthM: 2, depthM: 1, velocityMPerS: 1 }] }));
  assert.throws(() => calculateFloatArea({ floatDistanceM: 1, travelTimeS: 0, areaM2: 1 }));
  assert.throws(() => calculateVolumetric({ volumeM3: Number.POSITIVE_INFINITY, timeS: 1 }));
  assert.throws(() => calculateCatchmentAreaRatio({ referenceDischargeM3PerS: 1e308, referenceAreaM2: 1, targetAreaM2: 1e308, exponent: 2 }));
  assert.throws(() => metresToFeet(Number.NaN));
});

