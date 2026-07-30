import { stats } from '@/data/content';
import { useCountUp } from '@/hooks/useAnimations';

function Stat({ label, value, suffix }: { label: string; value: number; suffix: string }) {
  const { value: v, ref } = useCountUp(value);
  return (
    <div className="text-center">
      <div className="font-display text-4xl font-800 text-gradient sm:text-5xl">
        <span ref={ref}>{v}</span>
        {suffix}
      </div>
      <div className="mt-2 text-sm font-500 uppercase tracking-wider text-[var(--text-soft)]">{label}</div>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="section-pad !py-16">
      <div className="container-x">
        <div className="glass rounded-3xl px-6 py-10 shadow-card">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((s) => (
              <Stat key={s.label} label={s.label} value={s.value} suffix={s.suffix} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
