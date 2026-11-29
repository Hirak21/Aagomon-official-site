import { Link } from 'react-router-dom';
import {
  ArrowRight, BedDouble, CalendarClock, CheckCircle2, ChefHat, ClipboardList,
  CreditCard, KeyRound, ReceiptIndianRupee, Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

// The one end-to-end lifecycle the pilot is built to support (AGENTS §4).
const STEPS = [
  { icon: CalendarClock, title: 'Reservation or walk-in', body: 'A future booking or a same-day guest. Availability is validated before anything is promised.' },
  { icon: BedDouble, title: 'Availability check', body: 'Occupied, blocked and maintenance rooms are excluded — overlapping allocation is refused, not warned about.' },
  { icon: KeyRound, title: 'Check-in & room assignment', body: 'The room is allocated, the folio opens, and any advance payment is recorded against the stay.' },
  { icon: ClipboardList, title: 'Active stay', body: 'One screen holds the room, guest, balance and notes that the desk actually needs.' },
  { icon: ChefHat, title: 'Guest service or manual charge', body: 'Food, laundry or a manual charge lands on the folio immediately, visible in the running balance.' },
  { icon: ReceiptIndianRupee, title: 'Payment', body: 'Cash, UPI, card, bank transfer or other — each recorded as an exact amount with a full history.' },
  { icon: CreditCard, title: 'Checkout', body: 'Final folio, final payment or an authorised pending balance, and the invoice is produced.' },
  { icon: Sparkles, title: 'Vacant Dirty → housekeeping', body: 'Checkout automatically creates the cleaning task; the room is not sellable yet.' },
  { icon: CheckCircle2, title: 'Cleaning → Vacant Ready', body: 'Staff run the checklist, the room returns to ready, and the next guest can be checked in.' },
];

const ROLES = [
  { role: 'Owner', can: 'Everything: financial reports, user management, settings, audit logs, overrides.' },
  { role: 'Manager', can: 'Reservations, check-in and checkout, rooms, stays, billing, payments, reports, staff operations.' },
  { role: 'Reception', can: 'Reservations, guest details, check-in, room changes, services, payments, checkout, limited reports.' },
  { role: 'Housekeeping', can: 'Assigned cleaning tasks, room cleaning status, checklists, maintenance reporting — no owner-level financial reports.' },
];

export default function WorkflowPage() {
  return (
    <div className="animate-fade-up">
      <section className="border-b border-border/80">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-gold-strong">
            Workflow
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-[1.08] tracking-[-0.02em] text-primary sm:text-4xl lg:text-5xl">
            From arrival to ready room, in one connected flow.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            Every step hands off to the next. Checkout creates housekeeping
            work; cleaning returns the room to sale. Nothing is retyped and
            nothing is lost between shifts.
          </p>
        </div>
      </section>

      <section aria-labelledby="lifecycle-title" className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <h2 id="lifecycle-title" className="font-display text-2xl font-semibold text-primary sm:text-3xl">
          The pilot lifecycle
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
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="rounded-2xl border border-gold/40 bg-card p-6 shadow-raised sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-primary sm:text-3xl">
            Walk the flow with your own data
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
            A live demo takes about thirty minutes and runs through arrival,
            charge, payment, checkout and turnover on your room list.
          </p>
          <Button asChild size="lg" className="mt-6 min-h-12 px-6 text-sm font-bold shadow-raised">
            <Link to="/contact">Book a Live Demo <ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
