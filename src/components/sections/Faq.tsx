import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { Icon } from '../ui/Icon'
import { faqs } from '../../data/faq'

const categoryOrder = [
  'Getting started',
  'Pricing',
  'Billing',
  'Features',
  'Hotels & properties',
  'Cloud & access',
  'Security',
  'Backups',
  'Migration',
  'Training & support',
  'Roadmap',
]

export function Faq() {
  const groups = categoryOrder
    .map((cat) => ({
      category: cat,
      items: faqs.filter((f) => f.category === cat),
    }))
    .filter((g) => g.items.length > 0)

  return (
    <section id="faq" className="container-page scroll-mt-24 py-20 lg:py-28">
      <SectionHeading
        eyebrow="Questions, answered"
        title="Questions hotel owners actually ask"
        description="We are early and honest about what exists today. If your question is not here, just ask."
      />

      <div className="mt-12 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-line bg-surface p-6">
            <h3 className="text-lg font-bold text-ink">Still unsure?</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Aagomon is in a pilot program. The fastest way to get a real
              answer is to reach the team directly — we reply personally.
            </p>
            <a
              href="mailto:hello@aagomon.com"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700"
            >
              <Icon name="mail" size={16} />
              hello@aagomon.com
            </a>
          </div>
        </Reveal>

        <div className="space-y-10">
          {groups.map((group) => (
            <Reveal key={group.category}>
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted">
                {group.category}
              </h3>
              <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
                {group.items.map((item) => (
                  <li key={item.question}>
                    <details className="group px-5 py-4">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[0.95rem] font-semibold text-ink">
                        {item.question}
                        <Icon
                          name="chevron-down"
                          size={18}
                          className="shrink-0 text-muted transition-transform duration-300 group-open:rotate-180"
                        />
                      </summary>
                      <p className="mt-2 pr-6 text-sm leading-relaxed text-muted">
                        {item.answer}
                      </p>
                    </details>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
