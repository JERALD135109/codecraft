import { ExternalLink } from 'lucide-react';
import { demoTemplates } from '@/data/demos';
import { useReveal } from '@/hooks/useAnimations';

export default function Demo() {
  const revealRef = useReveal<HTMLDivElement>();
  return (
    <section id="demo" className="section-pad">
      <div className="container-x">
        <div ref={revealRef} className="reveal mx-auto mb-10 max-w-2xl text-center">
          <div className="mb-3 text-sm font-600 uppercase tracking-widest text-emerald-500">Demo Templates</div>
          <h2 className="font-display text-3xl font-800 tracking-tight sm:text-4xl md:text-5xl">
            Preview <span className="text-gradient">25+ ready-made</span> templates
          </h2>
          <p className="mt-4 text-[var(--text-soft)]">
            Click any template to see a live demo. Each is fully customizable to your brand.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {demoTemplates.map((d) => (
            <a
              key={d.id}
              href="#demo"
              className="group relative overflow-hidden rounded-2xl glass transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={d.image}
                  alt={d.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
                  <span className="flex items-center gap-1.5 rounded-full bg-emerald-500 px-4 py-2 text-xs font-600 text-black">
                    <ExternalLink className="h-3.5 w-3.5" /> Open Demo
                  </span>
                </div>
              </div>
              <div className="p-3">
                <div className="text-xs font-500 text-emerald-500">{d.category}</div>
                <h3 className="mt-0.5 font-display text-sm font-700">{d.name}</h3>
                <p className="mt-1 line-clamp-1 text-xs text-[var(--text-soft)]">{d.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
