import { jsPDF } from "jspdf";
import type { comparisonRows } from "./gradeComparison";
import type { gradeComparisonCopy } from "@/i18n/gradeComparisonCopy";

type ExportData = {
  family: string;
  grades: string[];
  rows: ReturnType<typeof comparisonRows>;
  labels: Record<string, string>;
  copy: (typeof gradeComparisonCopy)[keyof typeof gradeComparisonCopy];
  differences: boolean;
};

async function asset(url: string) {
  const response = await fetch(url);
  if (!response.ok) throw new Error("Comparison asset unavailable");
  return new Uint8Array(await response.arrayBuffer());
}

function formatUnits(text: string) {
  return text.replaceAll("degC", "°C").replaceAll("g/cm3", "g/cm³").replaceAll("kJ/m2", "kJ/m²");
}

export async function exportGradePdf({ family, grades, rows, labels, copy, differences }: ExportData) {
  const [font, logo] = await Promise.all([
    asset("/fonts/grade-pdf/NotoSansSC-Comparison.ttf"), asset("/platform-wordmark.png"),
  ]);
  const pdf = new jsPDF({ format: "a4", unit: "pt", compress: true, putOnlyUsedFonts: true });
  let binary = "";
  for (let i = 0; i < font.length; i += 8192) binary += String.fromCharCode(...font.subarray(i, i + 8192));
  pdf.addFileToVFS("Comparison.ttf", btoa(binary));
  pdf.addFont("Comparison.ttf", "Comparison", "normal");
  pdf.setFont("Comparison");
  const date = new Date().toISOString().slice(0, 10);
  const title = copy.pdfTitle + " · " + family;
  pdf.setProperties({ title: title + " | " + grades.join(", "), author: "Taiyi Polymer" });
  const left = 38, right = pdf.internal.pageSize.getWidth() - left;
  const width = right - left, labelWidth = 206, column = (width - labelWidth) / grades.length;
  const navy = "#0A223A", blue = "#0B5FB8", muted = "#445C73";
  const center = (i: number) => left + labelWidth + (i + 0.5) * column;
  const text = (value: string, x: number, y: number, size = 10, color = navy, align: "left" | "right" | "center" = "left") => {
    pdf.setFontSize(size).setTextColor(color).text(value, x, y, { align });
  };
  function wrap(value: string, max: number, size: number): string[] {
    if (!value) return [];
    pdf.setFontSize(size);
    return pdf.splitTextToSize(value, max);
  }
  function header() {
    pdf.addImage(logo, "PNG", left, 36, 132, 20, "platform");
    text("Taiyi Polymer   /   " + date, right, 50, 10, muted, "right");
    pdf.setDrawColor(blue).setLineWidth(1.6).line(left, 72, right, 72);
    text(title, left, 110, 22);
    text(differences ? copy.differences : copy.full, left, 133, 10, blue);
    pdf.setFillColor(navy).rect(left, 152, width, 34, "F");
    text(copy.property, left + 10, 174, 10, "#FFFFFF");
    grades.forEach((grade, i) => text(grade, center(i), 174, 10, "#FFFFFF", "center"));
    return 186;
  }
  let y = header();
  rows.forEach(({ label, unit, method, values }, index) => {
    const name = wrap(labels[label] ?? label, labelWidth - 20, 10);
    const spec = wrap(formatUnits([unit, labels[method] ?? method].filter(Boolean).join(" · ")), labelWidth - 20, 8.5);
    const cells = values.map((v) => wrap(v ?? "—", column - 10, 10));
    const height = Math.max(44, 18 + name.length * 13 + spec.length * 11, ...cells.map((c) => c.length * 14 + 16));
    if (y + height > 716) {
      pdf.addPage();
      y = header();
    }
    pdf.setFillColor(index % 2 ? "#F1F5F9" : "#FFFFFF").rect(left, y, width, height, "F");
    name.forEach((line, j) => text(line, left + 10, y + 17 + j * 13));
    spec.forEach((line, j) => text(line, left + 10, y + 17 + name.length * 13 + j * 11, 8.5, muted));
    cells.forEach((cell, i) => cell.forEach((line, j) =>
      text(line, center(i), y + height / 2 + 4 + (j - (cell.length - 1) / 2) * 14, 10, navy, "center")));
    y += height;
  });
  if (!rows.length) text(copy.same, left + 10, y + 30);
  const pages = pdf.getNumberOfPages();
  for (let page = 1; page <= pages; page++) {
    pdf.setPage(page);
    pdf.setDrawColor("#CFDCE8").setLineWidth(0.8).line(left, 731, right, 731);
    text(copy.disclaimer, left, 750, 10, blue);
    wrap(copy.note, width, 9).forEach((line, j) => text(line, left, 768 + j * 12, 9, muted));
    text("www.taiyipolymer.com", left, 810, 9, muted);
    text(page + " / " + pages, right, 810, 9, muted, "right");
  }
  pdf.save(["PLATFORM", family, ...grades, differences ? "diff" : "comparison", date].join("_") + ".pdf");
}
