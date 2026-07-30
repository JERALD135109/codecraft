import { useState } from 'react';
import { Send } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Blog', href: '#blog' },
  { label: 'About', href: '#about' },
];

const serviceLinks = [
  'Website Development',
  'E-Commerce Development',
  'AI Development',
  'SaaS Development',
  'Mobile Apps',
  'UI/UX Design',
];

const legalLinks = ['Privacy Policy', 'Terms of Service', 'Refund Policy'];

const socials = ['LinkedIn', 'Twitter/X', 'Instagram', 'GitHub', 'Discord'];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="relative mt-10 border-t border-[var(--border)] pt-16">
      <div className="container-x px-5">
        {/* CTA */}
        <div className="glass mb-14 rounded-3xl p-8 text-center shadow-card md:p-12">
          <h2 className="font-display text-2xl font-800 sm:text-3xl md:text-4xl">
            Ready to craft your <span className="text-gradient">digital future?</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[var(--text-soft)]">
            Let's build a product that actually moves your business forward.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href="#quotation" className="btn-3d inline-flex items-center gap-2 rounded-full bg-emerald-500 px-7 py-3.5 text-sm font-600 text-black shadow-glow">
              Start Your Project
            </a>
            <a href="#contact" className="btn-3d inline-flex items-center gap-2 rounded-full glass px-7 py-3.5 text-sm font-600">
              Book Free Consultation
            </a>
          </div>
        </div>

        {/* Links */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <a href="#home" className="flex items-center gap-2.5">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-ink shadow-glow">
                <svg viewBox="0 0 64 64" className="h-5 w-5" fill="none">
                  <path d="M24 22L14 32l10 10" stroke="#00C853" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M40 22l10 10-10 10" stroke="#00C853" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M35 18l-6 28" stroke="#00C853" strokeWidth="5" strokeLinecap="round" />
                </svg>
              </div>
              <span className="font-display text-lg font-700">
                CodeCraft<span className="text-emerald-500"> Studio</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm text-[var(--text-soft)]">
              Crafting digital excellence. Websites, apps, AI, branding & marketing for ambitious teams worldwide.
            </p>
            <div className="mt-5">
              <h4 className="mb-2 text-xs font-600 uppercase tracking-wider text-[var(--text-soft)]">Newsletter</h4>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubscribed(true);
                  setEmail('');
                  setTimeout(() => setSubscribed(false), 2500);
                }}
                className="flex max-w-sm gap-2"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="flex-1 rounded-xl border border-[var(--border)] bg-transparent px-4 py-2.5 text-sm outline-none focus:border-emerald-500"
                />
                <button className="btn-3d grid place-items-center rounded-xl bg-emerald-500 px-4 text-black shadow-glow">
                  <Send className="h-4 w-4" />
                </button>
              </form>
              {subscribed && <p className="mt-2 text-xs text-emerald-500">Subscribed! Thank you.</p>}
            </div>
          </div>

          <FooterCol title="Quick Links" links={quickLinks} />
          <FooterCol title="Services" links={serviceLinks.map((s) => ({ label: s, href: '#services' }))} />
          <div>
            <h4 className="mb-3 text-sm font-700">Legal</h4>
            <ul className="space-y-2">
              {legalLinks.map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-[var(--text-soft)] transition-colors hover:text-emerald-500">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
            <h4 className="mb-3 mt-5 text-sm font-700">Social</h4>
            <div className="flex flex-wrap gap-2">
              {socials.map((s) => (
                <a
                  key={s}
                  href="#"
                  className="rounded-lg glass px-2.5 py-1.5 text-xs font-500 transition-all hover:scale-105 hover:text-emerald-500"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[var(--border)] py-6 text-xs text-[var(--text-soft)] sm:flex-row">
          <p>© {new Date().getFullYear()} CodeCraft Studio. All rights reserved.</p>
          <p>Crafted with precision in Bengaluru, India</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h4 className="mb-3 text-sm font-700">{title}</h4>
      <ul className="space-y-2">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} className="text-sm text-[var(--text-soft)] transition-colors hover:text-emerald-500">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
