import { Star, Quote } from 'lucide-react';
import { testimonials } from '@/data/testimonials';
import { useReveal } from '@/hooks/useAnimations';

export default function Testimonials() {
  const revealRef = useReveal<HTMLDivElement>();
  return (
    <section id="case-studies" className="section-pad">
      <div className="container-x">
        <div ref={revealRef} className="reveal mx-auto mb-12 max-w-2xl text-center">
          <div className="mb-3 text-sm font-600 uppercase tracking-widest text-emerald-500">Testimonials</div>
          <h2 className="font-display text-3xl font-800 tracking-tight sm:text-4xl md:text-5xl">
            Loved by <span className="text-gradient">clients worldwide</span>
          </h2>
          <p className="mt-3 text-xs text-[var(--text-soft)]">
            Illustrative example reviews — real client testimonials will replace these as projects are delivered.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="group relative overflow-hidden rounded-3xl glass p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
            >
              <Quote className="absolute right-4 top-4 h-10 w-10 text-emerald-500/10" />
              <div className="flex items-center gap-1 text-emerald-500">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-soft)]">"{t.text}"</p>
              <div className="mt-5 flex items-center gap-3">
                <img src={t.avatar} alt={t.name} loading="lazy" className="h-11 w-11 rounded-full object-cover" />
                <div>
                  <div className="text-sm font-700">{t.name}</div>
                  <div className="text-xs text-[var(--text-soft)]">
                    {t.role}, {t.company}
                  </div>
                </div>
                <span className="ml-auto rounded-md bg-emerald-500/10 px-2 py-1 text-[10px] font-600 text-emerald-500">
                  {t.source}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
