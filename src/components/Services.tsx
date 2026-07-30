import { ArrowRight, Check } from 'lucide-react';
import { services } from '@/data/services';
import MagneticButton from './ui/MagneticButton';
import { useReveal } from '@/hooks/useAnimations';
import { formatCurrency } from '@/lib/utils';

export default function Services() {
  const revealRef = useReveal<HTMLDivElement>();
  return (
    <section id="services" className="section-pad">
      <div className="container-x">
        <div ref={revealRef} className="reveal mx-auto mb-14 max-w-2xl text-center">
          <div className="mb-3 text-sm font-600 uppercase tracking-widest text-emerald-500">Our Services</div>
          <h2 className="font-display text-3xl font-800 tracking-tight sm:text-4xl md:text-5xl">
            Everything you need to <span className="text-gradient">launch & scale</span>
          </h2>
          <p className="mt-4 text-[var(--text-soft)]">
            From a single landing page to a full enterprise platform — we cover the entire digital spectrum.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((s) => (
            <ServiceCard key={s.id} service={s} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service }: { service: (typeof services)[number] }) {
  const Icon = service.icon;
  return (
    <div
      className="group relative overflow-hidden rounded-3xl glass p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-glow"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
        style={{ background: 'radial-gradient(300px circle at var(--mx) var(--my), rgba(0,200,83,0.12), transparent 40%)' }}
      />
      <div className="relative">
        <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-emerald-500/10 text-emerald-500 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
          <Icon className="h-7 w-7" />
        </div>
        <h3 className="font-display text-lg font-700">{service.title}</h3>
        <p className="mt-2 text-sm text-[var(--text-soft)]">{service.blurb}</p>
        <ul className="mt-4 space-y-1.5">
          {service.features.slice(0, 3).map((f) => (
            <li key={f} className="flex items-center gap-2 text-xs text-[var(--text-soft)]">
              <Check className="h-3.5 w-3.5 text-emerald-500" /> {f}
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs text-[var(--text-soft)]">
            From <span className="font-700 text-[var(--text)]">{formatCurrency(service.startingPrice, '$')}</span>
          </span>
        </div>
        <div className="mt-4 flex gap-2">
          <MagneticButton href="#quotation" size="sm" className="flex-1">
            View Details <ArrowRight className="h-3.5 w-3.5" />
          </MagneticButton>
          <MagneticButton href="#quotation" variant="outline" size="sm">
            Get Quote
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}
