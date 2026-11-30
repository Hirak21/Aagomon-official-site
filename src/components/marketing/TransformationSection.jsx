import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { TRANSFORMATION_PAIRS } from '@/data/marketingContent';
import { useGsapReveal } from '@/lib/useGsapReveal';

export function TransformationSection() {
  const sectionRef = useRef(null);
  useGsapReveal(sectionRef);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="transformation-title"
      className="border-t border-border bg-background py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div data-reveal className="lg:sticky lg:top-24 lg:col-span-5">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-gold-strong">
            The shift · SaaS → AaaS
          </p>
          <h2
            id="transformation-title"
            className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-primary sm:text-4xl"
          >
            Hospitality doesn&apos;t need more dashboards. It needs autonomous execution.
          </h2>
          <p className="mt-5 max-w-[52ch] text-base leading-7 text-muted-foreground">
            Old SaaS sells your reception desk passive screens full of forms:
            staff still reply to WhatsApp manually, copy OTA blocks by hand,
            phone housekeeping, and calculate Cash + UPI splits in spreadsheets.
          </p>
          <p className="mt-4 max-w-[52ch] text-base leading-7 text-muted-foreground">
            <strong className="font-semibold text-primary">Aagomon AaaS</strong> replaces
            manual clicks with an agent layer that executes the work itself.
          </p>
        </div>

        <ol className="divide-y divide-border border-y border-border lg:col-span-7">
          {TRANSFORMATION_PAIRS.map((pair) => (
            <li key={pair.after} data-reveal className="py-6 sm:py-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Legacy SaaS → Aagomon AaaS
                </span>
                <span className="font-mono text-xs font-bold text-brand">
                  {pair.outcome}
                </span>
              </div>

              <div className="mt-3 grid items-baseline gap-2 sm:grid-cols-[1fr_auto_1.15fr] sm:gap-4">
                <p className="text-sm leading-6 text-muted-foreground line-through decoration-border">
                  {pair.before}
                </p>
                <ArrowRight aria-hidden="true" className="hidden h-4 w-4 text-gold-strong sm:block" />
                <p className="text-sm font-bold leading-6 text-primary sm:text-base">
                  {pair.after}
                </p>
              </div>

              <p className="mt-2 max-w-[60ch] text-sm leading-6 text-muted-foreground">
                {pair.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
