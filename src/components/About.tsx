import { Target, Eye, Heart } from 'lucide-react';
import { technologies } from '@/data/content';
import { useReveal } from '@/hooks/useAnimations';
import site from '@/content/site.json';

const valueIcons = [Target, Eye, Heart];

export default function About() {
  const revealRef = useReveal<HTMLDivElement>();
  return (
    <section id="about" className="section-pad">
      <div className="container-x">
        <div ref={revealRef} className="reveal mx-auto mb-12 max-w-2xl text-center">
          <div className="mb-3 text-sm font-600 uppercase tracking-widest text-emerald-500">{site.about.eyebrow}</div>
          <h2 className="font-display text-3xl font-800 tracking-tight sm:text-4xl md:text-5xl">
            Crafting <span className="text-gradient">digital excellence</span>
          </h2>
          <p className="mt-4 text-[var(--text-soft)]">{site.about.intro}</p>
        </div>

        {/* Values */}
        <div className="grid gap-5 md:grid-cols-3">
          {site.about.values.map((v, i) => {
            const Icon = valueIcons[i] ?? Target;
            return (
              <div key={v.title} className="glass rounded-3xl p-6 text-center transition-all hover:-translate-y-1 hover:shadow-glow">
                <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-emerald-500/10 text-emerald-500">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="font-display text-lg font-700">{v.title}</h3>
                <p className="mt-2 text-sm text-[var(--text-soft)]">{v.text}</p>
              </div>
            );
          })}
        </div>

        {/* Timeline */}
        <div className="mt-16">
          <h3 className="mb-8 text-center font-display text-2xl font-800">Our Journey</h3>
          <div className="relative mx-auto max-w-3xl">
            <div className="absolute left-4 top-0 h-full w-0.5 bg-emerald-500/20 md:left-1/2" />
            {site.about.milestones.map((m, i) => (
              <div key={m.year} className={`relative mb-8 flex gap-6 md:gap-0 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="hidden md:block md:w-1/2" />
                <div className="absolute left-4 z-10 h-3 w-3 rounded-full bg-emerald-500 shadow-glow md:left-1/2 md:-translate-x-1/2" />
                <div className={`ml-10 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-10 md:text-right' : 'md:pl-10'}`}>
                  <div className="glass rounded-2xl p-5">
                    <div className="font-display text-lg font-800 text-emerald-500">{m.year}</div>
                    <h4 className="mt-1 font-600">{m.title}</h4>
                    <p className="mt-1 text-sm text-[var(--text-soft)]">{m.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Honesty note */}
        <p className="mx-auto mt-10 max-w-2xl text-center text-xs text-[var(--text-soft)]">{site.about.disclaimer}</p>

        {/* Technologies */}
        <div className="mt-16">
          <h3 className="mb-6 text-center font-display text-2xl font-800">Technologies We Master</h3>
          <div className="flex flex-wrap justify-center gap-2.5">
            {technologies.map((t) => (
              <span
                key={t.name}
                className="rounded-xl glass px-4 py-2 text-sm font-500 transition-all hover:scale-105 hover:border-emerald-500/40 hover:text-emerald-500"
              >
                {t.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
