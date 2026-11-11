import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { Icon } from '../ui/Icon'
import { comparison } from '../../data/content'

export function WhyChoose() {
  return (
    <section className="bg-canvas-subtle/60 py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Why Aagomon"
          title="The difference is in the daily work"
          description="Same property, same team — a calmer way to run it."
        />

        <Reveal className="mt-12">
          <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">
                Comparison between traditional tools and Aagomon
              </caption>
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="px-5 py-4 text-muted">
                    Area
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-4 font-semibold text-ink-soft"
                  >
                    Traditional tools
                  </th>
                  <th
                    scope="col"
                    className="bg-brand-50/60 px-5 py-4 font-semibold text-brand-700"
                  >
                    With Aagomon
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, i) => (
                  <tr
                    key={row.area}
                    className={i % 2 ? 'bg-canvas-subtle/40' : ''}
                  >
                    <th
                      scope="row"
                      className="px-5 py-4 font-semibold text-ink"
                    >
                      {row.area}
                    </th>
                    <td className="px-5 py-4 text-muted">{row.traditional}</td>
                    <td className="bg-brand-50/30 px-5 py-4 text-ink-soft">
                      <span className="inline-flex items-start gap-2">
                        <Icon
                          name="check-circle"
                          size={16}
                          className="mt-0.5 shrink-0 text-emerald-600"
                        />
                        {row.aagomon}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
