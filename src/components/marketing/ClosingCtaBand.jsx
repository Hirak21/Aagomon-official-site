import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BorderBeam } from '@/components/magicui/BorderBeam';
import { Button } from '@/components/ui/button';

export function ClosingCtaBand({
  heading = 'See Aagomon run on your own room list.',
  body = 'Walk through live WhatsApp holds, 6-digit Arrival PIN check-ins, housekeeping SLA dispatch, and exact-paise Cash + UPI settlement against your floor plan — before committing a rupee.',
  secondaryLabel = 'See How It Works',
  secondaryTo = '/workflow',
}) {
  return (
    <section className="border-t border-border bg-background px-5 py-20 sm:px-8 sm:py-28">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl border border-gold/30 bg-[var(--surface-card,#463A30)] p-7 shadow-raised sm:p-12">
        <BorderBeam size={240} duration={10} colorFrom="#F2C97D" colorTo="#8F2418" />

        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.2fr_auto]">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-gold-strong">
              Tailored Walkthrough
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-foreground sm:text-4xl">
              {heading}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
              {body}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <Button asChild size="lg" className="min-h-12 bg-gold px-7 text-sm font-bold text-gold-foreground shadow-raised hover:bg-gold-strong">
              <Link to="/contact">
                Book a Live Demo
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </Button>
            {secondaryTo && (
              <Button
                asChild
                size="lg"
                variant="outline"
                className="min-h-12 border-border bg-secondary px-6 text-sm font-bold text-foreground hover:border-gold/40 hover:bg-card"
              >
                <Link to={secondaryTo}>{secondaryLabel}</Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
