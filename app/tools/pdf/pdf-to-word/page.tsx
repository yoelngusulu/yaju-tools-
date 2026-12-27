import type { Metadata } from "next";

import ToolPage from "@/components/ToolPage";

export const metadata: Metadata = {
  title: "PDF to Word Converter | YAJU",
  description: "Convert a PDF into an editable Word document and review the result online with YAJU.",
  alternates: { canonical: "/tools/pdf/pdf-to-word" },
};

export default function ToolRoutePage() {
  return (
    <ToolPage
      tool="pdf-to-word"
      backLink="/tools/pdf"
      backText="Back to PDF Tools"
    />
  );
}
