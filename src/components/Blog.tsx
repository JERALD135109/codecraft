import { blogPosts } from '@/data/content';
import { useReveal } from '@/hooks/useAnimations';
import { Clock, ArrowRight } from 'lucide-react';

const categories = ['All', 'AI', 'Web', 'Design', 'Business'];

export default function Blog() {
  const revealRef = useReveal<HTMLDivElement>();
  return (
    <section id="blog" className="section-pad">
      <div className="container-x">
        <div ref={revealRef} className="reveal mx-auto mb-10 max-w-2xl text-center">
          <div className="mb-3 text-sm font-600 uppercase tracking-widest text-emerald-500">Blog</div>
          <h2 className="font-display text-3xl font-800 tracking-tight sm:text-4xl md:text-5xl">
            Insights & <span className="text-gradient">ideas</span>
          </h2>
        </div>

        <div className="mb-6 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <span
              key={c}
              className="rounded-full glass px-4 py-1.5 text-xs font-500 text-[var(--text-soft)]"
            >
              {c}
            </span>
          ))}
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {blogPosts.map((p) => (
            <article
              key={p.id}
              className="group cursor-pointer overflow-hidden rounded-3xl glass transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute left-3 top-3 rounded-full bg-emerald-500/90 px-2.5 py-1 text-[10px] font-700 text-black">
                  {p.category}
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-3 text-xs text-[var(--text-soft)]">
                  <span>{p.date}</span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {p.readingTime}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-base font-700 leading-snug group-hover:text-emerald-500">
                  {p.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs text-[var(--text-soft)]">{p.excerpt}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs font-600">{p.author}</span>
                  <ArrowRight className="h-4 w-4 text-emerald-500 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
