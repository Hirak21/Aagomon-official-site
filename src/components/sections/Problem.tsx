import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { Icon, type IconName } from '../ui/Icon'

const pains: { icon: IconName; title: string; desc: string }[] = [
  {
    icon: 'list',
    title: 'Paper registers',
    desc: 'Guest details live in a book that leaves with no one and searches badly.',
  },
  {
    icon: 'chart',
    title: 'Excel for everything',
    desc: 'Availability, billing and reports stitched together across fragile spreadsheets.',
  },
  {
    icon: 'message',
    title: 'WhatsApp chaos',
    desc: 'Bookings, questions and changes buried in a thread you cannot report on.',
  },
  {
    icon: 'receipt',
    title: 'Manual billing',
    desc: 'Bills rebuilt by hand at checkout, easy to get wrong and slow for the guest.',
  },
  {
    icon: 'bed',
    title: 'No room visibility',
    desc: 'No quick way to see what is occupied, reserved, cleaning or ready.',
  },
  {
    icon: 'clock',
    title: 'Delayed reports',
    desc: 'By the time the day is reconciled, the decisions it should inform are past.',
  },
]

export function Problem() {
  return (
    <section className="container-page py-20 lg:py-28">
      <SectionHeading
        eyebrow="The reality today"
        title="Most small properties run on tools that were never built for them"
        description="Paper, spreadsheets and messaging apps get you started — but they do not talk to each other, and they fall apart the moment things get busy."
      />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {pains.map((p, i) => (
          <Reveal key={p.title} delay={i * 60}>
            <div className="group h-full rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-canvas-subtle text-ink-soft transition-colors group-hover:bg-brand-50 group-hover:text-brand-600">
                <Icon name={p.icon} size={22} />
              </span>
              <h3 className="mt-4 text-lg font-bold text-ink">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
