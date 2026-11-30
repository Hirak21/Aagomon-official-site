import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function ClosingCtaBand({
  heading = 'Deploy Aagomon around your own room list.',
  body = 'Old SaaS leaves your staff clicking tabs. We configure your room categories, test live WhatsApp holds and SLA tickets against your floor plan, and confirm exact terms upfront.',
  secondaryLabel = 'See How It Works',
  secondaryTo = '/workflow',
}) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="rounded-2xl border border-border bg-card p-7 shadow-raised sm:p-12">
        <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_auto]">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-gold-strong">
              Deploy your AaaS workforce
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-primary sm:text-3xl">
              {heading}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
              {body}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <Button asChild size="lg" className="min-h-12 bg-brand px-7 text-sm font-bold text-white shadow-raised hover:bg-brand-hover">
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
                className="min-h-12 border-border bg-card px-6 text-sm font-bold text-primary hover:bg-secondary/70"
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
