import { Icon } from '../ui/Icon'

export function AnnouncementBar() {
  return (
    <div className="bg-ink text-canvas">
      <div className="container-page flex items-center justify-center gap-2 py-2 text-center text-[0.8rem] font-medium">
        <span className="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
        <span>
          Pilot Program now open — we&rsquo;re onboarding a small number of
          properties.
        </span>
        <a
          href="#pilot"
          className="ml-1 inline-flex items-center gap-1 font-semibold text-brand-300 underline-offset-2 hover:underline"
        >
          Request a demo
          <Icon name="arrow-right" size={14} />
        </a>
      </div>
    </div>
  )
}
