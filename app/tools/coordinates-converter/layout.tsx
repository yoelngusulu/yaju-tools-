import type { Metadata } from "next";
import type { ReactNode } from "react";

import CoordinateExportEnhancer from "./CoordinateExportEnhancer";

const title = "Free Coordinate Converter: UTM, Lat/Long, DMS | YAJU";
const description =
  "Free online coordinate converter for Lat/Long, DMS and UTM (WGS 84 and Arc 1960). Bulk convert CSV or Excel files and preview points on a map.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/tools/coordinates-converter" },
  openGraph: {
    title,
    description,
    url: "/tools/coordinates-converter",
    siteName: "YAJU",
    type: "website",
  },
  twitter: { card: "summary", title, description },
};

export default function CoordinatesConverterLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      {children}
      <CoordinateExportEnhancer />
    </>
  );
}
