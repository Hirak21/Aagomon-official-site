import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Plus } from 'lucide-react';
import { HOME_FAQS } from '@/data/marketingContent';
import { useGsapReveal } from '@/lib/useGsapReveal';

/**
 * Shared Warm Alabaster FAQ section continuing the Act V daylight contrast band.
 */
export function FaqSection() {
  const sectionRef = useRef(null);
  useGsapReveal(sectionRef);

  return (
    <section
      data-surface="daylight"
      ref={sectionRef}
      aria-labelledby="faq-title"
      className="border-t border-border bg-background py-20 text-foreground sm:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-5 sm:px-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <div data-reveal className="lg:sticky lg:top-24">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-gold-strong">
            Common questions
          </p>
          <h2
            id="faq-title"
            className="mt-3 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-primary sm:text-4xl"
          >
            Straight answers before you onboard.
          </h2>
          <p className="mt-4 max-w-[46ch] text-base leading-7 text-muted-foreground">
            Clear terms on what runs in production today, what sits on the roadmap,
            pilot pricing, split payments, and data ownership.
          </p>
          <div className="mt-6 flex flex-wrap gap-5">
            <Link
              to="/pricing"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-primary hover:text-gold-strong"
            >
              View plan details
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-brand hover:text-brand-hover"
            >
              Book a Live Demo
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div data-reveal className="divide-y divide-border border-y border-border">
          {HOME_FAQS.map((item, idx) => (
            <details
              key={item.question}
              open={idx === 0}
              data-roadmap-status={/coming soon/i.test(item.question) ? 'coming-soon' : undefined}
              className="group"
            >
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-sm font-bold text-primary transition-colors hover:text-gold-strong sm:text-base [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <Plus
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-gold-strong transition-transform duration-200 group-open:rotate-45"
                />
              </summary>
              <div className="pb-5 text-sm leading-7 text-muted-foreground">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
