import { useEffect, useState } from 'react';
import { Menu, X, Moon, Sun, Globe, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import MagneticButton from './ui/MagneticButton';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Student Projects', href: '#student-projects' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Quotation', href: '#quotation' },
  { label: 'Demo', href: '#demo' },
  { label: 'Case Studies', href: '#case-studies' },
  { label: 'About', href: '#about' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
];

const languages = ['English', 'हिन्दी', 'Español', 'Français', 'Deutsch', 'العربية', '中文', '日本語'];

type Props = {
  dark: boolean;
  setDark: (v: boolean) => void;
  lang: string;
  setLang: (v: string) => void;
};

export default function Navbar({ dark, setDark, lang, setLang }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled ? 'py-2' : 'py-4',
      )}
    >
      <div className="container-x px-4">
        <nav
          className={cn(
            'flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300',
            scrolled ? 'glass shadow-card' : 'bg-transparent',
          )}
        >
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-ink shadow-glow">
              <svg viewBox="0 0 64 64" className="h-5 w-5" fill="none">
                <path d="M24 22L14 32l10 10" stroke="#00C853" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M40 22l10 10-10 10" stroke="#00C853" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M35 18l-6 28" stroke="#00C853" strokeWidth="5" strokeLinecap="round" />
              </svg>
            </div>
            <span className="font-display text-lg font-700 tracking-tight">
              CodeCraft<span className="text-emerald-500"> Studio</span>
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.slice(0, 7).map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-lg px-3 py-2 text-sm font-500 text-[var(--text-soft)] transition-colors hover:text-emerald-500"
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <a
              href="#login"
              className="hidden rounded-lg px-3 py-2 text-sm font-500 text-[var(--text-soft)] transition-colors hover:text-emerald-500 md:block"
            >
              Login
            </a>

            {/* Language */}
            <div className="relative hidden sm:block">
              <button
                onClick={() => setLangOpen((v) => !v)}
                className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-500 text-[var(--text-soft)] transition-colors hover:text-emerald-500"
              >
                <Globe className="h-4 w-4" />
                {lang}
                <ChevronDown className="h-3 w-3" />
              </button>
              {langOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setLangOpen(false)} />
                  <div className="glass absolute right-0 z-20 mt-2 w-36 rounded-xl p-1.5 shadow-card">
                    {languages.map((l) => (
                      <button
                        key={l}
                        onClick={() => {
                          setLang(l);
                          setLangOpen(false);
                        }}
                        className={cn(
                          'block w-full rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-emerald-500/10',
                          l === lang && 'text-emerald-500',
                        )}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Dark mode */}
            <button
              onClick={() => setDark(!dark)}
              className="grid h-9 w-9 place-items-center rounded-lg glass transition-colors hover:text-emerald-500"
              aria-label="Toggle dark mode"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <MagneticButton href="#quotation" size="sm" className="hidden sm:inline-flex">
              Get Quote
            </MagneticButton>

            <button
              onClick={() => setOpen((v) => !v)}
              className="grid h-9 w-9 place-items-center rounded-lg glass lg:hidden"
              aria-label="Menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        {open && (
          <div className="glass mt-2 rounded-2xl p-3 shadow-card lg:hidden">
            <div className="grid grid-cols-2 gap-1">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-500 text-[var(--text-soft)] transition-colors hover:bg-emerald-500/10 hover:text-emerald-500"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#login"
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-500 text-[var(--text-soft)] transition-colors hover:bg-emerald-500/10"
              >
                Login
              </a>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-3">
              {languages.map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={cn(
                    'rounded-lg px-2.5 py-1 text-xs transition-colors',
                    l === lang ? 'bg-emerald-500/15 text-emerald-500' : 'text-[var(--text-soft)]',
                  )}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
