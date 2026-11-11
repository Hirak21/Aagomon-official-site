import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { Icon, type IconName } from '../ui/Icon'
import { DashboardCard } from '../showcase/DashboardCard'
import { MacBookFrame, PhoneFrame } from '../showcase/Frames'
import { useReveal } from '../../lib/useReveal'

const highlights: { icon: IconName; title: string; desc: string }[] = [
  {
    icon: 'calendar',
    title: 'Reservations that just land',
    desc: 'Every booking in one inbox, with the details your team needs.',
  },
  {
    icon: 'bed',
    title: 'Rooms at a glance',
    desc: 'Availability and status update as the day happens.',
  },
  {
    icon: 'receipt',
    title: 'Billing that closes itself',
    desc: 'Itemised bills built during the stay, settled at checkout.',
  },
  {
    icon: 'chart',
    title: 'Reports you will actually read',
    desc: 'Occupancy and revenue, clear and current.',
  },
]

function PhonePreview() {
  const { ref, visible } = useReveal<HTMLDivElement>({ threshold: 0.1 })
  return (
    <div ref={ref} className={visible ? 'opacity-100' : 'opacity-95'}>
      <div className="border-b border-line bg-canvas-subtle/60 px-4 py-3 text-xs font-bold text-ink">
        Check-in
      </div>
      <div className="space-y-2 p-4">
        {[
          { n: 'A. Singh', r: '104', s: 'Reserved' },
          { n: 'P. Nair', r: '102', s: 'New' },
          { n: 'J. Menon', r: '106', s: 'New' },
        ].map((g) => (
          <div
            key={g.n}
            className="flex items-center justify-between rounded-lg border border-line bg-surface px-3 py-2 text-[0.7rem]"
          >
            <span className="font-semibold text-ink">{g.n}</span>
            <span className="text-muted">R{g.r}</span>
            <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[0.6rem] font-semibold text-brand-700">
              {g.s}
            </span>
          </div>
        ))}
        <div className="grid h-9 place-items-center rounded-lg bg-emerald-50 text-[0.65rem] font-semibold text-emerald-700">
          ✓ Checked in
        </div>
      </div>
    </div>
  )
}

export function Showcase() {
  return (
    <section id="showcase" className="container-page scroll-mt-24 py-20 lg:py-28">
      <SectionHeading
        eyebrow="Product preview"
        title="A dashboard that feels like a calm front desk"
        description="See the day at a glance, act from any device, and keep every part of the operation in sync."
      />

      <Reveal className="mt-14">
        <div className="relative">
          <div className="pointer-events-none absolute inset-x-10 top-10 -z-10 h-40 rounded-full bg-brand-200/30 blur-3xl" />
          <MacBookFrame>
            <DashboardCard interactive />
          </MacBookFrame>
          <div className="mt-8 flex justify-center lg:absolute lg:-bottom-6 lg:right-0 lg:mt-0">
            <PhoneFrame>
              <PhonePreview />
            </PhoneFrame>
          </div>
        </div>
      </Reveal>

      <div className="mt-24 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map((h, i) => (
          <Reveal key={h.title} delay={i * 60}>
            <div className="h-full rounded-2xl border border-line bg-surface p-5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <Icon name={h.icon} size={20} />
              </span>
              <h3 className="mt-3 text-sm font-bold text-ink">{h.title}</h3>
              <p className="mt-1.5 text-[0.82rem] leading-relaxed text-muted">
                {h.desc}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
