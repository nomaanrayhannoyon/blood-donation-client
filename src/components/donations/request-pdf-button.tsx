"use client";

import { Download } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { downloadDonationRequestPdf } from "@/lib/pdf";
import type { DonationRequestDetail } from "@/types/donation";

export function RequestPdfButton({
  request,
}: {
  request: DonationRequestDetail;
}) {
  const [error, setError] = useState<string | null>(null);

  function download() {
    try {
      setError(null);
      downloadDonationRequestPdf(request);
    } catch {
      setError("Could not generate the PDF. Please try again.");
    }
  }

  return (
    <div className="flex flex-col gap-1">
      <Button type="button" variant="outline" size="sm" onClick={download}>
        <Download aria-hidden="true" />
        Download PDF
      </Button>
      {error ? (
        <p role="alert" className="text-xs text-destructive">{error}</p>
      ) : null}
    </div>
  );
}
