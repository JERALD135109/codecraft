import { useEffect, useState } from 'react';
import { ArrowRight, Play, Calendar } from 'lucide-react';
import MagneticButton from './ui/MagneticButton';
import { useTilt } from '@/hooks/useAnimations';
import site from '@/content/site.json';

const phrases = [
  'Websites • Apps • AI • Branding • Marketing',
  'Crafting Digital Excellence',
  'We Build Powerful Digital Experiences',
];

function TypingText() {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = phrases[idx];
    let timeout: ReturnType<typeof setTimeout>;
    if (!deleting && text.length < full.length) {
      timeout = setTimeout(() => setText(full.slice(0, text.length + 1)), 45);
    } else if (!deleting && text.length === full.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(full.slice(0, text.length - 1)), 25);
    } else {
      setDeleting(false);
      setIdx((i) => (i + 1) % phrases.length);
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, idx]);

  return (
    <span className="text-gradient">
      {text}
      <span className="ml-0.5 inline-block w-0.5 bg-emerald-500 align-middle animate-blink" style={{ height: '1em' }} />
    </span>
  );
}

function LaptopMockup() {
  const { ref, tilt, onMove, onLeave } = useTilt<HTMLDivElement>();
  return (
    <div className="perspective" ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}>
      <div
        className="relative mx-auto transition-transform duration-200 ease-out"
        style={{ transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`, transformStyle: 'preserve-3d' }}
      >
        {/* Screen */}
        <div className="relative rounded-t-2xl border border-[var(--border)] bg-ink p-3 shadow-card" style={{ transform: 'translateZ(30px)' }}>
          <div className="overflow-hidden rounded-xl bg-gradient-to-br from-emerald-900/40 to-ink">
            {/* Browser bar */}
            <div className="flex items-center gap-1.5 border-b border-white/5 px-3 py-2">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
              <div className="ml-3 flex-1">
                <div className="rounded-md bg-white/5 px-2 py-1 text-[10px] text-white/40">codecraftstudio.com</div>
              </div>
            </div>
            {/* Content */}
            <div className="space-y-3 p-5">
              <div className="h-2 w-24 rounded-full bg-emerald-500/60" />
              <div className="h-5 w-48 rounded-full bg-white/10" />
              <div className="h-5 w-36 rounded-full bg-white/5" />
              <div className="mt-4 grid grid-cols-3 gap-2">
                <div className="h-16 rounded-lg bg-emerald-500/15 border border-emerald-500/20" />
                <div className="h-16 rounded-lg bg-white/5" />
                <div className="h-16 rounded-lg bg-white/5" />
              </div>
              <div className="mt-2 flex gap-2">
                <div className="h-7 w-24 rounded-full bg-emerald-500 shadow-glow" />
                <div className="h-7 w-24 rounded-full bg-white/10" />
              </div>
              <div className="grid grid-cols-4 gap-2 pt-2">
                <div className="h-1.5 rounded-full bg-white/10" />
                <div className="h-1.5 rounded-full bg-white/10" />
                <div className="h-1.5 rounded-full bg-white/10" />
                <div className="h-1.5 rounded-full bg-white/10" />
              </div>
            </div>
          </div>
        </div>
        {/* Base */}
        <div className="mx-auto h-2 w-[112%] -translate-x-[5%] rounded-b-xl bg-gradient-to-b from-ink-soft to-ink shadow-card" />
        {/* Reflection */}
        <div
          className="mx-auto mt-1 h-12 w-[80%] rounded-full opacity-30 blur-md"
          style={{ background: 'radial-gradient(closest-side, rgba(0,200,83,0.4), transparent)' }}
        />
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-32 pb-16">
      {/* Floating shapes */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[8%] top-[20%] h-24 w-24 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 animate-float-slow" style={{ transform: 'rotate(15deg)' }} />
        <div className="absolute right-[10%] top-[15%] h-16 w-16 rounded-full border border-emerald-500/30 bg-emerald-500/5 animate-float-mid" />
        <div className="absolute bottom-[20%] left-[15%] h-20 w-20 rounded-xl border border-white/10 animate-float-mid" style={{ transform: 'rotate(-12deg)' }} />
        <div className="absolute bottom-[25%] right-[18%] h-12 w-12 rounded-full bg-emerald-500/10 animate-float-slow" />
        <div className="absolute left-[45%] top-[12%] h-8 w-8 rounded-lg border border-emerald-500/40 animate-spin-slow" />
      </div>

      <div className="container-x grid items-center gap-12 px-5 lg:grid-cols-2">
        {/* Left */}
        <div className="text-center lg:text-left">
          <div className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-500 text-emerald-500">
            <span className="h-2 w-2 animate-pulse-glow rounded-full bg-emerald-500" />
            Available for new projects
          </div>
          <h1 className="font-display text-4xl font-800 leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
            We Build <br className="hidden sm:block" />
            <span className="text-gradient">Powerful</span> Digital Experiences
          </h1>
          <p className="mt-5 text-lg font-500 text-[var(--text-soft)]">
            <TypingText />
          </p>
          <p className="mx-auto mt-4 max-w-xl text-base text-[var(--text-soft)] lg:mx-0">
            We design and develop premium websites, apps, AI products, and brand identities for startups and enterprises worldwide.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <MagneticButton href="#quotation" size="lg">
              Start Your Project <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton href="#portfolio" variant="ghost" size="lg">
              <Play className="h-4 w-4" /> View Portfolio
            </MagneticButton>
            <MagneticButton href="#contact" variant="outline" size="lg">
              <Calendar className="h-4 w-4" /> Book Free Consultation
            </MagneticButton>
          </div>

          {/* Trust badges */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 lg:justify-start">
            {site.hero.trustBadges.map((b) => (
              <div key={b} className="text-xs font-500 text-[var(--text-soft)]">
                {b}
              </div>
            ))}
          </div>
        </div>

        {/* Right - laptop */}
        <div className="relative">
          <LaptopMockup />
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-[var(--border)] p-1">
          <div className="h-2 w-1 animate-bounce rounded-full bg-emerald-500" />
        </div>
      </div>
    </section>
  );
}
