import { useState } from 'react';
import { ExternalLink, Github, Star, Clock, DollarSign } from 'lucide-react';
import { projects, type Project } from '@/data/projects';
import { useReveal } from '@/hooks/useAnimations';
import { cn } from '@/lib/utils';

const filters = ['All', 'Website', 'App', 'AI', 'Branding', 'Graphics'] as const;

export default function Portfolio() {
  const [active, setActive] = useState<(typeof filters)[number]>('All');
  const [selected, setSelected] = useState<Project | null>(null);
  const revealRef = useReveal<HTMLDivElement>();

  const filtered = active === 'All' ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="portfolio" className="section-pad">
      <div className="container-x">
        <div ref={revealRef} className="reveal mx-auto mb-10 max-w-2xl text-center">
          <div className="mb-3 text-sm font-600 uppercase tracking-widest text-emerald-500">Portfolio</div>
          <h2 className="font-display text-3xl font-800 tracking-tight sm:text-4xl md:text-5xl">
            Work that <span className="text-gradient">speaks for itself</span>
          </h2>
          <p className="mt-3 text-xs text-[var(--text-soft)]">
            Concept builds and practice projects — client case studies will be added as they're delivered.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={cn(
                'rounded-full px-5 py-2 text-sm font-500 transition-all',
                active === f
                  ? 'bg-emerald-500 text-black shadow-glow'
                  : 'glass text-[var(--text-soft)] hover:text-emerald-500',
              )}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <button
              key={p.id}
              onClick={() => setSelected(p)}
              className="group relative overflow-hidden rounded-3xl glass text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute left-3 top-3 rounded-full bg-emerald-500/90 px-3 py-1 text-xs font-600 text-black">
                  {p.category}
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg font-700">{p.title}</h3>
                <p className="mt-1.5 line-clamp-2 text-sm text-[var(--text-soft)]">{p.description}</p>
                <div className="mt-3 flex items-center gap-1 text-emerald-500">
                  {Array.from({ length: p.review.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div
        className="glass relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 shadow-card"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full glass hover:text-emerald-500"
        >
          ✕
        </button>
        <img src={project.image} alt={project.title} className="mb-5 w-full rounded-2xl object-cover" />
        <div className="mb-2 inline-block rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-600 text-emerald-500">
          {project.category}
        </div>
        <h3 className="font-display text-2xl font-800">{project.title}</h3>
        <p className="mt-3 text-[var(--text-soft)]">{project.description}</p>

        <div className="mt-5 grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2 text-sm">
            <Clock className="h-4 w-4 text-emerald-500" /> {project.duration}
          </div>
          <div className="flex items-center gap-2 text-sm">
            <DollarSign className="h-4 w-4 text-emerald-500" /> {project.budget}
          </div>
        </div>

        <div className="mt-5">
          <h4 className="mb-2 text-sm font-600 uppercase tracking-wider text-emerald-500">Technologies</h4>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((t) => (
              <span key={t} className="rounded-lg bg-emerald-500/10 px-3 py-1 text-xs font-500 text-emerald-500">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5 rounded-2xl bg-emerald-500/5 p-4">
          <div className="flex items-center gap-1 text-emerald-500">
            {Array.from({ length: project.review.rating }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" />
            ))}
          </div>
          <p className="mt-2 text-sm italic">"{project.review.text}"</p>
          <p className="mt-2 text-xs font-600">
            — {project.review.author}, {project.review.role}
          </p>
        </div>

        <div className="mt-5 flex gap-3">
          <a
            href={project.liveUrl}
            className="btn-3d inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-sm font-600 text-black"
          >
            <ExternalLink className="h-4 w-4" /> Live Website
          </a>
          <a
            href={project.githubUrl}
            className="btn-3d inline-flex items-center justify-center gap-2 rounded-full glass px-5 py-3 text-sm font-600"
          >
            <Github className="h-4 w-4" /> GitHub
          </a>
        </div>
      </div>
    </div>
  );
}
