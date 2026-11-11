import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { Icon, type IconName } from '../ui/Icon'

const observations: { icon: IconName; text: string }[] = [
  {
    icon: 'list',
    text: 'A guest register that lives in a book no one can search — and that walks out with no one.',
  },
  {
    icon: 'message',
    text: 'Bookings, changes and questions buried in a WhatsApp thread no one can report on.',
  },
  {
    icon: 'receipt',
    text: 'Bills rebuilt by hand at checkout — slow for the guest and easy to get wrong.',
  },
]

export function WhyExists() {
  return (
    <section className="container-page py-20 lg:py-28">
      <SectionHeading
        eyebrow="Why we exist"
        title="Born at the front desk, not in a boardroom"
        description="Aagomon began by watching how small hotels, guest houses and homestays actually run — and the moments that make a good team's day harder than it should be."
      />

      <Reveal className="mx-auto mt-12 max-w-3xl">
        <div className="rounded-2xl border border-line bg-surface p-7 shadow-card sm:p-9">
          <p className="text-base leading-relaxed text-ink-soft">
            We spent time where the work really happens — behind the desk on a
            sold-out weekend, on the floor during turnaround, on the phone when
            a booking goes missing. We watched the register no one can search,
            the message thread that quietly holds the real availability, and
            the spreadsheet reconciled by hand long after close. Aagomon is our
            answer to those specific moments. Not a bigger system. A calmer one.
          </p>
          <ul className="mt-7 space-y-3">
            {observations.map((o) => (
              <li
                key={o.text}
                className="flex items-start gap-3 rounded-xl border border-line bg-canvas-subtle/50 px-4 py-3"
              >
                <span className="mt-0.5 grid h-8 w-8 shrink-1 place-items-center rounded-lg bg-brand-50 text-brand-600">
                  <Icon name={o.icon} size={18} />
                </span>
                <p className="text-sm leading-relaxed text-ink-soft">{o.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  )
}
