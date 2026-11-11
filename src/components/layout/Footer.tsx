import { Link } from 'react-router-dom'
import { Logo } from '../ui/Logo'
import { Icon } from '../ui/Icon'
import { navLinks, legalLinks, footerResources, siteConfig } from '../../lib/site'

const socials = [
  { name: 'twitter', label: 'X (Twitter)', href: 'https://twitter.com/aagomon' },
  { name: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/aagomon' },
  { name: 'github', label: 'GitHub', href: 'https://github.com/aagomon' },
  { name: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/aagomon' },
] as const

export function Footer() {
  return (
    <footer className="hairline mt-24 bg-canvas-subtle/60">
      <div className="container-page py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {siteConfig.tagline} Calm, practical operations software for small
              hospitality businesses.
            </p>
            <div className="mt-5 flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink-soft transition-colors hover:border-brand-400 hover:text-brand-600"
                >
                  <Icon name={s.name} size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink">Product</h3>
            <ul className="mt-4 space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-muted transition-colors hover:text-ink"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink">Resources</h3>
            <ul className="mt-4 space-y-3">
              {footerResources.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-muted transition-colors hover:text-ink"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  to="/legal/security"
                  className="text-sm text-muted transition-colors hover:text-ink"
                >
                  Security
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink">Legal</h3>
            <ul className="mt-4 space-y-3">
              {legalLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    to={l.href}
                    className="text-sm text-muted transition-colors hover:text-ink"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} {siteConfig.name}. A pilot-stage
            product. All rights reserved.
          </p>
          <p className="text-xs text-muted">
            Built with care for hotels, guest houses and homestays.
          </p>
        </div>
      </div>
    </footer>
  )
}
