import { Link } from 'react-router-dom';
import { ArrowRight, Check, IndianRupee } from 'lucide-react';
import { Button } from '@/components/ui/button';

// AGENTS §15: these are the expected pricing direction, not final list
// prices. Nothing here claims a subscription is billed today — the pilot
// runs on an agreed arrangement and self-service billing is not shipped.
const PLANS = [
  {
    name: 'Starter',
    monthly: '₹1,499',
    yearly: '₹14,999',
    limit: 'Up to 15 rooms',
    features: ['All pilot modules', 'Roles & audit logs', 'Reports & exports', 'Setup and staff onboarding'],
  },
  {
    name: 'Standard',
    monthly: '₹2,499',
    yearly: '₹24,999',
    limit: 'Up to 30 rooms',
    features: ['Everything in Starter', 'Larger room inventory', 'Priority support', 'Monthly operations report'],
    featured: true,
  },
];

const PACKS = [
  {
    name: 'Aagomon Operations Pack',
    body: 'Software + setup + staff onboarding + support + monthly report.',
  },
  {
    name: 'Aagomon Growth Pack',
    body: 'Operations Pack + Google Business Profile + review support + website updates + direct-booking enquiry flow + local SEO monitoring.',
  },
];

export default function PricingPage() {
  return (
    <div className="animate-fade-up">
      <section className="border-b border-border/80">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-gold-strong">
            Pricing
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-[1.08] tracking-[-0.02em] text-primary sm:text-4xl lg:text-5xl">
            Straightforward pricing for properties of 5–40 rooms.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            Pricing below is indicative during the pilot and confirmed in
            writing before any property is onboarded. No card is required to
            start a demo.
          </p>
          <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-muted-foreground">
            <IndianRupee aria-hidden="true" className="h-3.5 w-3.5" />
            All amounts in INR, excluding GST
          </p>
        </div>
      </section>

      <section aria-labelledby="plans-title" className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <h2 id="plans-title" className="font-display text-2xl font-semibold text-primary sm:text-3xl">
          Plans
        </h2>
        <ul className="mt-8 grid gap-4 lg:grid-cols-2">
          {PLANS.map((plan) => (
            <li
              key={plan.name}
              className={`rounded-2xl border bg-card p-6 shadow-card sm:p-7 ${plan.featured ? 'border-gold/60 shadow-raised' : 'border-border'}`}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-base font-extrabold text-foreground sm:text-lg">{plan.name}</h3>
                <span className="rounded-full border border-border px-2.5 py-1 text-xs font-bold text-muted-foreground">{plan.limit}</span>
              </div>
              <p className="mt-4 flex items-baseline gap-1.5">
                <span className="font-display text-4xl font-semibold tracking-tight text-primary">{plan.monthly}</span>
                <span className="text-sm font-semibold text-muted-foreground">/month</span>
              </p>
              <p className="mt-1 text-sm font-semibold text-gold-strong">
                or {plan.yearly}/year
              </p>
              <ul className="mt-5 space-y-2.5">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                    {feature}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <div className="mt-6 rounded-xl border border-border bg-card/60 p-5">
          <h3 className="text-sm font-extrabold text-foreground">Setup</h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            One-time setup starts at <strong className="font-semibold text-foreground">₹3,000</strong> for small
            properties. Migration from a paper or spreadsheet register,
            invoice configuration and extensive staff training are quoted at{' '}
            <strong className="font-semibold text-foreground">₹5,000–₹8,000</strong> depending on scope.
          </p>
        </div>
      </section>

      <section aria-labelledby="packs-title" className="border-y border-border/80 bg-card/50">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
          <h2 id="packs-title" className="font-display text-2xl font-semibold text-primary sm:text-3xl">
            Service packs
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
            Optional Nilachal Tech Solutions service layers around the software.
          </p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {PACKS.map((pack) => (
              <li key={pack.name} className="rounded-xl border border-border bg-card p-5 shadow-card">
                <h3 className="text-sm font-extrabold text-foreground sm:text-base">{pack.name}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{pack.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-2xl text-xs leading-5 text-muted-foreground">
            GST is not charged or claimed until invoice format and tax behaviour
            have been reviewed with a qualified accountant. Subscription billing
            inside the product is not enabled during the pilot.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="rounded-2xl border border-gold/40 bg-card p-6 shadow-raised sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-primary sm:text-3xl">
            Get the exact quote for your property
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
            Tell us your room count and current setup — we will confirm the
            plan, setup scope and pilot terms before anything is committed.
          </p>
          <Button asChild size="lg" className="mt-6 min-h-12 px-6 text-sm font-bold shadow-raised">
            <Link to="/contact">Book a Live Demo <ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
