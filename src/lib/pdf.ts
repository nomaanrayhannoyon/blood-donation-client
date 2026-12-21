import type { DonationRequestDetail } from "@/types/donation";

interface PdfTextLine {
  text: string;
  bold?: boolean;
  size?: number;
  gap?: number;
}

const PAGE_WIDTH = 595;
const PAGE_HEIGHT = 842;
const MARGIN = 56;

function escapePdfText(value: string): string {
  return value
    .replace(/[^\x20-\x7E]/g, "?")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrap(text: string, max = 88): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length === 0) return [""];
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    if (current.length + word.length + 1 > max && current) {
      lines.push(current);
      current = word;
    } else {
      current = current ? `${current} ${word}` : word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/** Minimal, dependency-free single-page PDF writer for text content. */
function buildPdf(lines: PdfTextLine[]): Uint8Array {
  let y = PAGE_HEIGHT - MARGIN;
  let content = "";

  for (const line of lines) {
    const font = line.bold ? "/F2" : "/F1";
    const size = line.size ?? 11;
    for (const part of wrap(line.text)) {
      if (y < MARGIN + 20) break;
      content += `BT ${font} ${size} Tf ${MARGIN} ${y} Td (${escapePdfText(part)}) Tj ET\n`;
      y -= (line.gap ?? 1.35) * size;
    }
    y -= line.bold ? 6 : 2;
  }

  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_WIDTH} ${PAGE_HEIGHT}] ` +
      "/Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
    `<< /Length ${content.length} >>\nstream\n${content}endstream`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [];
  objects.forEach((object, index) => {
    offsets.push(pdf.length);
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const offset of offsets) {
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\n`;
  pdf += `startxref\n${xrefOffset}\n%%EOF`;

  return new TextEncoder().encode(pdf);
}

export function buildDonationRequestPdf(request: DonationRequestDetail): Uint8Array {
  const created = new Date(request.createdAt).toISOString().slice(0, 10);
  return buildPdf([
    { text: "VitalDrop - Donation Request", bold: true, size: 18 },
    { text: `Request ID: ${request.id}`, size: 10 },
    { text: `Generated: ${created}`, size: 10, gap: 1.8 },
    { text: "Request details", bold: true, size: 13, gap: 1.6 },
    { text: `Recipient: ${request.recipientName}` },
    { text: `Blood group: ${request.bloodGroup}` },
    { text: `Status: ${request.status}` },
    { text: `Date: ${new Date(request.donationDate).toLocaleDateString()}` },
    { text: `Time: ${request.donationTime}` },
    { text: `District / Upazila: ${request.district}, ${request.upazila}` },
    { text: `Hospital: ${request.hospital}` },
    { text: `Address: ${request.address}` },
    { text: `Message: ${request.message ?? "-"}` },
    { text: "Requester", bold: true, size: 13, gap: 1.6 },
    { text: `Name: ${request.requester.name}` },
    { text: `Email: ${request.requester.email}` },
    { text: `Phone: ${request.requester.phone ?? "-"}` },
    { text: `Requester blood group: ${request.requester.bloodGroup ?? "-"}` },
    {
      text: "General information only. Contact your blood bank for medical guidance.",
      size: 9,
      gap: 1.6,
    },
  ]);
}

export function downloadDonationRequestPdf(request: DonationRequestDetail): void {
  const bytes = buildDonationRequestPdf(request);
  const blob = new Blob([bytes as BlobPart], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `vitaldrop-request-${request.id}.pdf`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}
