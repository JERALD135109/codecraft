import type { jsPDF } from 'jspdf';

export const PDF_COLORS = {
  ink: [10, 15, 13] as [number, number, number],
  inkSoft: [30, 38, 34] as [number, number, number],
  emerald: [0, 160, 69] as [number, number, number],
  emeraldDark: [0, 110, 48] as [number, number, number],
  gold: [196, 155, 60] as [number, number, number],
  gray: [110, 116, 112] as [number, number, number],
  light: [246, 248, 246] as [number, number, number],
  white: [255, 255, 255] as [number, number, number],
  border: [223, 228, 224] as [number, number, number],
};

export const PDF_FONT = 'DejaVuSans';

export async function registerPdfFont(doc: jsPDF) {
  const { DEJAVU_SANS_REGULAR_BASE64, DEJAVU_SANS_BOLD_BASE64 } = await import('./pdfFonts');
  doc.addFileToVFS('DejaVuSans.ttf', DEJAVU_SANS_REGULAR_BASE64);
  doc.addFont('DejaVuSans.ttf', PDF_FONT, 'normal');
  doc.addFileToVFS('DejaVuSans-Bold.ttf', DEJAVU_SANS_BOLD_BASE64);
  doc.addFont('DejaVuSans-Bold.ttf', PDF_FONT, 'bold');
  doc.setFont(PDF_FONT, 'normal');
}

function stampArc(
  doc: jsPDF,
  cx: number,
  cy: number,
  radius: number,
  text: string,
  startDeg: number,
  dir: 1 | -1,
  fontSize: number,
  color: [number, number, number],
) {
  doc.setFont(PDF_FONT, 'bold');
  doc.setFontSize(fontSize);
  doc.setTextColor(...color);
  const avgCharDeg = ((fontSize * 0.62 * 180) / (Math.PI * radius)) * 1.15;
  let angle = startDeg;
  text.split('').forEach((ch) => {
    const rad = (angle * Math.PI) / 180;
    const x = cx + radius * Math.cos(rad);
    const y = cy + radius * Math.sin(rad);
    const rotation = -(angle - 90) * dir;
    doc.text(ch, x, y, { angle: rotation, align: 'center' });
    angle += avgCharDeg * dir;
  });
}

/** Draws a rotary "official seal" stamp graphic at the given center point. */
export function drawSeal(doc: jsPDF, cx: number, cy: number, yearLabel: string) {
  doc.saveGraphicsState();
  // @ts-expect-error jsPDF GState is not in the base type defs
  const gState = new doc.GState({ opacity: 0.92 });
  doc.setGState(gState);

  doc.setDrawColor(...PDF_COLORS.emeraldDark);
  doc.setLineWidth(1.4);
  doc.circle(cx, cy, 46, 'S');
  doc.setLineWidth(0.6);
  doc.circle(cx, cy, 40, 'S');
  doc.circle(cx, cy, 24, 'S');

  stampArc(doc, cx, cy, 33, '\u2605 CODECRAFT STUDIO \u2605', -178, 1, 6.6, PDF_COLORS.emeraldDark);
  stampArc(doc, cx, cy, 33, 'VERIFIED QUOTATION', 2, 1, 6.6, PDF_COLORS.emeraldDark);

  doc.setFont(PDF_FONT, 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...PDF_COLORS.emeraldDark);
  doc.text('EST.', cx, cy - 4, { align: 'center' });
  doc.setFontSize(11);
  doc.text(yearLabel, cx, cy + 8, { align: 'center' });

  doc.restoreGraphicsState();
}

export function roundedFill(
  doc: jsPDF,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  color: [number, number, number],
) {
  doc.setFillColor(...color);
  doc.roundedRect(x, y, w, h, r, r, 'F');
}
