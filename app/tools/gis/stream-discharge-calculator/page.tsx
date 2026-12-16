import type { Metadata } from "next";
import StreamDischargeCalculator from "@/components/hydrology/StreamDischargeCalculator";

export const metadata: Metadata = {
  title: "Stream Discharge Calculator | YAJU Tools",
  description: "Calculate stream discharge using velocity-area, float-area, volumetric, or catchment area ratio methods.",
  alternates: { canonical: "/tools/gis/stream-discharge-calculator" },
};

export default function StreamDischargeCalculatorPage() {
  return <StreamDischargeCalculator />;
}

