import { useRef } from 'react';
import { Bot, Cpu, Layers } from 'lucide-react';
import { AGENTIC_PILLARS } from '@/data/marketingContent';
import { useGsapReveal } from '@/lib/useGsapReveal';

const PILLAR_ICONS = [Bot, Cpu, Layers];

export function AgenticPillarsSection() {
  const sectionRef = useRef(null);
  useGsapReveal(sectionRef);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="agentic-pillars-title"
      className="border-t border-border bg-card/55 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div data-reveal className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-gold-strong">
            Agentic architecture
          </p>
          <h2
            id="agentic-pillars-title"
            className="mt-3 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-primary sm:text-4xl"
          >
            Three autonomous workforce layers running your property around the clock.
          </h2>
          <p className="mt-4 max-w-[60ch] text-base leading-7 text-muted-foreground">
            Old software waits for staff to open tabs and type numbers. Aagomon
            connects guest conversations, event-driven SLA dispatch, and ACID
            financial ledgers into one self-executing system.
          </p>
        </div>

        {/* Flush 1px architectural hairline specification table (replaces repeated cards) */}
        <ol
          data-reveal
          className="mt-10 grid divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card lg:grid-cols-3 lg:divide-x lg:divide-y-0"
        >
          {AGENTIC_PILLARS.map((item, idx) => {
            const Icon = PILLAR_ICONS[idx] || Bot;
            return (
              <li
                key={item.pillar}
                className="flex flex-col justify-between p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-gold-strong">
                      0{idx + 1} · {item.tag}
                    </span>
                    <Icon aria-hidden="true" className="h-4 w-4 text-brand" />
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-muted-foreground">
                    {item.summary}
                  </p>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-border/80 pt-5 text-xs leading-5 text-foreground sm:text-sm">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
