import { useState } from 'react';
import { Search, Plus, Minus } from 'lucide-react';
import { faqs } from '@/data/testimonials';
import { useReveal } from '@/hooks/useAnimations';
import { cn } from '@/lib/utils';

export default function FAQ() {
  const revealRef = useReveal<HTMLDivElement>();
  const [open, setOpen] = useState<number | null>(0);
  const [query, setQuery] = useState('');

  const filtered = faqs.filter(
    (f) => f.q.toLowerCase().includes(query.toLowerCase()) || f.a.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <section id="faq" className="section-pad">
      <div className="container-x">
        <div ref={revealRef} className="reveal mx-auto mb-10 max-w-2xl text-center">
          <div className="mb-3 text-sm font-600 uppercase tracking-widest text-emerald-500">FAQ</div>
          <h2 className="font-display text-3xl font-800 tracking-tight sm:text-4xl md:text-5xl">
            Questions? <span className="text-gradient">Answered.</span>
          </h2>
        </div>

        <div className="mx-auto max-w-2xl">
          <div className="glass mb-6 flex items-center gap-2 rounded-full px-5 py-3">
            <Search className="h-4 w-4 text-emerald-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions..."
              className="flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--text-soft)]"
            />
          </div>

          <div className="space-y-3">
            {filtered.map((f, i) => (
              <div key={i} className="glass overflow-hidden rounded-2xl">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-sm font-600">{f.q}</span>
                  <span className={cn('grid h-7 w-7 shrink-0 place-items-center rounded-full transition-colors', open === i ? 'bg-emerald-500 text-black' : 'bg-emerald-500/10 text-emerald-500')}>
                    {open === i ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                <div
                  className={cn(
                    'grid transition-all duration-300',
                    open === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-4 text-sm text-[var(--text-soft)]">{f.a}</p>
                  </div>
                </div>
              </div>
            ))}
            {filtered.length === 0 && (
              <p className="py-8 text-center text-sm text-[var(--text-soft)]">No results found.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
