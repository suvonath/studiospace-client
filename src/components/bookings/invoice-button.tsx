"use client";

import { toast } from "sonner";
import { FileDown } from "lucide-react";
import { jsPDF } from "jspdf";

import { Button } from "@/components/ui/button";
import { errorMessage } from "@/lib/api";
import type { Booking } from "@/types/booking";

const ACCENT: [number, number, number] = [200, 117, 69];
const INK: [number, number, number] = [23, 23, 23];
const MUTED: [number, number, number] = [115, 115, 115];

function money(value: number): string {
  return `$${value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function hoursBetween(start: string, end: string): number {
  const toMinutes = (value: string) => {
    const [h, m] = value.split(":").map(Number);
    return h * 60 + m;
  };
  return (toMinutes(end) - toMinutes(start)) / 60;
}

/** Optional feature — generates a printable PDF booking invoice with jsPDF. */
export function buildInvoicePdf(booking: Booking): jsPDF {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 44;

  // Brand band
  doc.setFillColor(...ACCENT);
  doc.rect(0, 0, pageWidth, 108, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(26);
  doc.text("StudioSpace", margin, 52);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.text("Booking invoice", margin, 72);
  doc.text(`Issued ${formatDate(booking.createdAt)}`, pageWidth - margin, 72, {
    align: "right",
  });

  // Status pill
  doc.setFontSize(10);
  doc.setFont("helvetica", "bold");
  const statusText = booking.status.toUpperCase();
  const pillWidth = doc.getTextWidth(statusText) + 20;
  doc.setFillColor(...INK);
  doc.roundedRect(pageWidth - margin - pillWidth, 34, pillWidth, 22, 6, 6, "F");
  doc.setTextColor(255, 255, 255);
  doc.text(statusText, pageWidth - margin - pillWidth / 2, 48, {
    align: "center",
  });

  let y = 156;

  const label = (text: string) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(...MUTED);
    doc.text(text.toUpperCase(), margin, y);
  };

  // Studio block
  doc.setDrawColor(231, 227, 220);
  doc.setLineWidth(1);
  doc.roundedRect(margin, y - 14, pageWidth - margin * 2, 76, 8, 8, "S");
  y += 6;

  label("Studio");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(14);
  doc.setTextColor(...INK);
  doc.text(booking.studioTitle, margin + 14, y + 16);

  doc.setFontSize(10);
  doc.setTextColor(...MUTED);
  doc.text(booking.studioLocation, margin + 14, y + 34);
  y += 62;

  // Details grid
  const colWidth = (pageWidth - margin * 2) / 3;

  const column = (index: number, head: string, body: string) => {
    const x = margin + colWidth * index;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(...MUTED);
    doc.text(head.toUpperCase(), x, y);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.setTextColor(...INK);
    doc.text(body, x, y + 16);
  };

  column(0, "Date", formatDate(booking.date));
  column(1, "Time", `${booking.startTime} – ${booking.endTime}`);
  column(2, "Reference", booking._id.slice(-8).toUpperCase());

  y += 46;

  column(0, "Hourly rate", money(booking.hourlyRate));
  const hours = hoursBetween(booking.startTime, booking.endTime);
  column(1, "Duration", `${hours} ${hours === 1 ? "hour" : "hours"}`);
  column(2, "Booked by", booking.renterName);

  y += 54;

  // Totals
  const boxX = margin;
  const boxWidth = pageWidth - margin * 2;

  doc.setDrawColor(231, 227, 220);
  doc.roundedRect(boxX, y, boxWidth, 118, 8, 8, "S");

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(...MUTED);
  doc.text("Subtotal", boxX + 16, y + 30);
  doc.setTextColor(...INK);
  doc.text(money(booking.totalAmount), boxX + boxWidth - 16, y + 30, {
    align: "right",
  });

  doc.setTextColor(...MUTED);
  doc.text("Taxes & fees", boxX + 16, y + 54);
  doc.setTextColor(...INK);
  doc.text(money(0), boxX + boxWidth - 16, y + 54, { align: "right" });

  doc.setDrawColor(231, 227, 220);
  doc.line(boxX + 16, y + 68, boxX + boxWidth - 16, y + 68);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(...INK);
  doc.text("Total", boxX + 16, y + 94);
  doc.setTextColor(...ACCENT);
  doc.text(money(booking.totalAmount), boxX + boxWidth - 16, y + 94, {
    align: "right",
  });

  // Footer
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(...MUTED);
  doc.text(
    "StudioSpace · peer-to-peer creative workspace booking",
    margin,
    pageHeight - 40,
    { align: "left" },
  );
  doc.text(
    "Payment is settled directly with the host. This invoice is a record of the reservation.",
    pageWidth - margin,
    pageHeight - 40,
    { align: "right" },
  );

  return doc;
}

export function InvoiceButton({ booking }: { booking: Booking }) {
  const handleDownload = async () => {
    try {
      const doc = buildInvoicePdf(booking);
      doc.save(
        `studiospace-invoice-${booking.studioTitle
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "")}-${booking.date}.pdf`,
      );
      toast.success("Invoice downloaded");
    } catch (error) {
      toast.error(errorMessage(error, "Could not generate the invoice"));
    }
  };

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      className="gap-1.5"
      onClick={() => void handleDownload()}
    >
      <FileDown size={14} />
      Invoice
    </Button>
  );
}
