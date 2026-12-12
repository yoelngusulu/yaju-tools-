import type { Metadata } from "next";

import ToolPage from "@/components/ToolPage";

export const metadata: Metadata = {
  title: "PDF to Excel Converter | YAJU",
  description: "Convert PDF tables into an editable Excel spreadsheet and check the results with YAJU.",
  alternates: { canonical: "/tools/pdf/pdf-to-excel" },
};

export default function ToolRoutePage() {
  return (
    <ToolPage
      tool="pdf-to-excel"
      backLink="/tools/pdf"
      backText="Back to PDF Tools"
    />
  );
}
