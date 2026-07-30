import { jsPDF } from 'jspdf';
import fs from 'node:fs';
import { registerPdfFont, drawSeal, roundedFill, PDF_COLORS, PDF_FONT } from './src/lib/pdfDesign.ts';

const { ink, inkSoft, emerald, emeraldDark, gold, gray, light, white, border } = PDF_COLORS;

const doc = new jsPDF({ unit: 'pt', format: 'a4' });
await registerPdfFont(doc);
const PAGE_W = doc.internal.pageSize.getWidth();
const PAGE_H = doc.internal.pageSize.getHeight();
const MARGIN = 40;

doc.setDrawColor(...border);
doc.rect(16, 16, PAGE_W - 32, PAGE_H - 32, 'S');
doc.setDrawColor(...gold);
doc.rect(20, 20, PAGE_W - 40, PAGE_H - 40, 'S');

roundedFill(doc, 24, 24, PAGE_W - 48, 118, 0, ink);
doc.setFont(PDF_FONT, 'bold');
doc.setFontSize(22);
doc.setTextColor(...white);
doc.text('CodeCraft Studio', MARGIN + 66, 66);

drawSeal(doc, MARGIN + 50, 650, '2026');
doc.setFont(PDF_FONT, 'bold');
doc.setFontSize(15);
doc.setTextColor(...emeraldDark);
doc.text('₹1,15,463 INR', 400, 500, { align: 'right' });

fs.writeFileSync('/home/claude/work/integration.pdf', Buffer.from(doc.output('arraybuffer')));
console.log('ok');
