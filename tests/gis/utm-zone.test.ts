import assert from "node:assert/strict";
import { test } from "node:test";
import proj4 from "proj4";
import { stripZoneSuffix } from "../../lib/gis/utmZone";

test("zone text with a suffix keeps its zone number", () => {
  assert.equal(stripZoneSuffix("36S"), "36");
  assert.equal(stripZoneSuffix(" 37 m "), "37");
  assert.equal(stripZoneSuffix(36), 36);
  assert.equal(stripZoneSuffix("abc"), "abc");
});

test("worked example in the Arc 1960 article", () => {
  const [lng, lat] = proj4(
    "+proj=utm +zone=37 +south +ellps=clrk80 +towgs84=-160,-6,-302,0,0,0,0 +units=m +no_defs",
    "+proj=longlat +datum=WGS84 +no_defs",
    [525000, 9250000],
  );
  assert.equal(lat.toFixed(6), "-6.787845");
  assert.equal(lng.toFixed(6), "39.227112");
});
