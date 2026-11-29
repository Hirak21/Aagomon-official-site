import { Link } from 'react-router-dom';
import {
  ArrowRight, BedDouble, CalendarCheck, CalendarClock, ChefHat, ClipboardCheck, ClipboardList,
  CreditCard, FileText, KeyRound, ReceiptIndianRupee, Settings, Sparkles, Wrench,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { isFeatureEnabled } from '@/lib/featureFlags';

// Essential operational modules active in production today.
const MODULES = [
  { icon: CalendarClock, title: 'Reservations & walk-ins', body: 'Future bookings and same-day arrivals with 6-digit Arrival PINs and double-booking protection.' },
  { icon: KeyRound, title: 'Check-in, Arrival PIN & KYC', body: 'Verify optional Arrival PINs, enforce UIDAI-masked Aadhaar or Voter ID KYC, and open the stay folio in one flow.' },
  { icon: BedDouble, title: 'Live room status board', body: 'One glance shows what is ready, occupied, dirty, inspection-pending, or blocked — built for the phone in a receptionist’s hand.' },
  { icon: ClipboardList, title: 'Active guest stay & staggered checkouts', body: 'Manage multi-room bookings together or check out settled rooms early without blocking active sibling rooms.' },
  { icon: ChefHat, title: 'Guest services & kitchen orders', body: 'Food, laundry and other requests flow from the desk to the kitchen with live status.' },
  { icon: ReceiptIndianRupee, title: 'Multi-room tariffs, split billing & GST', body: 'Per-room agreed rates, Proportional/Equal/Custom split payments, and optional 2026 Indian hotel GST slabs in exact paise.' },
  { icon: CreditCard, title: 'Checkout & invoice', body: 'Final balance, payment or authorised pending amount, printable invoice, and the room automatically returns to housekeeping.' },
  { icon: ClipboardCheck, title: 'Agent Ticket Service & SLA queue', body: 'Checkout automatically raises SLA-tracked housekeeping and maintenance tickets synced with room status.' },
  { icon: Sparkles, title: 'Housekeeping turnover & inspection', body: 'Staff accept, run the checklist, or resolve cleaning tickets so the room becomes Vacant Ready (or awaits inspection).' },
  { icon: Wrench, title: 'Maintenance blocking', body: 'Take a room out of inventory with a reason, so it can never be allocated while work is in progress.' },
  { icon: FileText, title: 'Daily dashboard & reports', body: 'Arrivals, departures, occupancy, revenue and pending payments — plus operational and financial reports for the owner.' },
  { icon: Settings, title: 'Roles, audit logs & backups', body: 'Owner, manager, reception, housekeeping and accountant roles with an append-only activity trail and export support.' },
];

// Non-essential unbuilt stubs stay hidden in production unless explicitly flagged on.
const FUTURE_STUBS = [
  'Restaurant POS', 'Dynamic pricing', 'Multi-property dashboard',
  'Payroll & attendance', 'Loyalty program', 'Full accounting',
];

export default function ProductPage({ featureOverrides = null }) {
  const showFutureStubs = isFeatureEnabled('comingSoonRoadmap', featureOverrides);

  return (
    <div className="animate-fade-up">
      <section className="border-b border-border/80">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-gold-strong">
            Product
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-[1.08] tracking-[-0.02em] text-primary sm:text-4xl lg:text-5xl">
            One calm workspace for the whole room lifecycle.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            Aagomon is a mobile-first operations system, not a room-status
            dashboard. Each module below runs in production today.
          </p>
        </div>
      </section>

      <section aria-labelledby="modules-title" className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <h2 id="modules-title" className="font-display text-2xl font-semibold text-primary sm:text-3xl">
          What is included
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-testid="product-modules-grid">
          {MODULES.map(({ icon: Icon, title, body }) => (
            <li key={title} className="rounded-xl border border-border bg-card p-5 shadow-card">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold-soft text-gold-strong" aria-hidden="true">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-sm font-extrabold text-foreground sm:text-base">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{body}</p>
            </li>
          ))}
        </ul>
      </section>

      {showFutureStubs && (
        <section aria-labelledby="scope-title" className="border-y border-border/80 bg-card/50" data-testid="product-future-stubs">
          <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
            <h2 id="scope-title" className="font-display text-2xl font-semibold text-primary sm:text-3xl">
              Planned future extensions
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
              Optional modules gated behind environment feature flags for future property rollouts.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {FUTURE_STUBS.map((item) => (
                <li key={item} className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-semibold text-muted-foreground">
                  {item} · Coming Soon
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="rounded-2xl border border-gold/40 bg-card p-6 shadow-raised sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-primary sm:text-3xl">
            See it against your own floor plan
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
            We configure your real room types and numbers, run mock scenarios
            with your staff, and stay alongside your register until the team is
            confident.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="min-h-12 px-6 text-sm font-bold shadow-raised">
              <Link to="/contact">Book a Live Demo <ArrowRight aria-hidden="true" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="min-h-12 border-gold-strong bg-card px-6 text-sm font-bold text-primary hover:bg-gold-soft">
              <Link to="/workflow"><CalendarCheck aria-hidden="true" className="mr-2 h-4 w-4" /> See How It Works</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
