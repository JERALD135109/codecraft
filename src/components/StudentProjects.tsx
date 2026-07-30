import { useState } from 'react';
import { GraduationCap, ExternalLink, Github, Clock, Award, User } from 'lucide-react';
import { studentProjects, type StudentProject } from '@/data/studentProjects';
import { useReveal } from '@/hooks/useAnimations';
import { cn } from '@/lib/utils';

const filters = ['All', 'Web', 'App', 'AI', 'SaaS', 'Backend'] as const;

export default function StudentProjects() {
  const [active, setActive] = useState<(typeof filters)[number]>('All');
  const [selected, setSelected] = useState<StudentProject | null>(null);
  const revealRef = useReveal<HTMLDivElement>();

  const filtered = active === 'All' ? studentProjects : studentProjects.filter((p) => p.category === active);

  return (
    <section id="student-projects" className="section-pad">
      <div className="container-x">
        <div ref={revealRef} className="reveal mx-auto mb-10 max-w-2xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 text-sm font-600 uppercase tracking-widest text-emerald-500">
            <GraduationCap className="h-4 w-4" /> Student Projects
          </div>
          <h2 className="font-display text-3xl font-800 tracking-tight sm:text-4xl md:text-5xl">
            College students' <span className="text-gradient">software projects</span>
          </h2>
          <p className="mt-4 text-[var(--text-soft)]">
            Sample final-year and mini-project builds showing the kind of software (web, app, AI, SaaS) we help
            students plan and ship. Names/colleges shown are illustrative examples, not verified case studies.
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
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <div className="absolute left-3 top-3 flex items-center gap-1.5">
                  <span className="rounded-full bg-emerald-500/90 px-3 py-1 text-xs font-600 text-black">
                    {p.category}
                  </span>
                  {p.award && (
                    <span className="flex items-center gap-1 rounded-full bg-amber-400/90 px-2.5 py-1 text-xs font-600 text-black">
                      <Award className="h-3 w-3" /> Award
                    </span>
                  )}
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg font-700">{p.title}</h3>
                <div className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--text-soft)]">
                  <User className="h-3 w-3" /> {p.student}
                </div>
                <div className="mt-0.5 text-xs text-emerald-500">{p.college}</div>
                <p className="mt-2 line-clamp-2 text-sm text-[var(--text-soft)]">{p.description}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.technologies.slice(0, 3).map((t) => (
                    <span key={t} className="rounded-md bg-emerald-500/10 px-2 py-0.5 text-[10px] font-500 text-emerald-500">
                      {t}
                    </span>
                  ))}
                  {p.technologies.length > 3 && (
                    <span className="rounded-md bg-white/5 px-2 py-0.5 text-[10px] font-500 text-[var(--text-soft)]">
                      +{p.technologies.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}

function ProjectModal({ project, onClose }: { project: StudentProject; onClose: () => void }) {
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
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-600 text-emerald-500">
            {project.category}
          </span>
          {project.award && (
            <span className="flex items-center gap-1 rounded-full bg-amber-400/15 px-3 py-1 text-xs font-600 text-amber-400">
              <Award className="h-3 w-3" /> {project.award}
            </span>
          )}
        </div>
        <h3 className="font-display text-2xl font-800">{project.title}</h3>
        <p className="mt-3 text-[var(--text-soft)]">{project.description}</p>

        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
          <Info icon={User} label="Student" value={project.student} />
          <Info icon={GraduationCap} label="College" value={project.college} />
          <Info icon={User} label="Mentor" value={project.mentor} />
          <Info icon={Clock} label="Duration" value={project.duration} />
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

        <div className="mt-5 flex gap-3">
          <a
            href={project.liveUrl}
            className="btn-3d inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-sm font-600 text-black"
          >
            <ExternalLink className="h-4 w-4" /> Live Demo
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

function Info({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
      <div>
        <div className="text-xs text-[var(--text-soft)]">{label}</div>
        <div className="text-sm font-600">{value}</div>
      </div>
    </div>
  );
}
