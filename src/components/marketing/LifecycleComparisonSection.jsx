import { useRef } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { COMPARISON_ROWS } from '@/data/marketingContent';
import { useGsapReveal } from '@/lib/useGsapReveal';

export function LifecycleComparisonSection() {
  const sectionRef = useRef(null);
  useGsapReveal(sectionRef);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="comparison-title"
      className="border-t border-border/80 bg-background py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div data-reveal className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-gold-strong">
            Legacy SaaS vs. Aagomon AaaS
          </p>
          <h2
            id="comparison-title"
            className="mt-3 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-primary sm:text-4xl"
          >
            Old SaaS gives staff more buttons to click. AaaS does the work.
          </h2>
          <p className="mt-4 max-w-[60ch] text-base leading-7 text-muted-foreground">
            Compare manual dashboard operations against an autonomous agent layer
            that captures bookings, enforces room locks, dispatches tickets, and
            balances paise automatically.
          </p>
        </div>

        {/* Mobile stacked comparison (zero horizontal clipping on small screens) */}
        <div data-reveal className="mt-8 overflow-hidden rounded-2xl border border-border bg-card md:hidden">
          <div className="divide-y divide-border">
            {COMPARISON_ROWS.map((row) => (
              <div key={row.area} className="p-5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  {row.area}
                </p>
                <p className="mt-2.5 text-sm leading-6 text-muted-foreground">
                  <span className="font-semibold text-muted-foreground/90">Legacy SaaS:</span>{' '}
                  {row.traditional}
                </p>
                <div className="mt-3 rounded-xl border border-gold/30 bg-gold-soft/35 px-3.5 py-3 text-sm font-semibold leading-6 text-primary">
                  <span className="inline-flex items-start gap-2">
                    <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                    <span>{row.aagomon}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop architectural comparison table */}
        <div data-reveal className="aagomon-card mt-10 hidden overflow-hidden md:block">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[38rem] border-collapse text-left text-sm">
              <caption className="sr-only">
                Comparison between Legacy SaaS manual clicks and Aagomon AaaS autonomous execution
              </caption>
              <thead>
                <tr className="border-b border-border bg-secondary/50">
                  <th scope="col" className="px-5 py-4 text-xs font-extrabold uppercase tracking-[0.12em] text-muted-foreground">
                    Operational Surface
                  </th>
                  <th scope="col" className="px-5 py-4 text-xs font-extrabold uppercase tracking-[0.12em] text-muted-foreground">
                    Legacy SaaS &amp; Registers (Manual Clicks)
                  </th>
                  <th scope="col" className="bg-primary px-5 py-4 text-xs font-extrabold uppercase tracking-[0.12em] text-gold-foreground">
                    Aagomon AaaS (Autonomous Execution)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/80">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.area}>
                    <th scope="row" className="px-5 py-4 font-bold text-primary">
                      {row.area}
                    </th>
                    <td className="px-5 py-4 text-muted-foreground">{row.traditional}</td>
                    <td className="bg-gold-soft/35 px-5 py-4 font-semibold text-primary">
                      <span className="inline-flex items-start gap-2">
                        <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                        <span>{row.aagomon}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
