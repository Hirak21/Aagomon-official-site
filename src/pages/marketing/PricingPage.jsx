import { useState } from 'react';
import { Check, IndianRupee } from 'lucide-react';
import { ClosingCtaBand } from '@/components/marketing/ClosingCtaBand';
import { SeoHead } from '@/components/seo/SeoHead';
import { breadcrumbJsonLd, webPageJsonLd } from '@/lib/seo';

// Indicative pilot-stage pricing confirmed in writing prior to onboarding;
// self-service subscription billing is not active during the pilot.
const PLANS = [
  {
    name: 'Starter',
    monthly: '₹1,499',
    yearly: '₹14,999',
    limit: 'Up to 15 rooms',
    features: [
      'Core Autonomous PMS, Arrival PINs, masked KYC & Split Billing',
      'Housekeeping turnover & SLA ticket dispatch',
      'Roles, append-only audit logs, daily/monthly reports & exports',
      'Setup and staff onboarding',
    ],
  },
  {
    name: 'Standard',
    monthly: '₹2,499',
    yearly: '₹24,999',
    limit: 'Up to 30 rooms',
    features: [
      'Everything in Starter + larger room inventory',
      'Trilingual WhatsApp Booking & Service Agent (AS / HI / EN)',
      '2-Way OTA iCal Sync & Website Connector support',
      'Priority support & monthly operations summary',
    ],
    featured: true,
  },
];

const PACKS = [
  {
    name: 'Aagomon Operations Pack',
    body: 'OS deployment + setup + staff onboarding + support + monthly operations report.',
  },
  {
    name: 'Aagomon Growth Pack',
    body: 'Operations Pack + Google Business Profile + review support + website updates + direct-booking Website Connector + local SEO monitoring.',
  },
];

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState('monthly');

  return (
    <div className="animate-fade-up bg-background text-foreground">
      <SeoHead
        title="Pricing & Deployment | Aagomon Hospitality OS"
        description="Straightforward indicative pricing to deploy Aagomon for properties of 5–40 rooms: Starter ₹1,499/month, Standard ₹2,499/month, and assisted onboarding."
        path="/pricing"
        jsonLd={[
          webPageJsonLd({
            name: 'Aagomon Pilot Pricing',
            description: 'Starter and Standard deployment plans for independent hotels and guest houses.',
            path: '/pricing',
          }),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Pricing', path: '/pricing' },
          ]),
        ]}
      />

      {/* Obsidian Dusk Hero */}
      <section className="aagomon-dusk-atmosphere border-b border-border bg-background">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-gold-strong">
            Pricing · Deploy Aagomon
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-[1.06] tracking-[-0.025em] text-foreground sm:text-5xl">
            Straightforward pricing for properties of 5–40 rooms.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            Pricing below is indicative during the pilot and confirmed in
            writing before any property is onboarded. No card is required to
            start a demo.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-lg border border-gold/30 bg-card px-3.5 py-2 text-xs font-semibold text-gold-strong">
            <IndianRupee aria-hidden="true" className="h-3.5 w-3.5" />
            All amounts in INR, excluding GST
          </p>
        </div>
      </section>

      {/* Intentional Warm Alabaster Daylight Contrast Band */}
      <div data-surface="daylight" className="bg-background text-foreground">
        <section aria-labelledby="plans-title" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 id="plans-title" className="font-display text-3xl font-semibold text-primary sm:text-4xl">
              Plans
            </h2>
            <div
              role="group"
              aria-label="Billing cycle display"
              className="inline-flex rounded-xl border border-border bg-card p-1"
            >
              <button
                type="button"
                aria-pressed={billingCycle === 'monthly'}
                onClick={() => setBillingCycle('monthly')}
                className={`min-h-11 rounded-lg px-4 text-xs font-bold ${
                  billingCycle === 'monthly'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-primary'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                aria-pressed={billingCycle === 'yearly'}
                onClick={() => setBillingCycle('yearly')}
                className={`min-h-11 rounded-lg px-4 text-xs font-bold ${
                  billingCycle === 'yearly'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-primary'
                }`}
              >
                Yearly (annual view)
              </button>
            </div>
          </div>

          <ul className="mt-8 grid gap-5 lg:grid-cols-2">
            {PLANS.map((plan) => (
              <li
                key={plan.name}
                className={`rounded-2xl border bg-card p-6 shadow-card sm:p-8 ${
                  plan.featured ? 'border-gold shadow-raised' : 'border-border'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-xl font-semibold text-primary sm:text-2xl">{plan.name}</h3>
                  <span className="rounded-md border border-border bg-background px-2.5 py-1 text-xs font-bold text-muted-foreground">
                    {plan.limit}
                  </span>
                </div>
                <p className="mt-5 flex items-baseline gap-1.5">
                  <span className="tabular font-display text-4xl font-semibold tracking-tight text-primary">
                    {billingCycle === 'monthly' ? plan.monthly : plan.yearly}
                  </span>
                  <span className="text-sm font-semibold text-muted-foreground">
                    {billingCycle === 'monthly' ? '/month' : '/year'}
                  </span>
                </p>
                <p className="tabular mt-1 text-sm font-semibold text-gold-strong">
                  {billingCycle === 'monthly'
                    ? `or ${plan.yearly}/year`
                    : `(${plan.monthly}/month when billed monthly)`}
                </p>
                <ul className="mt-6 space-y-3 border-t border-border pt-5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm leading-6 text-foreground">
                      <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-success" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>

          <div className="mt-6 rounded-2xl border border-border bg-card p-6 shadow-card">
            <h3 className="font-display text-lg font-semibold text-primary">One-Time Onboarding &amp; Setup</h3>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
              One-time setup starts at <strong className="font-semibold text-primary">₹3,000</strong> for small
              properties. Migration from a paper or spreadsheet register,
              invoice configuration, and extended staff training are quoted at{' '}
              <strong className="font-semibold text-primary">₹5,000–₹8,000</strong> depending on scope.
            </p>
          </div>
        </section>

        <section aria-labelledby="packs-title" className="border-t border-border bg-secondary/45">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
            <h2 id="packs-title" className="font-display text-2xl font-semibold text-primary sm:text-3xl">
              Service packs
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
              Optional Nilachal Tech Solutions service layers around the Aagomon platform.
            </p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {PACKS.map((pack) => (
                <li key={pack.name} className="rounded-2xl border border-border bg-card p-6 shadow-card">
                  <h3 className="text-base font-bold text-primary">{pack.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{pack.body}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-3xl text-xs leading-5 text-muted-foreground">
              GST is not charged or claimed until invoice format and tax behaviour
              have been reviewed with a qualified accountant. Self-serve subscription
              billing inside the product is not enabled during the pilot.
            </p>
          </div>
        </section>
      </div>

      <ClosingCtaBand
        heading="Get the exact quote for your property"
        body="Tell us your room count and which modules (WhatsApp Concierge, 2-Way OTA iCal, Website Connector, 2026 GST) you want activated — we will confirm exact terms upfront."
      />
    </div>
  );
}
