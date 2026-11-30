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
import { ClosingCtaBand } from '@/components/marketing/ClosingCtaBand';
import { SeoHead } from '@/components/seo/SeoHead';
import { isFeatureEnabled } from '@/lib/featureFlags';
import { breadcrumbJsonLd, softwareApplicationJsonLd } from '@/lib/seo';

// Essential operational modules active in production today.
const MODULES = [
  { group: 'front-desk', icon: CalendarClock, title: 'Reservations & walk-ins', body: 'Future bookings and same-day arrivals with 6-digit Arrival PINs and ACID double-booking protection.' },
  { group: 'front-desk', icon: KeyRound, title: 'Check-in, Arrival PIN & KYC', body: 'Verify salted-HMAC Arrival PINs, enforce UIDAI-masked Aadhaar or Voter ID KYC, and open the stay folio automatically.' },
  { group: 'housekeeping', icon: BedDouble, title: 'Live room status board', body: 'One glance shows what is ready, occupied, dirty, inspection-pending, or OTA/maintenance blocked on any phone.' },
  { group: 'front-desk', icon: ClipboardList, title: 'Active guest stay & staggered checkouts', body: 'Manage multi-room bookings together or check out settled rooms early without blocking active sibling rooms.' },
  { group: 'billing', icon: ChefHat, title: 'Guest services & kitchen orders', body: 'Food, laundry and other requests post from the desk or guest flow onto the folio with live kitchen status.' },
  { group: 'billing', icon: ReceiptIndianRupee, title: 'Multi-room tariffs, split billing & GST', body: 'Per-room agreed rates, Proportional/Equal/Custom split payments, and optional 2026 Indian hotel GST slabs in exact paise.' },
  { group: 'billing', icon: CreditCard, title: 'Checkout & invoice', body: 'Final balance, payment or authorised pending amount, printable invoice, and the room automatically dispatches to housekeeping.' },
  { group: 'housekeeping', icon: ClipboardCheck, title: 'Agent Ticket Service & SLA queue', body: 'Checkout, stale 15-min holds, OTA overlaps, and guest complaints auto-dispatch SLA-tracked tickets synced with rooms.' },
  { group: 'housekeeping', icon: Sparkles, title: 'Housekeeping turnover & inspection', body: 'Staff accept, run the checklist, or resolve cleaning tickets so the room transitions to Vacant Ready automatically.' },
  { group: 'housekeeping', icon: Wrench, title: 'Maintenance blocking', body: 'Take a room out of inventory with a reason, so neither desk nor agents can allocate it during repairs.' },
  { group: 'admin', icon: FileText, title: 'Daily dashboard & reports', body: 'Arrivals, departures, occupancy, revenue and pending payments — plus operational and financial reports for the owner.' },
  { group: 'admin', icon: Settings, title: 'Roles, audit logs & backups', body: 'Owner, manager, reception, housekeeping and accountant roles with an append-only activity trail and export support.' },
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
    badge: 'Agent Workforce 01 · AS / HI / EN',
    title: 'Trilingual WhatsApp Booking & Service Concierge',
    body: 'Assamese (অসমীয়া & Romanized Axomiya), Hindi/Hinglish, and English agent strictly tool-grounded on M2M Bridge inventory, 15-min TTL holds, UPI deep links, and HMAC webhooks.',
  },
  {
    icon: RefreshCw,
    badge: 'Agent Workforce 02 · 15-Min Sync',
    title: '2-Way OTA iCal Channel Sync',
    body: 'Publishes PII-free tokenized .ics room feeds for Booking.com & Airbnb while importing inbound OTA blocks every 15 minutes with automatic overlap conflict tickets.',
  },
  {
    icon: Globe,
    badge: 'Agent Workforce 03 · CORS Locked',
    title: 'Embeddable Website Booking Connector',
    body: 'Public availability and 15-minute provisional hold API keys scoped per property origin, returning instant UPI links and WhatsApp handoffs on your own site.',
  },
  {
    icon: Terminal,
    badge: 'Control Plane · Typer CLI',
    title: 'Operator CLI & Runtime Module Toggles',
    body: 'Full terminal CLI (status, checkin, split-pay, checkout, tickets, ical-sync, whatsapp-sim) plus CEO Super Admin runtime toggles for GST, WhatsApp, Website, and OTA sync.',
  },
];

// Non-essential unbuilt stubs stay hidden in production unless explicitly flagged on.
const FUTURE_STUBS = [
  'Restaurant POS', 'Dynamic pricing', 'Multi-property dashboard',
  'Payroll & attendance', 'Loyalty program', 'Full accounting',
];

export default function ProductPage({ featureOverrides = null }) {
  const showFutureStubs = isFeatureEnabled('comingSoonRoadmap', featureOverrides);
  const [selectedGroup, setSelectedGroup] = useState('all');

  const visibleModules =
    selectedGroup === 'all'
      ? MODULES
      : MODULES.filter((mod) => mod.group === selectedGroup);

  return (
    <div className="animate-fade-up">
      <SeoHead
        title="Agentic Capabilities | Aagomon AaaS Hospitality Platform"
        description="Explore Aagomon AaaS: trilingual WhatsApp booking concierge, autonomous SLA Agent Tickets, 2-way OTA iCal sync, Website Connector, split Cash/UPI folios, and Operator CLI."
        path="/product"
        jsonLd={[
          softwareApplicationJsonLd(),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Product', path: '/product' },
          ]),
        ]}
      />

      <section className="border-b border-border/80">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-gold-strong">
            AaaS Capabilities · Not SaaS
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-[1.08] tracking-[-0.02em] text-primary sm:text-4xl lg:text-5xl">
            One calm workspace for the whole room lifecycle.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            Old SaaS stops at data entry forms. Aagomon is Agent-as-a-Service
            (AaaS): an autonomous digital workforce that connects guest WhatsApp
            conversations, SLA ticket dispatch, two-way OTA sync, and integer-paise
            billing without manual handoffs.
          </p>
        </div>
      </section>

      <section aria-labelledby="agentic-layer-title" className="border-b border-border/80 bg-card/50">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-gold-strong">
            Autonomous agent layer
          </p>
          <h2 id="agentic-layer-title" className="mt-2 font-display text-2xl font-semibold text-primary sm:text-3xl">
            Living AaaS agents, channel sync &amp; operator tooling
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
            Controlled per property through runtime module flags inside the Aagomon
            control plane and backed by strict ACID locks and HMAC webhooks.
          </p>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {AGENTIC_MODULES.map(({ icon: Icon, badge, title, body }) => (
              <li key={title} className="rounded-xl border border-border bg-card p-5 shadow-card">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-soft text-brand" aria-hidden="true">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-info/30 bg-info-soft px-2.5 py-0.5 text-[11px] font-bold text-info">
                    {badge}
                  </span>
                </div>
                <h3 className="mt-4 text-sm font-extrabold text-foreground sm:text-base">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="modules-title" className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 id="modules-title" className="font-display text-2xl font-semibold text-primary sm:text-3xl">
            What is included
          </h2>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter modules by operational area">
            {CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                aria-pressed={selectedGroup === category.id}
                onClick={() => setSelectedGroup(category.id)}
                className={`min-h-11 rounded-full border px-3.5 text-xs font-bold ${
                  selectedGroup === category.id
                    ? 'border-brand bg-brand text-white'
                    : 'border-border bg-card text-foreground hover:bg-brand-soft'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-testid="product-modules-grid">
          {visibleModules.map(({ icon: Icon, title, body }) => (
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
                  {item} · Planned Extension
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <ClosingCtaBand
        heading="See it against your own floor plan"
        body="We configure your real room types and numbers, run live WhatsApp holds and SLA ticket scenarios with your staff, and confirm every detail upfront."
      />
    </div>
  );
}
