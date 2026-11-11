import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { Icon, type IconName } from '../ui/Icon'

interface TrustItem {
  icon: IconName
  title: string
  body: string
}

const items: TrustItem[] = [
  {
    icon: 'sparkles',
    title: 'Pilot Program',
    body: 'We onboard a small number of properties at a time and shape the product around their real feedback.',
  },
  {
    icon: 'shield',
    title: 'Security',
    body: 'Your data is encrypted in transit and at rest, in secure cloud infrastructure we describe openly.',
  },
  {
    icon: 'cloud',
    title: 'Cloud Architecture',
    body: 'Runs in the browser and syncs to the cloud — use it from the desk, the floor or your phone.',
  },
  {
    icon: 'lock',
    title: 'Data Ownership',
    body: 'Your data is yours. Export it anytime, and we delete it on request per our retention schedule.',
  },
  {
    icon: 'clock',
    title: 'Backups',
    body: 'Automated backups are taken regularly, and we test restoration as part of how we operate.',
  },
  {
    icon: 'lifebuoy',
    title: 'Human Support',
    body: 'Pilot participants reach the team directly by email and WhatsApp — and we reply personally.',
  },
  {
    icon: 'trending-up',
    title: 'Product Roadmap',
    body: 'OTA sync, direct booking and stronger offline support are on the way, shaped by what you tell us.',
  },
  {
    icon: 'heart',
    title: 'Product Philosophy',
    body: 'Not a bigger system. A calmer one — built for operational relief, not feature density.',
  },
]

export function Trust() {
  return (
    <section className="bg-canvas-subtle/60 py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Why trust us"
          title="Built to be relied on, not just admired"
          description="No certifications to name yet and no customers to quote — just the practices we actually follow, stated plainly."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={(i % 4) * 60}>
              <div className="group h-full rounded-2xl border border-line bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon name={it.icon} size={20} />
                </span>
                <h3 className="mt-3 text-sm font-bold text-ink">{it.title}</h3>
                <p className="mt-1.5 text-[0.82rem] leading-relaxed text-muted">
                  {it.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
