import { useState } from 'react';
import { Check, IndianRupee } from 'lucide-react';
import { ClosingCtaBand } from '@/components/marketing/ClosingCtaBand';
import { SeoHead } from '@/components/seo/SeoHead';
import { breadcrumbJsonLd, webPageJsonLd } from '@/lib/seo';

// AGENTS §15: these are the expected pricing direction, not final list
// prices. Nothing here claims a subscription is billed today — the pilot
// runs on an agreed arrangement and self-service billing is not shipped.
const PLANS = [
  {
    name: 'Starter',
    monthly: '₹1,499',
    yearly: '₹14,999',
    limit: 'Up to 15 rooms',
    features: [
      'Core Autonomous PMS, Arrival PINs, KYC & Split Billing',
      'Self-dispatching SLA Agent Tickets & Housekeeping queue',
      'Roles, audit logs, reports & exports',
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
      'Trilingual WhatsApp Booking & Service Agent toggle (AS / HI / EN)',
      '2-Way OTA iCal Sync & Website Connector support',
      'Priority support & monthly operations report',
    ],
    featured: true,
  },
];

const PACKS = [
  {
    name: 'Aagomon Operations Pack',
    body: 'AaaS deployment + setup + staff onboarding + support + monthly report.',
  },
  {
    name: 'Aagomon Growth Pack',
    body: 'Operations Pack + Google Business Profile + review support + website updates + direct-booking Website Connector + local SEO monitoring.',
  },
];

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState('monthly');

  return (
    <div className="animate-fade-up">
      <SeoHead
        title="Pricing & Deployment | Aagomon AaaS Hospitality Platform"
        description="Straightforward indicative pricing to deploy Aagomon AaaS for properties of 5–40 rooms: Starter ₹1,499/month, Standard ₹2,499/month, and assisted onboarding."
        path="/pricing"
        jsonLd={[
          webPageJsonLd({
            name: 'Aagomon AaaS Pricing',
            description: 'Starter and Standard deployment plans for independent hotels and guest houses.',
            path: '/pricing',
          }),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Pricing', path: '/pricing' },
          ]),
        ]}
      />

      <section className="border-b border-border/80">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-gold-strong">
            Pricing · Deploy Aagomon AaaS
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
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 id="plans-title" className="font-display text-2xl font-semibold text-primary sm:text-3xl">
            Plans
          </h2>
          <div
            role="group"
            aria-label="Billing cycle display"
            className="inline-flex rounded-full border border-border bg-card p-1"
          >
            <button
              type="button"
              aria-pressed={billingCycle === 'monthly'}
              onClick={() => setBillingCycle('monthly')}
              className={`min-h-10 rounded-full px-4 text-xs font-bold ${
                billingCycle === 'monthly'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              aria-pressed={billingCycle === 'yearly'}
              onClick={() => setBillingCycle('yearly')}
              className={`min-h-10 rounded-full px-4 text-xs font-bold ${
                billingCycle === 'yearly'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Yearly (2 months saved)
            </button>
          </div>
        </div>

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
                  : `(${plan.monthly}/month equivalent)`}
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
            Optional Nilachal Tech Solutions service layers around Aagomon AaaS.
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

      <ClosingCtaBand
        heading="Get the exact quote for your property"
        body="Tell us your room count and which AaaS agents (WhatsApp Concierge, 2-Way OTA iCal, Website Connector, 2026 GST) you want activated — we will confirm exact terms upfront."
      />
    </div>
  );
}
