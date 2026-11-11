import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { Icon, type IconName } from '../ui/Icon'

interface Pair {
  before: string
  after: string
  emotion: string
  beforeIcon: IconName
  afterIcon: IconName
}

const pairs: Pair[] = [
  {
    before: 'Manual register',
    after: 'One dashboard',
    emotion: 'Clarity',
    beforeIcon: 'list',
    afterIcon: 'chart',
  },
  {
    before: 'WhatsApp thread',
    after: 'Guest timeline',
    emotion: 'Calm',
    beforeIcon: 'message',
    afterIcon: 'user',
  },
  {
    before: 'Excel sheets',
    after: 'Live reports',
    emotion: 'Control',
    beforeIcon: 'chart',
    afterIcon: 'analytics',
  },
  {
    before: 'Paper bills',
    after: 'One-click billing',
    emotion: 'Confidence',
    beforeIcon: 'receipt',
    afterIcon: 'receipt',
  },
]

export function Transformation() {
  return (
    <section className="container-page py-20 lg:py-28">
      <SectionHeading
        eyebrow="Before & after"
        title="From chaos to calm, one shift at a time"
        description="You do not need more software. You need the daily friction taken off your team's plate. Here is the same day, before and after Aagomon."
      />

      <ol className="mx-auto mt-12 max-w-3xl space-y-3">
        {pairs.map((p, i) => (
          <Reveal as="li" key={p.after} delay={i * 60}>
            <div className="grid items-center gap-3 rounded-2xl border border-line bg-surface p-4 shadow-soft sm:grid-cols-[1fr_auto_1fr] sm:gap-5 sm:p-5">
              <div className="flex items-center justify-end gap-3 text-right">
                <div className="min-w-0">
                  <div className="text-[0.68rem] font-semibold uppercase tracking-wide text-muted">
                    Before
                  </div>
                  <div className="truncate text-sm font-semibold text-ink-soft">
                    {p.before}
                  </div>
                </div>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-canvas-subtle text-muted">
                  <Icon name={p.beforeIcon} size={18} />
                </span>
              </div>

              <span
                aria-hidden="true"
                className="mx-auto grid h-8 w-8 place-items-center rounded-full bg-brand-50 text-brand-600"
              >
                <Icon name="arrow-down" size={16} />
              </span>

              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-500 text-white">
                  <Icon name={p.afterIcon} size={18} />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[0.68rem] font-semibold uppercase tracking-wide text-brand-600">
                      After
                    </span>
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[0.62rem] font-semibold text-emerald-700">
                      {p.emotion}
                    </span>
                  </div>
                  <div className="truncate text-sm font-bold text-ink">
                    {p.after}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
