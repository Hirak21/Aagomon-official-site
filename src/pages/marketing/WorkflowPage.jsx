import {
  BedDouble,
  Bot,
  CalendarClock,
  CheckCircle2,
  ChefHat,
  ClipboardList,
  CreditCard,
  KeyRound,
  ReceiptIndianRupee,
  Sparkles,
} from 'lucide-react';
import { BorderBeam } from '@/components/magicui/BorderBeam';
import { ClosingCtaBand } from '@/components/marketing/ClosingCtaBand';
import { SeoHead } from '@/components/seo/SeoHead';
import { breadcrumbJsonLd, webPageJsonLd } from '@/lib/seo';

const STEPS = [
  { icon: Bot, title: 'Trilingual WhatsApp, website, or walk-in enquiry', body: 'Guests enquire in Assamese, Hindi, or English, or book through your Website Connector or reception desk — placing a 15-minute provisional hold.' },
  { icon: BedDouble, title: 'Availability & 2-way OTA lock check', body: 'Occupied rooms, maintenance blocks, 15-min holds, and 2-way Booking.com/Airbnb iCal blocks prevent double bookings cleanly.' },
  { icon: CalendarClock, title: 'UPI confirmation & 6-digit Arrival PIN', body: 'Verified Razorpay/Cashfree/Meta payment or desk deposit confirms the reservation and issues a salted 6-digit Arrival PIN.' },
  { icon: KeyRound, title: 'PIN verification, masked KYC & check-in', body: 'Verify the Arrival PIN, capture masked last-4 Aadhaar or Voter ID + route details, and open the stay folio in seconds.' },
  { icon: ClipboardList, title: 'Active stay & multi-room control', body: 'Manage multi-room bookings together with agreed per-room rates and staggered early-checkout controls across group stays.' },
  { icon: ChefHat, title: 'Kitchen order & guest issue dispatch', body: 'In-stay food and laundry charges land on the guest folio automatically; WhatsApp complaints spawn maintenance or recovery SLA tickets.' },
  { icon: ReceiptIndianRupee, title: 'Integer-paise split payment & optional GST', body: 'Proportional (Largest Remainder), Equal, or Custom splits across Cash, UPI, Card, and bank transfer with toggleable 2026 Indian hotel GST.' },
  { icon: CreditCard, title: 'Checkout & Arrival PIN revocation', body: 'Final folio invoice renders cleanly (omitting GST columns when tax is off), revokes the Arrival PIN, and triggers housekeeping turnover.' },
  { icon: Sparkles, title: 'Vacant Dirty → SLA ticket → Vacant Ready', body: 'Checkout raises a tracked cleaning ticket on housekeeping phones; finishing the checklist returns the room to Vacant Ready.' },
];

const ROLES = [
  { role: 'Owner', can: 'Full property oversight: financial reports, user management, settings, active property switching, audit logs, overrides, and Operator CLI.' },
  { role: 'Manager', can: 'Reservations, check-in and checkout, rooms, stays, SLA tickets, billing, payments, property reports, and daily coordination.' },
  { role: 'Reception', can: 'Reservations, Arrival PIN verification, masked KYC check-in, room moves, stay kitchen/service entries, split payments, and checkout.' },
  { role: 'Housekeeping', can: 'Assigned cleaning tickets, room readiness updates, inspection checklists, and maintenance reporting — without financial exposure.' },
  { role: 'Accountant', can: 'Financial reports, split payment ledgers, GST slab reports, and export audits — scoped cleanly without front-desk room overrides.' },
];

export default function WorkflowPage() {
  return (
    <div className="animate-fade-up bg-background text-foreground">
      <SeoHead
        title="Autonomous Workflow | Aagomon Hospitality OS"
        description="See how Aagomon executes every hospitality step from trilingual WhatsApp holds and Arrival PINs to split Cash/UPI folios and SLA housekeeping turnover."
        path="/workflow"
        jsonLd={[
          webPageJsonLd({
            name: 'Aagomon Autonomous Workflow',
            description: 'Arrival-to-ready room lifecycle and role-based access control.',
            path: '/workflow',
          }),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Workflow', path: '/workflow' },
          ]),
        ]}
      />

      {/* Obsidian Header */}
      <section className="aagomon-dusk-atmosphere border-b border-border bg-background">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-gold-strong">
            Operational Execution Loop
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-[1.06] tracking-[-0.025em] text-foreground sm:text-5xl">
            From arrival to ready room, in one connected flow.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            WhatsApp holds reserve rooms; verified payments issue Arrival PINs;
            checkout dispatches cleaning tickets; resolving checklists brings
            rooms right back to sale.
          </p>
        </div>
      </section>

      {/* 9-Step Obsidian Lifecycle */}
      <section aria-labelledby="lifecycle-title" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-gold-strong">
          9 Verified Steps · LIVE
        </p>
        <h2 id="lifecycle-title" className="mt-2 font-display text-2xl font-semibold text-foreground sm:text-4xl">
          The autonomous lifecycle
        </h2>

        <div className="relative mt-8 overflow-hidden rounded-2xl border border-gold/25 bg-[var(--surface-card,#463A30)] p-5 shadow-raised sm:p-8">
          <BorderBeam size={240} duration={12} colorFrom="#F2C97D" colorTo="#8F2418" />
          <ol className="relative z-10 divide-y divide-border/80">
            {STEPS.map(({ icon: Icon, title, body }, index) => (
              <li key={title} className="flex items-start gap-4 py-5 first:pt-1 last:pb-1 sm:gap-5">
                <span
                  className="tabular flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold text-xs font-extrabold text-gold-foreground"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary text-gold-strong sm:flex" aria-hidden="true">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-foreground">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* RBAC Matrix — Daylight Alabaster Contrast Band */}
      <section
        data-surface="daylight"
        aria-labelledby="roles-title"
        className="border-t border-border bg-background py-16 text-foreground sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-gold-strong">
            Server-Enforced Permissions
          </p>
          <h2 id="roles-title" className="mt-2 font-display text-3xl font-semibold text-primary sm:text-4xl">
            Who does what
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-7 text-muted-foreground">
            Permissions are enforced on the server, not hidden in UI menus. Hiding
            a button is never authorization.
          </p>

          {/* Mobile stacked view */}
          <div className="mt-6 space-y-3 md:hidden">
            {ROLES.map(({ role, can }) => (
              <div key={role} className="rounded-xl border border-border bg-card p-4 shadow-card">
                <p className="font-bold text-primary">{role}</p>
                <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{can}</p>
              </div>
            ))}
          </div>

          {/* Tablet / Desktop table */}
          <div className="mt-8 hidden overflow-hidden rounded-2xl border border-border bg-card shadow-card md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary/50">
                  <th scope="col" className="px-6 py-4 text-xs font-extrabold uppercase tracking-[0.12em] text-muted-foreground">Role</th>
                  <th scope="col" className="px-6 py-4 text-xs font-extrabold uppercase tracking-[0.12em] text-muted-foreground">Access Scope</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/80">
                {ROLES.map(({ role, can }) => (
                  <tr key={role} className="align-top">
                    <th scope="row" className="px-6 py-4 font-bold text-primary">{role}</th>
                    <td className="px-6 py-4 leading-6 text-muted-foreground">{can}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-success">
            <CheckCircle2 aria-hidden="true" className="h-4 w-4" />
            Every hold, split receipt, and ticket transition records an append-only audit event.
          </p>
        </div>
      </section>

      <ClosingCtaBand
        heading="Walk the autonomous flow with your own data"
        body="A live demo takes about thirty minutes and runs through WhatsApp holds, Arrival PIN check-in, split billing, checkout, and SLA turnover on your room list."
        secondaryLabel="Explore Product Directory"
        secondaryTo="/product"
      />
    </div>
  );
}
