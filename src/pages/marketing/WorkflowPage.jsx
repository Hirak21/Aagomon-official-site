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
import { ClosingCtaBand } from '@/components/marketing/ClosingCtaBand';
import { SeoHead } from '@/components/seo/SeoHead';
import { breadcrumbJsonLd, webPageJsonLd } from '@/lib/seo';

const STEPS = [
  { icon: Bot, title: 'Trilingual WhatsApp, website, or walk-in enquiry', body: 'Guests enquire in Assamese, Hindi, or English, or book through your Website Connector / desk — placing a 15-minute TTL provisional hold.' },
  { icon: BedDouble, title: 'ACID availability & 2-way OTA check', body: 'Occupied, maintenance-blocked, 15-min holds, and 2-way OTA iCal blocks are guarded by unique room-night locks; overlaps raise front-desk callback tickets.' },
  { icon: CalendarClock, title: 'UPI confirmation & 6-digit Arrival PIN', body: 'HMAC-verified Meta/Razorpay/Cashfree payment or desk deposit confirms the booking and generates a salted-HMAC 6-digit Arrival PIN.' },
  { icon: KeyRound, title: 'PIN verification, UIDAI KYC & check-in', body: 'Verify the Arrival PIN, store masked last-4 Aadhaar or Voter ID + coming-from/going-to details, and open the stay folio.' },
  { icon: ClipboardList, title: 'Active stay & multi-room control', body: 'One screen holds rooms, guests, negotiated per-room tariffs, and staggered early-checkout controls across group stays.' },
  { icon: ChefHat, title: 'Guest service or WhatsApp issue dispatch', body: 'Food and laundry land on the folio immediately; guest WhatsApp complaints automatically spawn MAINTENANCE_FIX or GUEST_RECOVERY SLA tickets.' },
  { icon: ReceiptIndianRupee, title: 'Integer-paise split payment & optional GST', body: 'Proportional (Largest Remainder), Equal, or Custom splits across Cash, UPI, Card, and bank transfer with optional 2026 Indian hotel GST.' },
  { icon: CreditCard, title: 'Checkout & PIN revocation', body: 'Final folio invoice is produced (cleanly omitting GST columns when off), the Arrival PIN is revoked, and housekeeping is notified automatically.' },
  { icon: Sparkles, title: 'Vacant Dirty → SLA ticket → Vacant Ready', body: 'Checkout spawns a HOUSEKEEPING_CLEAN ticket; completing the checklist returns the room cleanly to Vacant Ready or Inspection.' },
];

const ROLES = [
  { role: 'Owner', can: 'Everything: financial reports, user management, settings, audit logs, overrides, and CLI access.' },
  { role: 'Manager', can: 'Reservations, check-in and checkout, rooms, stays, SLA tickets, billing, payments, reports, staff operations.' },
  { role: 'Reception', can: 'Reservations, Arrival PIN verification, KYC check-in, room changes, services, split payments, checkout, limited reports.' },
  { role: 'Housekeeping', can: 'Assigned cleaning tickets, room cleaning status, checklists, maintenance reporting — zero owner financial exposure.' },
  { role: 'Accountant', can: 'Financial reports, split payment ledgers, GST slab reports, and export audits — read-scoped without front-desk room overrides.' },
];

export default function WorkflowPage() {
  return (
    <div className="animate-fade-up">
      <SeoHead
        title="Autonomous Workflow | Aagomon AaaS Hospitality Platform"
        description="See how Aagomon AaaS executes every step from trilingual WhatsApp holds and Arrival PINs to split Cash/UPI folios and SLA housekeeping tickets."
        path="/workflow"
        jsonLd={[
          webPageJsonLd({
            name: 'Aagomon Autonomous AaaS Workflow',
            description: 'Event-driven arrival-to-ready room lifecycle and role-based access control.',
            path: '/workflow',
          }),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Workflow', path: '/workflow' },
          ]),
        ]}
      />

      <section className="border-b border-border/80">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-gold-strong">
            AaaS Execution Loop
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-[1.08] tracking-[-0.02em] text-primary sm:text-4xl lg:text-5xl">
            From arrival to ready room, in one connected flow.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            Every step hands off autonomously via an idempotent domain-events
            outbox. WhatsApp holds reserve rooms; checkout dispatches SLA
            housekeeping tickets; resolving tickets returns rooms to sale.
          </p>
        </div>
      </section>

      <section aria-labelledby="lifecycle-title" className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <h2 id="lifecycle-title" className="font-display text-2xl font-semibold text-primary sm:text-3xl">
          The autonomous lifecycle
        </h2>
        <ol className="mt-8 space-y-3">
          {STEPS.map(({ icon: Icon, title, body }, index) => (
            <li key={title} className="flex gap-4 rounded-xl border border-border bg-card p-4 shadow-card sm:p-5">
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-extrabold text-primary-foreground"
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold-soft text-gold-strong" aria-hidden="true">
                <Icon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h3 className="text-sm font-extrabold text-foreground sm:text-base">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="roles-title" className="border-y border-border/80 bg-card/50">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
          <h2 id="roles-title" className="font-display text-2xl font-semibold text-primary sm:text-3xl">
            Who does what
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
            Permissions are enforced on the server, not just hidden in the
            interface. Hiding a button is not authorization.
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th scope="col" className="py-3 pr-4 text-xs font-extrabold uppercase tracking-[0.12em] text-muted-foreground">Role</th>
                  <th scope="col" className="py-3 text-xs font-extrabold uppercase tracking-[0.12em] text-muted-foreground">Access</th>
                </tr>
              </thead>
              <tbody>
                {ROLES.map(({ role, can }) => (
                  <tr key={role} className="border-b border-border/70 align-top">
                    <th scope="row" className="py-3.5 pr-4 font-bold text-foreground">{role}</th>
                    <td className="py-3.5 leading-6 text-muted-foreground">{can}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-success">
            <CheckCircle2 aria-hidden="true" className="h-4 w-4" />
            Every autonomous hold, split receipt, and ticket transition records an append-only audit event.
          </p>
        </div>
      </section>

      <ClosingCtaBand
        heading="Walk the autonomous flow with your own data"
        body="A live demo takes about thirty minutes and runs through WhatsApp holds, Arrival PIN check-in, split billing, checkout, and SLA turnover on your room list."
        secondaryLabel="Explore Agentic Capabilities"
        secondaryTo="/product"
      />
    </div>
  );
}
