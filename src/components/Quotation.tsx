import { useMemo, useState } from 'react';
import type jsPDFType from 'jspdf';
import { Download, Mail, MessageCircle, Printer, Save, FileText, Globe } from 'lucide-react';
import { currencies as fallbackCurrencies, type Currency } from '@/data/content';
import { useReveal } from '@/hooks/useAnimations';
import { cn, formatCurrency } from '@/lib/utils';
import { PDF_COLORS, PDF_FONT, registerPdfFont, drawSeal, roundedFill } from '@/lib/pdfDesign';
import MagneticButton from './ui/MagneticButton';
import quotationOptions from '@/content/quotationOptions.json';
import site from '@/content/site.json';

const websiteTypes = quotationOptions.websiteTypes;
const pageOptions = quotationOptions.pageOptions;
const featureOptions = quotationOptions.featureOptions;
const techOptions = quotationOptions.techOptions;
const urgencyOptions = quotationOptions.urgencyOptions;
const aiOptions = quotationOptions.aiOptions;
const seoOptions = quotationOptions.seoOptions;
const maintenanceOptions = quotationOptions.maintenanceOptions;
const hostingOptions = quotationOptions.hostingOptions;
const gstPercent = quotationOptions.gstPercent;

type Props = {
  currency: string;
  setCurrency: (c: string) => void;
  currencies?: Currency[];
  isLive?: boolean;
  lastUpdated?: Date | null;
};

export default function Quotation({
  currency,
  setCurrency,
  currencies = fallbackCurrencies,
  isLive = false,
  lastUpdated = null,
}: Props) {
  const revealRef = useReveal<HTMLDivElement>();
  const cur = currencies.find((c) => c.code === currency) ?? currencies[0];

  const updatedLabel = useMemo(() => {
    if (!lastUpdated) return null;
    const mins = Math.max(0, Math.round((Date.now() - lastUpdated.getTime()) / 60000));
    if (mins < 1) return 'just now';
    if (mins === 1) return '1 min ago';
    if (mins < 60) return `${mins} mins ago`;
    const hrs = Math.round(mins / 60);
    return `${hrs}h ago`;
  }, [lastUpdated]);

  const [websiteType, setWebsiteType] = useState(websiteTypes[1].label);
  const [pages, setPages] = useState(pageOptions[0].label);
  const [features, setFeatures] = useState<string[]>([featureOptions[0].label]);
  const [tech, setTech] = useState(techOptions[0].label);
  const [ai, setAi] = useState<string[]>([]);
  const [seo, setSeo] = useState<string[]>([]);
  const [maintenance, setMaintenance] = useState<string[]>([]);
  const [hosting, setHosting] = useState(hostingOptions[0].label);
  const [urgency, setUrgency] = useState(urgencyOptions[0].label);
  const [discount, setDiscount] = useState(0);
  const [saved, setSaved] = useState(false);

  const baseINR = useMemo(() => {
    let total = websiteTypes.find((w) => w.label === websiteType)?.price ?? 0;
    total += pageOptions.find((p) => p.label === pages)?.price ?? 0;
    features.forEach((f) => (total += featureOptions.find((o) => o.label === f)?.price ?? 0));
    total += techOptions.find((t) => t.label === tech)?.price ?? 0;
    ai.forEach((a) => (total += aiOptions.find((o) => o.label === a)?.price ?? 0));
    seo.forEach((s) => (total += seoOptions.find((o) => o.label === s)?.price ?? 0));
    maintenance.forEach((m) => (total += maintenanceOptions.find((o) => o.label === m)?.price ?? 0));
    total += hostingOptions.find((h) => h.label === hosting)?.price ?? 0;
    const mult = urgencyOptions.find((u) => u.label === urgency)?.multiplier ?? 1;
    return Math.round(total * mult);
  }, [websiteType, pages, features, tech, ai, seo, maintenance, hosting, urgency]);

  const subtotalINR = baseINR;
  const discountINR = Math.round((subtotalINR * discount) / 100);
  const taxableINR = subtotalINR - discountINR;
  const gstINR = Math.round(taxableINR * (gstPercent / 100));
  const totalINR = taxableINR + gstINR;

  const convert = (inr: number) => Math.round(inr * cur.rate);

  const toggle = (arr: string[], setArr: (v: string[]) => void, val: string) => {
    setArr(arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]);
  };

  const [pdfBusy, setPdfBusy] = useState(false);

  const generatePDF = async () => {
    setPdfBusy(true);
    try {
      const { default: jsPDF } = await import('jspdf');
      const doc: jsPDFType = new jsPDF({ unit: 'pt', format: 'a4' });
      await registerPdfFont(doc);

      const { ink, inkSoft, emerald, emeraldDark, gold, gray, light, white, border } = PDF_COLORS;
      const PAGE_W = doc.internal.pageSize.getWidth();
      const PAGE_H = doc.internal.pageSize.getHeight();
      const MARGIN = 40;

      // Outer decorative frame
      doc.setDrawColor(...border);
      doc.setLineWidth(0.75);
      doc.rect(16, 16, PAGE_W - 32, PAGE_H - 32, 'S');
      doc.setDrawColor(...gold);
      doc.setLineWidth(0.5);
      doc.rect(20, 20, PAGE_W - 40, PAGE_H - 40, 'S');

      // Header band
      const headerH = 118;
      roundedFill(doc, 24, 24, PAGE_W - 48, headerH, 0, ink);
      doc.setFillColor(...gold);
      doc.rect(24, 24 + headerH - 3, PAGE_W - 48, 3, 'F');

      doc.setFillColor(...emerald);
      doc.roundedRect(MARGIN + 6, 46, 46, 46, 10, 10, 'F');
      doc.setFont(PDF_FONT, 'bold');
      doc.setFontSize(18);
      doc.setTextColor(...ink);
      doc.text('CC', MARGIN + 29, 76, { align: 'center' });

      doc.setFont(PDF_FONT, 'bold');
      doc.setFontSize(22);
      doc.setTextColor(...white);
      doc.text('CodeCraft Studio', MARGIN + 66, 66);
      doc.setFont(PDF_FONT, 'normal');
      doc.setFontSize(10);
      doc.setTextColor(200, 208, 203);
      doc.text(site.brand.tagline, MARGIN + 66, 82);

      doc.setFont(PDF_FONT, 'bold');
      doc.setFontSize(20);
      doc.setTextColor(...emerald);
      doc.text('QUOTATION', PAGE_W - MARGIN, 62, { align: 'right' });
      doc.setFont(PDF_FONT, 'normal');
      doc.setFontSize(9);
      doc.setTextColor(200, 208, 203);
      const quoteNo = `QT-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const today = new Date();
      const validUntil = new Date(today.getTime() + 14 * 24 * 60 * 60 * 1000);
      doc.text(`Quote No: ${quoteNo}`, PAGE_W - MARGIN, 78, { align: 'right' });
      doc.text(`Date: ${today.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}`, PAGE_W - MARGIN, 92, { align: 'right' });
      doc.text(`Valid Until: ${validUntil.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}`, PAGE_W - MARGIN, 106, { align: 'right' });

      let y = 24 + headerH + 34;

      doc.setFont(PDF_FONT, 'bold');
      doc.setFontSize(11);
      doc.setTextColor(...ink);
      doc.text('PROJECT SPECIFICATION', MARGIN, y);
      doc.setDrawColor(...gold);
      doc.setLineWidth(1.2);
      doc.line(MARGIN, y + 5, MARGIN + 150, y + 5);
      y += 26;

      const rows: [string, string, string][] = [
        ['Website Type', websiteType, formatCurrency(convert(websiteTypes.find((w) => w.label === websiteType)?.price ?? 0), cur.symbol)],
        ['Pages', pages, formatCurrency(convert(pageOptions.find((p) => p.label === pages)?.price ?? 0), cur.symbol)],
        ['Technology', tech, formatCurrency(convert(techOptions.find((t) => t.label === tech)?.price ?? 0), cur.symbol)],
        ['Hosting', hosting, formatCurrency(convert(hostingOptions.find((h) => h.label === hosting)?.price ?? 0), cur.symbol)],
        ['Urgency', urgency, ''],
        ['Features', features.join(', ') || '—', ''],
        ['AI Features', ai.join(', ') || '—', ''],
        ['SEO', seo.join(', ') || '—', ''],
        ['Maintenance', maintenance.join(', ') || '—', ''],
      ].filter(([, value]) => value && value !== '—') as [string, string, string][];

      const tableX = MARGIN;
      const tableW = PAGE_W - MARGIN * 2;
      const col2X = tableX + tableW * 0.34;
      const col3X = tableX + tableW - 8;

      roundedFill(doc, tableX, y, tableW, 24, 4, inkSoft);
      doc.setFont(PDF_FONT, 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(...white);
      doc.text('ITEM', tableX + 10, y + 16);
      doc.text('SELECTION', col2X, y + 16);
      doc.text('AMOUNT', col3X, y + 16, { align: 'right' });
      y += 24;

      doc.setFont(PDF_FONT, 'normal');
      rows.forEach(([label, value, price], i) => {
        const wrapped = doc.splitTextToSize(value, col3X - col2X - 20);
        const rowH = Math.max(22, 14 * wrapped.length + 8);
        if (i % 2 === 0) {
          doc.setFillColor(...light);
          doc.rect(tableX, y, tableW, rowH, 'F');
        }
        doc.setFontSize(9.5);
        doc.setTextColor(...ink);
        doc.setFont(PDF_FONT, 'bold');
        doc.text(label, tableX + 10, y + 14);
        doc.setFont(PDF_FONT, 'normal');
        doc.setTextColor(...gray);
        doc.text(wrapped, col2X, y + 14);
        if (price) {
          doc.setTextColor(...ink);
          doc.text(price, col3X, y + 14, { align: 'right' });
        }
        y += rowH;
      });

      doc.setDrawColor(...border);
      doc.setLineWidth(0.75);
      doc.line(tableX, y, tableX + tableW, y);
      y += 24;

      const cardW = 240;
      const cardX = tableX + tableW - cardW;
      const summaryLines: [string, string][] = [
        ['Subtotal', formatCurrency(convert(subtotalINR), cur.symbol)],
        [`Discount (${discount}%)`, `- ${formatCurrency(convert(discountINR), cur.symbol)}`],
        [`GST (${gstPercent}%)`, formatCurrency(convert(gstINR), cur.symbol)],
      ];
      const cardH = summaryLines.length * 20 + 56;
      doc.setDrawColor(...border);
      doc.setFillColor(...white);
      doc.roundedRect(cardX, y, cardW, cardH, 8, 8, 'FD');

      let sy = y + 22;
      doc.setFont(PDF_FONT, 'normal');
      doc.setFontSize(9.5);
      summaryLines.forEach(([label, value]) => {
        doc.setTextColor(...gray);
        doc.text(label, cardX + 16, sy);
        doc.setTextColor(...ink);
        doc.text(value, cardX + cardW - 16, sy, { align: 'right' });
        sy += 20;
      });

      doc.setDrawColor(...border);
      doc.line(cardX + 16, sy - 6, cardX + cardW - 16, sy - 6);
      sy += 14;
      doc.setFont(PDF_FONT, 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(...ink);
      doc.text('TOTAL', cardX + 16, sy);
      doc.setFontSize(15);
      doc.setTextColor(...emeraldDark);
      doc.text(`${formatCurrency(convert(totalINR), cur.symbol)} ${cur.code}`, cardX + cardW - 16, sy, { align: 'right' });

      y = y + cardH + 40;

      const sealCx = MARGIN + 50;
      const sealCy = y + 10;
      drawSeal(doc, sealCx, sealCy, String(new Date().getFullYear()));

      doc.setFont(PDF_FONT, 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(...gray);
      doc.text('This is an estimate. Final pricing confirmed after consultation.', MARGIN + 110, y - 12);

      const sigX = PAGE_W - MARGIN - 190;
      doc.setDrawColor(...ink);
      doc.setLineWidth(0.75);
      doc.line(sigX, y + 14, sigX + 190, y + 14);
      doc.setFont(PDF_FONT, 'bold');
      doc.setFontSize(10);
      doc.setTextColor(...ink);
      doc.text('JERALD D', sigX + 95, y + 28, { align: 'center' });
      doc.setFont(PDF_FONT, 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(...gray);
      doc.text('Founder, CodeCraft Studio', sigX + 95, y + 40, { align: 'center' });

      const footY = PAGE_H - 46;
      doc.setDrawColor(...border);
      doc.line(MARGIN, footY - 14, PAGE_W - MARGIN, footY - 14);
      doc.setFont(PDF_FONT, 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(...gray);
      doc.text(`${site.contact.email}   •   ${site.contact.phone}   •   codecraftstudio.com`, PAGE_W / 2, footY, { align: 'center' });
      doc.setFontSize(7.5);
      doc.text('This quotation is valid for 14 days from the date above.', PAGE_W / 2, footY + 12, { align: 'center' });

      doc.save(`CodeCraft-Studio-Quotation-${Date.now()}.pdf`);
    } finally {
      setPdfBusy(false);
    }
  };

  const sendWhatsApp = () => {
    const msg = encodeURIComponent(
      `CodeCraft Studio Quotation\n\nWebsite: ${websiteType}\nPages: ${pages}\nTech: ${tech}\nFeatures: ${features.join(', ')}\nAI: ${ai.join(', ')}\nUrgency: ${urgency}\n\nSubtotal: ${formatCurrency(convert(subtotalINR), cur.symbol)}\nDiscount: ${discount}%\nGST: ${formatCurrency(convert(gstINR), cur.symbol)}\nTotal: ${formatCurrency(convert(totalINR), cur.symbol)} (${cur.code})`,
    );
    window.open(`${site.contact.whatsapp}?text=${msg}`, '_blank');
  };

  const sendEmail = () => {
    const subject = encodeURIComponent('Quotation Request - CodeCraft Studio');
    const body = encodeURIComponent(
      `I would like a quotation:\nWebsite: ${websiteType}\nPages: ${pages}\nTech: ${tech}\nFeatures: ${features.join(', ')}\nAI: ${ai.join(', ')}\nEstimated Total: ${formatCurrency(convert(totalINR), cur.symbol)} (${cur.code})`,
    );
    window.location.href = `mailto:${site.contact.formEndpointEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="quotation" className="section-pad">
      <div className="container-x">
        <div ref={revealRef} className="reveal mx-auto mb-10 max-w-2xl text-center">
          <div className="mb-3 text-sm font-600 uppercase tracking-widest text-emerald-500">Live Quotation</div>
          <h2 className="font-display text-3xl font-800 tracking-tight sm:text-4xl md:text-5xl">
            Get an instant <span className="text-gradient">quote</span>
          </h2>
          <p className="mt-4 text-[var(--text-soft)]">
            Select your requirements and watch the price update in real time. Multi-currency supported.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Options */}
          <div className="space-y-5 lg:col-span-2">
            {/* Currency selector */}
            <div className="glass rounded-2xl p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm font-600">
                <span className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-emerald-500" /> Currency
                </span>
                <span
                  className={cn(
                    'flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-600 uppercase tracking-wide',
                    isLive ? 'bg-emerald-500/10 text-emerald-500' : 'bg-white/5 text-[var(--text-soft)]',
                  )}
                >
                  <span
                    className={cn('h-1.5 w-1.5 rounded-full', isLive ? 'animate-pulse bg-emerald-500' : 'bg-[var(--text-soft)]')}
                  />
                  {isLive ? `Live rates${updatedLabel ? ` • ${updatedLabel}` : ''}` : 'Static rates'}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {currencies.map((c) => (
                  <button
                    key={c.code}
                    onClick={() => setCurrency(c.code)}
                    className={cn(
                      'rounded-lg px-3 py-1.5 text-xs font-600 transition-all',
                      c.code === currency ? 'bg-emerald-500 text-black' : 'glass text-[var(--text-soft)] hover:text-emerald-500',
                    )}
                  >
                    {c.code} {c.symbol}
                  </button>
                ))}
              </div>
            </div>

            <Group title="Website Type">
              {websiteTypes.map((o) => (
                <Chip key={o.label} active={websiteType === o.label} onClick={() => setWebsiteType(o.label)}>
                  {o.label}
                </Chip>
              ))}
            </Group>

            <Group title="Pages">
              {pageOptions.map((o) => (
                <Chip key={o.label} active={pages === o.label} onClick={() => setPages(o.label)}>
                  {o.label}
                </Chip>
              ))}
            </Group>

            <Group title="Features (multi-select)">
              {featureOptions.map((o) => (
                <Chip
                  key={o.label}
                  active={features.includes(o.label)}
                  onClick={() => toggle(features, setFeatures, o.label)}
                >
                  {o.label}
                </Chip>
              ))}
            </Group>

            <Group title="Technology">
              {techOptions.map((o) => (
                <Chip key={o.label} active={tech === o.label} onClick={() => setTech(o.label)}>
                  {o.label}
                </Chip>
              ))}
            </Group>

            <Group title="AI Features (multi-select)">
              {aiOptions.map((o) => (
                <Chip key={o.label} active={ai.includes(o.label)} onClick={() => toggle(ai, setAi, o.label)}>
                  {o.label}
                </Chip>
              ))}
            </Group>

            <Group title="SEO (multi-select)">
              {seoOptions.map((o) => (
                <Chip key={o.label} active={seo.includes(o.label)} onClick={() => toggle(seo, setSeo, o.label)}>
                  {o.label}
                </Chip>
              ))}
            </Group>

            <Group title="Maintenance (multi-select)">
              {maintenanceOptions.map((o) => (
                <Chip key={o.label} active={maintenance.includes(o.label)} onClick={() => toggle(maintenance, setMaintenance, o.label)}>
                  {o.label}
                </Chip>
              ))}
            </Group>

            <Group title="Hosting">
              {hostingOptions.map((o) => (
                <Chip key={o.label} active={hosting === o.label} onClick={() => setHosting(o.label)}>
                  {o.label}
                </Chip>
              ))}
            </Group>

            <Group title="Urgency">
              {urgencyOptions.map((o) => (
                <Chip key={o.label} active={urgency === o.label} onClick={() => setUrgency(o.label)}>
                  {o.label}
                </Chip>
              ))}
            </Group>

            <div className="glass rounded-2xl p-5">
              <label className="mb-2 block text-sm font-600">
                Discount: <span className="text-emerald-500">{discount}%</span>
              </label>
              <input
                type="range"
                min={0}
                max={30}
                value={discount}
                onChange={(e) => setDiscount(Number(e.target.value))}
                className="w-full accent-emerald-500"
              />
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 glass rounded-3xl p-6 shadow-card">
              <h3 className="font-display text-lg font-700">Quotation Summary</h3>
              <div className="mt-4 space-y-3 text-sm">
                <SumRow label="Subtotal" value={formatCurrency(convert(subtotalINR), cur.symbol)} />
                <SumRow label={`Discount (${discount}%)`} value={`- ${formatCurrency(convert(discountINR), cur.symbol)} `} />
                <SumRow label="GST (18%)" value={formatCurrency(convert(gstINR), cur.symbol)} />
                <div className="border-t border-[var(--border)] pt-3">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-base font-800">Total</span>
                    <span className="font-display text-2xl font-800 text-gradient">
                      {formatCurrency(convert(totalINR), cur.symbol)}
                    </span>
                  </div>
                  <div className="mt-1 text-right text-xs text-[var(--text-soft)]">{cur.code} • Estimated</div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2">
                <ActionBtn onClick={generatePDF} icon={<FileText className="h-4 w-4" />}>
                  {pdfBusy ? 'Generating…' : 'Generate PDF'}
                </ActionBtn>
                <ActionBtn onClick={sendEmail} icon={<Mail className="h-4 w-4" />}>Send Email</ActionBtn>
                <ActionBtn onClick={sendWhatsApp} icon={<MessageCircle className="h-4 w-4" />}>WhatsApp</ActionBtn>
                <ActionBtn onClick={() => window.print()} icon={<Printer className="h-4 w-4" />}>Print</ActionBtn>
                <ActionBtn onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 2000); }} icon={<Save className="h-4 w-4" />}>
                  {saved ? 'Saved!' : 'Save Quote'}
                </ActionBtn>
                <ActionBtn onClick={generatePDF} icon={<Download className="h-4 w-4" />}>
                  {pdfBusy ? 'Generating…' : 'Invoice'}
                </ActionBtn>
              </div>

              <div className="mt-5">
                <MagneticButton href="#contact" className="w-full">
                  Confirm & Book Consultation
                </MagneticButton>
              </div>
              <p className="mt-3 text-center text-xs text-[var(--text-soft)]">
                Live exchange rates. Final price confirmed after discovery call.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="glass rounded-2xl p-5">
      <h4 className="mb-3 text-sm font-600">{title}</h4>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'rounded-lg px-3.5 py-2 text-xs font-500 transition-all',
        active ? 'bg-emerald-500 text-black shadow-glow' : 'bg-emerald-500/5 text-[var(--text-soft)] hover:bg-emerald-500/10',
      )}
    >
      {children}
    </button>
  );
}

function SumRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-[var(--text-soft)]">{label}</span>
      <span className="font-600">{value}</span>
    </div>
  );
}

function ActionBtn({ onClick, icon, children }: { onClick: () => void; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500/10 px-3 py-2.5 text-xs font-600 text-emerald-500 transition-all hover:bg-emerald-500/20"
    >
      {icon} {children}
    </button>
  );
}
