import { useState } from 'react';
import {
  BedDouble,
  Bot,
  CalendarClock,
  ChefHat,
  ClipboardCheck,
  ClipboardList,
  CreditCard,
  FileText,
  Globe,
  KeyRound,
  ReceiptIndianRupee,
  RefreshCw,
  Settings,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react';
import { SpotlightCard } from '@/components/reactbits/SpotlightCard';
import { ClosingCtaBand } from '@/components/marketing/ClosingCtaBand';
import { SeoHead } from '@/components/seo/SeoHead';
import { ECOSYSTEM_COMING_SOON_MODULES } from '@/data/marketingContent';
import { breadcrumbJsonLd, softwareApplicationJsonLd } from '@/lib/seo';

// Essential operational modules active in production today.
const MODULES = [
  { group: 'front-desk', icon: CalendarClock, title: 'Reservations & walk-ins', body: 'Future bookings and same-day arrivals with 6-digit Arrival PINs and double-booking protection.' },
  { group: 'front-desk', icon: KeyRound, title: 'Check-in, Arrival PIN & KYC', body: 'Verify 6-digit Arrival PINs, store masked last-4 Aadhaar or Voter ID KYC, and open the stay folio in one flow.' },
  { group: 'housekeeping', icon: BedDouble, title: 'Live room status board', body: 'One glance shows what is ready, occupied, dirty, inspection-pending, or OTA/maintenance blocked on any phone.' },
  { group: 'front-desk', icon: ClipboardList, title: 'Active guest stay & staggered checkouts', body: 'Manage multi-room bookings together or check out settled rooms early without blocking active sibling rooms.' },
  { group: 'billing', icon: ChefHat, title: 'Guest services & kitchen orders', body: 'In-stay food, laundry, and extra bed orders post straight onto the guest folio with kitchen status.' },
  { group: 'billing', icon: ReceiptIndianRupee, title: 'Multi-room tariffs, split billing & GST', body: 'Per-room agreed rates, Proportional/Equal/Custom split payments, and optional 2026 Indian hotel GST in exact paise.' },
  { group: 'billing', icon: CreditCard, title: 'Checkout & invoice', body: 'Final balance, payment or authorised pending amount, printable invoice, and automatic housekeeping handover.' },
  { group: 'housekeeping', icon: ClipboardCheck, title: 'Agent Ticket Service & SLA queue', body: 'Checkout, stale 15-min holds, OTA overlaps, and guest issues auto-dispatch SLA-tracked tickets synced with rooms.' },
  { group: 'housekeeping', icon: Sparkles, title: 'Housekeeping turnover & inspection', body: 'Staff accept, run the checklist, or resolve cleaning tickets so inspected rooms return to Vacant Ready automatically.' },
  { group: 'housekeeping', icon: Wrench, title: 'Maintenance blocking', body: 'Take a room out of inventory with a reason so neither front desk nor channels can allocate it during repairs.' },
  { group: 'admin', icon: FileText, title: 'Daily & monthly reports', body: 'Property-scoped arrivals, departures, occupancy, revenue, pending payments, and exportable daily/monthly PDF reports.' },
  { group: 'admin', icon: Settings, title: 'Property Switcher, roles & audit logs', body: 'Owner, Manager, Reception, Housekeeping, and Accountant roles with active property switching and append-only activity logs.' },
];

const CATEGORIES = [
  { id: 'all', label: 'All 12 Core Capabilities' },
  { id: 'front-desk', label: 'Front Desk & KYC' },
  { id: 'billing', label: 'Kitchen & Split Billing' },
  { id: 'housekeeping', label: 'Room Board & SLA' },
  { id: 'admin', label: 'Reports & Roles' },
];

const AGENTIC_MODULES = [
  {
    icon: Bot,
    badge: 'LIVE · AS / HI / EN',
    title: 'Trilingual WhatsApp Booking & Service Concierge',
    body: 'Assamese (অসমীয়া & Romanized Axomiya), Hindi/Hinglish, and English concierge grounded strictly on verified availability, 15-min holds, UPI links, and signed payment webhooks.',
  },
  {
    icon: RefreshCw,
    badge: 'LIVE · 15-MIN SYNC',
    title: '2-Way OTA iCal Channel Sync',
    body: 'Publishes PII-free tokenized `.ics` room feeds for Booking.com & Airbnb while importing inbound OTA blocks every 15 minutes with overlap conflict alerts.',
  },
  {
    icon: Globe,
    badge: 'LIVE · ORIGIN LOCKED',
    title: 'Embeddable Website Booking Connector',
    body: 'Public availability and 15-minute provisional hold API keys scoped to your property website, returning instant UPI links and WhatsApp handoffs.',
  },
  {
    icon: Terminal,
    badge: 'LIVE · OPERATOR CLI',
    title: 'Operator CLI & Runtime Module Controls',
    body: 'Full terminal CLI (status, checkin, split-pay, checkout, tickets, ical-sync) plus per-property runtime toggles for GST, WhatsApp, Website, and OTA sync.',
  },
];

export default function ProductPage() {
  const [selectedGroup, setSelectedGroup] = useState('all');

  const visibleModules =
    selectedGroup === 'all'
      ? MODULES
      : MODULES.filter((mod) => mod.group === selectedGroup);

  return (
    <div className="animate-fade-up bg-background text-foreground">
      <SeoHead
        title="Product Capabilities & Roadmap | Aagomon Hospitality OS"
        description="Explore Aagomon Hospitality OS: trilingual WhatsApp concierge, Arrival PINs, SLA housekeeping dispatch, 2-way OTA iCal sync, split Cash/UPI folios, plus the transparent Coming Soon roadmap."
        path="/product"
        jsonLd={[
          softwareApplicationJsonLd(),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Product', path: '/product' },
          ]),
        ]}
      />

      {/* Obsidian Dusk Header */}
      <section className="aagomon-dusk-atmosphere border-b border-border bg-background">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-gold-strong">
            Product Directory · Live &amp; Roadmap
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-[1.06] tracking-[-0.025em] text-foreground sm:text-5xl">
            One calm workspace for the whole room lifecycle.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            Every live capability below runs in the production Aagomon operating
            system today. Upcoming modules are labeled explicitly as{' '}
            <span data-roadmap-status="coming-soon" className="font-mono text-xs font-bold uppercase tracking-[0.08em] text-gold-strong">
              Coming Soon
            </span>{' '}
            so you know exactly what deploys now versus next.
          </p>
        </div>
      </section>

      {/* Autonomous Channel & CLI Layer */}
      <section aria-labelledby="agentic-layer-title" className="border-b border-border bg-[var(--surface-background,#3E342C)]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-gold-strong">
            Autonomous Channels &amp; Sync · LIVE
          </p>
          <h2 id="agentic-layer-title" className="mt-2 font-display text-2xl font-semibold text-foreground sm:text-4xl">
            WhatsApp concierge, 2-way OTA sync &amp; operator controls
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
            Activated per property and backed by conflict-free room locks and signed webhooks.
          </p>

          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {AGENTIC_MODULES.map(({ icon: Icon, badge, title, body }) => (
              <li key={title}>
                <SpotlightCard theme="dark" spotlightColor="#DBA84B" className="h-full p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-gold/25 bg-gold-soft text-gold-strong" aria-hidden="true">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span
                      data-roadmap-status="live"
                      className="rounded border border-success/40 bg-success-soft px-2.5 py-0.5 font-mono text-[11px] font-bold text-success"
                    >
                      {badge}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-foreground">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{body}</p>
                </SpotlightCard>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Core 12 Operational Modules */}
      <section aria-labelledby="modules-title" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-gold-strong">
              Core Hospitality Ledger · LIVE
            </p>
            <h2 id="modules-title" className="mt-2 font-display text-2xl font-semibold text-foreground sm:text-4xl">
              What is included
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter modules by operational area">
            {CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                aria-pressed={selectedGroup === category.id}
                onClick={() => setSelectedGroup(category.id)}
                className={`min-h-11 rounded-lg border px-3.5 text-xs font-bold ${
                  selectedGroup === category.id
                    ? 'border-gold bg-gold text-gold-foreground'
                    : 'border-border bg-card text-muted-foreground hover:border-gold/35 hover:text-foreground'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-testid="product-modules-grid">
          {visibleModules.map(({ icon: Icon, title, body }) => (
            <li key={title}>
              <SpotlightCard theme="charcoal" spotlightColor="#DBA84B" className="h-full p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-gold/25 bg-gold-soft text-gold-strong" aria-hidden="true">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span data-roadmap-status="live" className="font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-success">
                    LIVE
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{body}</p>
              </SpotlightCard>
            </li>
          ))}
        </ul>
      </section>

      {/* Complete Planned Roadmap — Daylight Alabaster Contrast Band */}
      <section
        data-surface="daylight"
        aria-labelledby="scope-title"
        className="border-t border-border bg-background py-16 text-foreground sm:py-24"
        data-testid="product-roadmap-section"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-gold-strong">
                Roadmap · Not Claimed as Live Today
              </p>
              <h2 id="scope-title" className="mt-2 font-display text-3xl font-semibold text-primary sm:text-4xl">
                Planned future extensions
              </h2>
              <p className="mt-3 text-base leading-7 text-muted-foreground">
                Workforce attendance, payroll, inventory, standalone dining POS, and
                portfolio analytics currently being built next in the Aagomon platform.
              </p>
            </div>
            <span
              data-roadmap-status="coming-soon"
              className="rounded border border-gold/50 bg-gold-soft px-3 py-1 font-mono text-xs font-bold text-gold-strong"
            >
              {ECOSYSTEM_COMING_SOON_MODULES.length} COMING SOON
            </span>
          </div>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ECOSYSTEM_COMING_SOON_MODULES.map((item) => (
              <li
                key={item.id}
                data-roadmap-status="coming-soon"
                className="flex flex-col justify-between rounded-xl border border-border bg-card p-5 shadow-card"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                      {item.category}
                    </span>
                    <span className="rounded border border-gold/50 bg-gold-soft px-2 py-0.5 font-mono text-[10px] font-bold text-gold-strong">
                      COMING SOON
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-bold text-primary">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingCtaBand
        heading="See it against your own floor plan"
        body="We configure your real room types and numbers, run live WhatsApp holds and SLA ticket scenarios with your staff, and confirm every detail upfront."
      />
    </div>
  );
}
