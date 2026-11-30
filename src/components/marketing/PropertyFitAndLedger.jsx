import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getCapabilityLedger, PROPERTY_SOLUTIONS } from '@/data/marketingContent';
import { useGsapReveal } from '@/lib/useGsapReveal';

const STAGE_META = {
  core: { label: 'Core Always-On', cls: 'text-success' },
  toggle: { label: 'Runtime Toggle', cls: 'text-info' },
  pilot: { label: 'CLI & Onboarding', cls: 'text-gold-strong' },
};

export function PropertyFitAndLedger() {
  const sectionRef = useRef(null);
  useGsapReveal(sectionRef);

  const [selectedId, setSelectedId] = useState(PROPERTY_SOLUTIONS[0].id);
  const activeProperty = PROPERTY_SOLUTIONS.find((p) => p.id === selectedId) || PROPERTY_SOLUTIONS[0];
  const ledger = getCapabilityLedger();

  return (
    <section
      ref={sectionRef}
      aria-labelledby="property-fit-title"
      className="border-t border-border bg-card/55 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl space-y-20 px-5 sm:px-8">
        {/* Property fit selector */}
        <div data-reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-gold-strong">
                Built for real properties
              </p>
              <h2
                id="property-fit-title"
                className="mt-3 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-primary sm:text-4xl"
              >
                Zero staff friction from a 5-room homestay to a 40-room hotel.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Property types"
              className="flex flex-wrap gap-1.5 rounded-xl border border-border bg-background p-1"
            >
              {PROPERTY_SOLUTIONS.map((sol) => {
                const selected = sol.id === activeProperty.id;
                return (
                  <button
                    key={sol.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setSelectedId(sol.id)}
                    className={`min-h-11 rounded-lg px-3.5 text-xs font-bold transition-colors sm:text-sm ${
                      selected
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-primary'
                    }`}
                  >
                    {sol.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid overflow-hidden rounded-2xl border border-border bg-card shadow-card lg:grid-cols-12">
            <div className="p-6 sm:p-8 lg:col-span-7">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-gold-strong">
                {activeProperty.name} · {activeProperty.roomsRange}
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-primary sm:text-3xl">
                {activeProperty.headline}
              </h3>
              <p className="mt-3 max-w-[58ch] text-sm leading-7 text-muted-foreground sm:text-base">
                {activeProperty.description}
              </p>
              <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                Focus: <span className="text-primary">{activeProperty.focus}</span>
              </p>
            </div>

            <div className="flex flex-col justify-between border-t border-border bg-background/50 p-6 sm:p-8 lg:col-span-5 lg:border-l lg:border-t-0">
              <ul className="space-y-3 text-sm text-foreground">
                {activeProperty.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <Button asChild size="lg" className="mt-6 min-h-12 w-full justify-between bg-brand px-5 text-sm font-bold text-white shadow-raised hover:bg-brand-hover">
                <Link to="/contact">
                  <span>Book a Live Demo</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Hairline AAAS Capability Index */}
        <div data-reveal>
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-gold-strong">
              Modular capability index
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-primary sm:text-4xl">
              Rock-solid core ledger with runtime-toggleable agent modules.
            </h2>
          </div>

          <ul className="mt-8 grid divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card md:grid-cols-2 md:divide-x">
            {ledger.map((item) => {
              const badge = STAGE_META[item.stage] || STAGE_META.core;
              return (
                <li key={item.capability} className="flex flex-col justify-between gap-2 p-5 sm:p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-primary sm:text-base">
                      {item.capability}
                    </h3>
                    <span className={`shrink-0 font-mono text-[11px] font-bold uppercase tracking-[0.08em] ${badge.cls}`}>
                      {badge.label}
                    </span>
                  </div>
                  <p className="text-sm leading-6 text-muted-foreground">{item.detail}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
