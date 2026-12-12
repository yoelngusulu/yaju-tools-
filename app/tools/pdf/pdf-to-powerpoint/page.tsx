import type { Metadata } from "next";

import ToolPage from "@/components/ToolPage";

export const metadata: Metadata = {
  title: "PDF to PowerPoint Converter | YAJU",
  description: "Convert PDF pages into a PowerPoint presentation and review the slide layout with YAJU.",
  alternates: { canonical: "/tools/pdf/pdf-to-powerpoint" },
};

export default function ToolRoutePage() {
  return (
    <ToolPage
      tool="pdf-to-powerpoint"
      backLink="/tools/pdf"
      backText="Back to PDF Tools"
    />
  );
}
