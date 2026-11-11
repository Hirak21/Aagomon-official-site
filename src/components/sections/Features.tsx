import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { Icon } from '../ui/Icon'
import { features } from '../../data/content'

export function Features() {
  return (
    <section id="features" className="container-page scroll-mt-24 py-20 lg:py-28">
      <SectionHeading
        eyebrow="What's inside"
        title="The daily work, made calm"
        description="Ten focused modules that replace the scattered tools — each one takes a small piece of daily friction off your team."
      />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => (
          <Reveal key={f.title} delay={(i % 3) * 70}>
            <article className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600 transition-transform duration-300 group-hover:scale-105">
                <Icon name={f.icon} size={22} />
              </span>
              <h3 className="mt-4 text-lg font-bold text-ink">{f.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                {f.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {f.points.map((p) => (
                  <li
                    key={p}
                    className="inline-flex items-center gap-1 rounded-full bg-canvas-subtle px-2.5 py-1 text-[0.72rem] font-medium text-ink-soft"
                  >
                    <Icon name="check" size={12} className="text-emerald-600" />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
