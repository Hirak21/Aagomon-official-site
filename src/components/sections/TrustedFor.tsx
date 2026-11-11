import { Icon, type IconName } from '../ui/Icon'
import { Reveal } from '../ui/Reveal'

const items: { icon: IconName; title: string; desc: string }[] = [
  {
    icon: 'bed',
    title: 'Hotels & guest houses',
    desc: 'From five rooms to fifty, the interface stays calm and uncluttered.',
  },
  {
    icon: 'heart',
    title: 'Homestays & boutique',
    desc: 'Built small-first, so nothing ever feels enterprise-heavy.',
  },
  {
    icon: 'users',
    title: 'Your whole team',
    desc: 'Front desk, housekeeping and managers each get exactly what they need.',
  },
]

export function TrustedFor() {
  return (
    <section className="container-page -mt-6 lg:-mt-10">
      <Reveal className="grid gap-4 rounded-2xl border border-line bg-surface-translucent p-6 shadow-card backdrop-blur sm:grid-cols-3">
        {items.map((it) => (
          <div key={it.title} className="flex items-start gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
              <Icon name={it.icon} size={20} />
            </span>
            <div>
              <div className="text-sm font-bold text-ink">{it.title}</div>
              <p className="mt-1 text-[0.82rem] leading-relaxed text-muted">
                {it.desc}
              </p>
            </div>
          </div>
        ))}
      </Reveal>
    </section>
  )
}
