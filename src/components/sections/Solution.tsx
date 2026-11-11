import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { Icon } from '../ui/Icon'
import { solutionFlow } from '../../data/content'

export function Solution() {
  return (
    <section id="solutions" className="container-page scroll-mt-24 py-20 lg:py-28">
      <SectionHeading
        eyebrow="How Aagomon helps"
        title="One calm flow, from the first booking to the final report"
        description="Each step hands off to the next. Nothing is re-typed, nothing is lost, and your team always knows what is happening."
      />
      <div className="relative mx-auto mt-14 max-w-3xl">
        <div
          aria-hidden="true"
          className="absolute left-[27px] top-2 bottom-2 w-px bg-gradient-to-b from-brand-200 via-line to-emerald-200 sm:left-1/2"
        />
        <ol className="space-y-4">
          {solutionFlow.map((step, i) => {
            const left = i % 2 === 0
            const isLast = i === solutionFlow.length - 1
            return (
              <Reveal as="li" key={step.title} delay={i * 50}>
                <div
                  className={`relative flex items-center gap-4 sm:gap-0 ${
                    left ? 'sm:flex-row' : 'sm:flex-row-reverse'
                  }`}
                >
                  <div
                    className={`flex w-full items-center gap-4 sm:w-1/2 ${
                      left ? 'sm:justify-end sm:pr-10' : 'sm:justify-start sm:pl-10'
                    }`}
                  >
                    <div className="flex-1 rounded-2xl border border-line bg-surface p-5 shadow-soft transition-shadow hover:shadow-card">
                      <div className="flex items-center gap-3">
                        <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                          <Icon name={step.icon} size={20} />
                        </span>
                        <h3 className="text-base font-bold text-ink">
                          {step.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {step.description}
                      </p>
                    </div>
                  </div>
                  <span className="absolute left-[14px] grid h-7 w-7 place-items-center rounded-full border border-line bg-canvas text-[0.7rem] font-bold text-brand-600 sm:left-1/2 sm:-translate-x-1/2">
                    {i + 1}
                  </span>
                  <div className="hidden sm:block sm:w-1/2" />
                </div>
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="animate-flow-bob pointer-events-none absolute left-[27px] top-full -translate-x-1/2 -translate-y-1 text-brand-300 sm:left-1/2"
                  >
                    <Icon name="arrow-down" size={16} />
                  </span>
                )}
              </Reveal>
            )
          })}
        </ol>
        <p className="mt-8 text-center text-sm font-medium text-muted">
          And the next morning, it begins again — calmer.
        </p>
      </div>
    </section>
  )
}
