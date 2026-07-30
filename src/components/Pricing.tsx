import { Check } from 'lucide-react';
import { plans, type Plan } from '@/data/pricing';
import { currencies as fallbackCurrencies, type Currency } from '@/data/content';
import { useReveal } from '@/hooks/useAnimations';
import { cn, formatCurrency } from '@/lib/utils';
import MagneticButton from './ui/MagneticButton';

type Props = { currency: string; currencies?: Currency[] };

export default function Pricing({ currency, currencies = fallbackCurrencies }: Props) {
  const revealRef = useReveal<HTMLDivElement>();
  const cur = currencies.find((c) => c.code === currency) ?? currencies[0];

  return (
    <section id="pricing" className="section-pad">
      <div className="container-x">
        <div ref={revealRef} className="reveal mx-auto mb-12 max-w-2xl text-center">
          <div className="mb-3 text-sm font-600 uppercase tracking-widest text-emerald-500">Pricing</div>
          <h2 className="font-display text-3xl font-800 tracking-tight sm:text-4xl md:text-5xl">
            Simple, transparent <span className="text-gradient">pricing</span>
          </h2>
          <p className="mt-4 text-[var(--text-soft)]">
            Choose a plan that fits your stage. All prices in {cur.code} ({cur.symbol}).
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {plans.map((p) => (
            <PlanCard key={p.id} plan={p} cur={cur} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PlanCard({ plan, cur }: { plan: Plan; cur: Currency }) {
  const explicit = plan.price[cur.code as keyof typeof plan.price];
  const price = explicit ?? (plan.price.INR === 0 ? 0 : Math.round(plan.price.INR * cur.rate));
  return (
    <div
      className={cn(
        'relative flex flex-col rounded-3xl glass p-6 transition-all duration-300 hover:-translate-y-1',
        plan.popular
          ? 'border-emerald-500/50 shadow-glow ring-1 ring-emerald-500/30'
          : 'hover:border-emerald-500/30 hover:shadow-card',
      )}
    >
      {plan.popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-emerald-500 px-4 py-1 text-xs font-700 text-black shadow-glow">
          Most Popular
        </div>
      )}
      <h3 className="font-display text-xl font-800">{plan.name}</h3>
      <p className="mt-1 text-xs text-[var(--text-soft)]">{plan.tagline}</p>
      <div className="mt-4 flex items-end gap-1">
        <span className="font-display text-3xl font-800">
          {price === 0 ? 'Custom' : formatCurrency(price, cur.symbol)}
        </span>
        {price !== 0 && <span className="mb-1 text-xs text-[var(--text-soft)]">/{plan.period}</span>}
      </div>

      <ul className="mt-5 flex-1 space-y-2.5">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2 text-sm">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" /> {f}
          </li>
        ))}
      </ul>

      <div className="mt-5 space-y-2 border-t border-[var(--border)] pt-4 text-xs text-[var(--text-soft)]">
        <Row label="Delivery" value={plan.delivery} />
        <Row label="Support" value={plan.support} />
        <Row label="Revisions" value={plan.revisions} />
        <Row label="Hosting" value={plan.hosting} />
        <Row label="Domain" value={plan.domain} />
        <Row label="SSL" value={plan.ssl} />
        <Row label="Maintenance" value={plan.maintenance} />
      </div>

      <div className="mt-5">
        <MagneticButton
          href={plan.id === 'custom' ? '#quotation' : '#quotation'}
          variant={plan.popular ? 'primary' : 'outline'}
          className="w-full"
        >
          {price === 0 ? 'Get Custom Quote' : 'Choose Plan'}
        </MagneticButton>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span>{label}</span>
      <span className="font-500 text-[var(--text)]">{value}</span>
    </div>
  );
}
