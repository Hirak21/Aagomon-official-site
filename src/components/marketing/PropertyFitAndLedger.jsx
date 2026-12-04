import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getCapabilityLedger, PROPERTY_SOLUTIONS } from '@/data/marketingContent';
import { useGsapReveal } from '@/lib/useGsapReveal';

const STAGE_META = {
  live: { label: 'LIVE TODAY', cls: 'rounded border border-success/35 bg-success-soft px-2 py-0.5 text-success' },
  coming_soon: { label: 'COMING SOON', cls: 'rounded border border-gold/45 bg-gold-soft px-2 py-0.5 text-gold-strong' },
};

/**
 * ACT Va — Intentional Warm Alabaster (#F4EFE6) Daylight Contrast Break (~25% pacing)
 * Highlights verified Property Fit selector, transparent Indicative Pilot Pricing teaser,
 * and Live vs Coming Soon capability ledger.
 */
export function PropertyFitAndLedger() {
  const sectionRef = useRef(null);
  useGsapReveal(sectionRef);

  const [selectedId, setSelectedId] = useState(PROPERTY_SOLUTIONS[0].id);
  const activeProperty = PROPERTY_SOLUTIONS.find((p) => p.id === selectedId) || PROPERTY_SOLUTIONS[0];
  const ledger = getCapabilityLedger();

  return (
    <section
      data-surface="daylight"
      ref={sectionRef}
      aria-labelledby="property-fit-title"
      className="border-t border-border bg-background py-20 text-foreground sm:py-28"
    >
      <div className="mx-auto max-w-7xl space-y-20 px-5 sm:px-8">
        {/* Property fit selector */}
        <div data-reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-gold-strong">
                Act V · Daylight Clarity &amp; Trust
              </p>
              <h2
                id="property-fit-title"
                className="mt-3 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.025em] text-primary sm:text-5xl"
              >
                Built for calm handovers from 2-room homestays to multi-property teams.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Property types"
              className="flex flex-wrap gap-1.5 rounded-xl border border-border bg-card p-1"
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
              <p className="mt-3 max-w-[58ch] text-base leading-7 text-muted-foreground">
                {activeProperty.description}
              </p>
              <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                Focus: <span className="text-primary">{activeProperty.focus}</span>
              </p>
            </div>

            <div className="flex flex-col justify-between border-t border-border bg-secondary/50 p-6 sm:p-8 lg:col-span-5 lg:border-l lg:border-t-0">
              <ul className="space-y-3 text-sm text-foreground">
                {activeProperty.highlights.map((point) => (
                  <li
                    key={point}
                    data-roadmap-status={point.startsWith('COMING SOON') ? 'coming-soon' : undefined}
                    className="flex items-start gap-2.5"
                  >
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

        {/* Indicative Pilot Pricing Teaser */}
        <div data-reveal className="grid gap-6 rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-gold-strong">
              Indicative Pilot Plans · Excl. GST
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-primary sm:text-3xl">
              Clear pricing before onboarding starts.
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">
              No card required for a demo. Exact terms, setup scope (from ₹3,000), and enabled
              connectors are confirmed in writing before your property goes live.
            </p>
            <Link
              to="/pricing"
              className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-brand hover:underline"
            >
              Compare Starter, Standard &amp; Service Packs
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            <div className="rounded-xl border border-border bg-background p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-xl font-semibold text-primary">Starter</span>
                <span className="rounded border border-border bg-card px-2 py-0.5 text-xs font-bold text-muted-foreground">
                  Up to 15 rooms
                </span>
              </div>
              <p className="tabular mt-4 font-display text-3xl font-semibold text-primary">
                ₹1,499 <span className="font-sans text-xs font-semibold text-muted-foreground">/month</span>
              </p>
              <p className="tabular mt-1 text-xs font-semibold text-gold-strong">
                or ₹14,999/year · Core OS + SLA Tickets
              </p>
            </div>

            <div className="rounded-xl border border-gold/60 bg-background p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-xl font-semibold text-primary">Standard</span>
                <span className="rounded border border-gold/50 bg-gold-soft px-2 py-0.5 text-xs font-bold text-gold-strong">
                  Up to 30 rooms
                </span>
              </div>
              <p className="tabular mt-4 font-display text-3xl font-semibold text-primary">
                ₹2,499 <span className="font-sans text-xs font-semibold text-muted-foreground">/month</span>
              </p>
              <p className="tabular mt-1 text-xs font-semibold text-gold-strong">
                or ₹24,999/year · Adds WhatsApp + OTA + Website
              </p>
            </div>
          </div>
        </div>

        {/* Hairline Capability Truth Ledger */}
        <div data-reveal>
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-gold-strong">
              Capability Ledger
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-primary sm:text-4xl">
              Production modules vs. upcoming roadmap.
            </h2>
          </div>

          <ul className="mt-8 grid divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card md:grid-cols-2 md:divide-x">
            {ledger.map((item) => {
              const badge = STAGE_META[item.stage] || STAGE_META.live;
              return (
                <li
                  key={item.capability}
                  data-roadmap-status={item.stage === 'coming_soon' ? 'coming-soon' : 'live'}
                  className="p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-bold text-primary">{item.capability}</span>
                    <span className={`font-mono text-[11px] font-bold uppercase tracking-[0.1em] ${badge.cls}`}>
                      {badge.label}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.detail}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
