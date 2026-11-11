import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'
import { Icon } from '../ui/Icon'
import { DashboardCard } from '../showcase/DashboardCard'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-mesh">
      <div className="container-page relative grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_1fr] lg:py-24">
        {/* Copy */}
        <div className="max-w-xl">
          <Badge variant="brand" className="mb-5">
            <Icon name="sparkles" size={13} /> Pilot Program · now onboarding
          </Badge>
          <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Hotel operations,
            <br />
            <span className="text-gradient">without the chaos.</span>
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Most small hotels still run on a paper register, a WhatsApp thread
            and a wall of spreadsheets — and it all falls apart when things get
            busy. Aagomon is the calm operating system for your property: one
            place where bookings, the front desk and the books stay in sync, so
            your day feels orderly instead of chaotic.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button to="/#pilot" size="lg" iconRight="arrow-right">
              Request Demo
            </Button>
            <Button to="/#showcase" size="lg" variant="outline">
              See the product
            </Button>
          </div>
          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4">
            {[
              { k: 'For', v: 'Small hospitality' },
              { k: 'Today', v: 'Free pilot' },
              { k: 'Support', v: 'Founder-led' },
            ].map((s) => (
              <div key={s.k}>
                <dt className="text-[0.72rem] font-medium uppercase tracking-wide text-muted">
                  {s.k}
                </dt>
                <dd className="mt-1 text-base font-bold text-ink">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Visual */}
        <div className="relative">
          <div className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-brand-200/40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-12 -left-8 h-56 w-56 rounded-full bg-emerald-200/40 blur-3xl" />
          <div className="relative animate-[float_7s_ease-in-out_infinite] [animation-delay:-2s]">
            <DashboardCard />
          </div>
          {/* floating mobile card */}
          <div className="absolute -bottom-8 -left-6 hidden w-40 rotate-[-6deg] sm:block">
            <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-float">
              <div className="bg-ink px-3 py-2 text-[0.65rem] font-semibold text-canvas">
                Check-in · Room 104
              </div>
              <div className="space-y-2 p-3">
                <div className="h-2 w-3/4 rounded bg-canvas-subtle" />
                <div className="h-2 w-1/2 rounded bg-canvas-subtle" />
                <div className="mt-2 rounded-lg bg-emerald-50 px-2 py-1 text-center text-[0.6rem] font-semibold text-emerald-700">
                  Confirmed ✓
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
