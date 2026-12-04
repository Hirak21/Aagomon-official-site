import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Menu, Moon, Phone, Sun, X } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { whatsappEnquiryUrl } from '@/lib/whatsapp';

const APP_URL = (import.meta.env.VITE_APP_URL || '').replace(/\/$/, '');

const NAV_LINKS = [
  { to: '/product', label: 'Product' },
  { to: '/workflow', label: 'Workflow' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/contact', label: 'Book Demo' },
];

function PortalOrSandboxAction({ className, onClick, labelFallback = 'Live Sandbox' }) {
  if (APP_URL) {
    return (
      <a href={`${APP_URL}/login`} className={className} onClick={onClick}>
        Sign In
      </a>
    );
  }
  return (
    <a href="/#workbench" className={className} onClick={onClick}>
      {labelFallback}
    </a>
  );
}

/**
 * Shared Smoked Obsidian shell across all public marketing routes:
 * skip link, fixed-effect frosted obsidian navbar, mobile navigation drawer,
 * main semantic landmark, and 4-column dark architectural footer.
 */
export function MarketingShell({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLight, setIsLight] = useState(() =>
    typeof document !== 'undefined' && document.documentElement.dataset.theme === 'light',
  );
  const currentPath = typeof window !== 'undefined' ? window.location.pathname : '/';
  const whatsappUrl = whatsappEnquiryUrl();

  const toggleTheme = () => {
    const theme = isLight ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'light' ? '#F4EFE6' : '#3A3029');
    try {
      localStorage.setItem('aagomon-theme', theme);
    } catch {
      // The current page can still switch themes when storage is unavailable.
    }
    setIsLight(!isLight);
  };

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <div className="aagomon-paper-grain min-h-dvh overflow-x-hidden bg-background text-foreground">
      <a
        href="#main-content"
        className="absolute left-4 top-4 z-50 -translate-y-28 rounded-md bg-gold px-4 py-3 text-sm font-bold text-gold-foreground transition-transform focus:translate-y-0"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link
            to="/"
            aria-label="Aagomon home"
            className="flex min-h-11 items-center rounded-lg py-1"
            onClick={() => setMenuOpen(false)}
          >
            <Logo size="md" horizontal dark={!isLight} />
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => {
              const isActive = currentPath === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-11 items-center rounded-md px-3.5 text-sm transition-colors ${
                    isActive
                      ? 'font-bold text-gold-strong underline decoration-gold/60 decoration-2 underline-offset-8'
                      : 'font-medium text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Button
              asChild
              variant="outline"
              className="ml-3 min-h-11 border-gold/35 bg-card px-4 text-xs font-bold uppercase tracking-[0.08em] text-gold-strong hover:border-gold/60 hover:bg-secondary"
            >
              <PortalOrSandboxAction />
            </Button>
          </nav>

          <div className="flex items-center gap-2 md:hidden">
            <Button
              asChild
              size="sm"
              className="min-h-11 bg-gold px-3.5 text-xs font-bold text-gold-foreground hover:bg-gold-strong"
            >
              <Link to="/contact">Book Demo</Link>
            </Button>
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-primary-nav"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-card text-foreground hover:border-gold/40 hover:bg-secondary"
            >
              {menuOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="mobile-primary-nav"
            aria-label="Mobile navigation"
            className="border-t border-border bg-[var(--surface-background,#3E342C)] px-5 py-4 md:hidden"
          >
            <ul className="space-y-1.5">
              {NAV_LINKS.map((item) => {
                const isActive = currentPath === item.to;
                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={`flex min-h-11 items-center justify-between rounded-lg px-3.5 text-sm font-semibold ${
                        isActive
                          ? 'bg-gold text-gold-foreground'
                          : 'text-foreground hover:bg-card'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowRight aria-hidden="true" className="h-4 w-4 opacity-70" />
                    </Link>
                  </li>
                );
              })}
              <li>
                <PortalOrSandboxAction
                  onClick={() => setMenuOpen(false)}
                  labelFallback="Launch Interactive OS"
                  className="flex min-h-11 items-center justify-between rounded-lg border border-gold/25 bg-card px-3.5 text-sm font-semibold text-gold-strong"
                />
              </li>
            </ul>
          </nav>
        )}
      </header>

      <main id="main-content" className="relative z-10">{children}</main>

      <footer className="relative z-10 border-t border-border bg-[var(--surface-secondary,#352B25)]">
        <div className="mx-auto max-w-7xl px-5 pt-14 pb-20 sm:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div className="sm:col-span-2 lg:col-span-1">
              <Link to="/" aria-label="Aagomon home" className="inline-flex min-h-11 items-center rounded-lg">
                <Logo size="sm" horizontal dark={!isLight} />
              </Link>
              <p className="mt-4 max-w-xs text-sm leading-6 text-muted-foreground">
                Modern hospitality operating system built in Assam — coordinating
                check-ins, WhatsApp bookings, housekeeping SLAs, 2-way OTA sync,
                and exact-paise billing in one place.
              </p>
            </div>

            <nav aria-label="Product">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-gold-strong">
                Product
              </p>
              <ul className="mt-3 space-y-1">
                <li><Link to="/product" className="inline-flex min-h-11 items-center text-sm font-medium text-foreground/90 hover:text-gold-strong">Modules &amp; Roadmap</Link></li>
                <li><Link to="/workflow" className="inline-flex min-h-11 items-center text-sm font-medium text-foreground/90 hover:text-gold-strong">Operational Workflow</Link></li>
                <li><Link to="/pricing" className="inline-flex min-h-11 items-center text-sm font-medium text-foreground/90 hover:text-gold-strong">Pricing</Link></li>
              </ul>
            </nav>

            <nav aria-label="Company">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-gold-strong">
                Company
              </p>
              <ul className="mt-3 space-y-1">
                <li><Link to="/contact" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-foreground/90 hover:text-gold-strong">Book a Live Demo <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" /></Link></li>
                <li><PortalOrSandboxAction className="inline-flex min-h-11 items-center text-sm font-medium text-foreground/90 hover:text-gold-strong" labelFallback="Live Sandbox" /></li>
              </ul>
            </nav>

            <nav aria-label="Legal and support">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-gold-strong">
                Support
              </p>
              <ul className="mt-3 space-y-1">
                <li><Link to="/privacy" className="inline-flex min-h-11 items-center text-sm font-medium text-foreground/90 hover:text-gold-strong">Privacy Policy</Link></li>
                <li><Link to="/terms" className="inline-flex min-h-11 items-center text-sm font-medium text-foreground/90 hover:text-gold-strong">Terms of Service</Link></li>
                <li><Link to="/contact" className="inline-flex min-h-11 items-center text-sm font-medium text-foreground/90 hover:text-gold-strong">Contact</Link></li>
              </ul>
            </nav>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-border/80 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Nilachal Tech Solutions, Guwahati, Assam. All rights reserved.</p>
            <p>Aagomon — From check-in to checkout, everything in one place.</p>
          </div>
        </div>
      </footer>
      <button
        type="button"
        className="floating-theme shadow-card"
        aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
        title={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
        onClick={toggleTheme}
      >
        {isLight ? <Moon aria-hidden="true" size={20} /> : <Sun aria-hidden="true" size={20} />}
      </button>
      {whatsappUrl ? (
        <a
          className="floating-whatsapp shadow-card"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Enquire on WhatsApp"
          title="Enquire on WhatsApp"
        >
          <span className="whatsapp-icon" aria-hidden="true"><Phone size={13} /></span>
        </a>
      ) : currentPath !== '/contact' && (
        <Link
          className="floating-whatsapp shadow-card"
          to="/contact"
          aria-label="Request a WhatsApp callback"
          title="Request a WhatsApp callback"
        >
          <span className="whatsapp-icon" aria-hidden="true"><Phone size={13} /></span>
        </Link>
      )}
    </div>
  );
}
