import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/button';

const APP_URL = (import.meta.env.VITE_APP_URL || '').replace(/\/$/, '');
const SIGN_IN_PATH = APP_URL ? `${APP_URL}/login` : '/login';

const NAV_LINKS = [
  { to: '/product', label: 'Product' },
  { to: '/workflow', label: 'Workflow' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/contact', label: 'Book Demo' },
];

function SignInLink({ className, children, onClick }) {
  if (APP_URL) {
    return (
      <a href={SIGN_IN_PATH} className={className} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link to="/login" className={className} onClick={onClick}>
      {children}
    </Link>
  );
}

/**
 * Shared chrome for every public marketing route: skip link, sticky header
 * with responsive mobile drawer, main landmark, and 4-column footer.
 */
export function MarketingShell({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const currentPath = typeof window !== 'undefined' ? window.location.pathname : '/';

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
        className="absolute left-4 top-4 z-50 -translate-y-24 rounded-md bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-transform focus:translate-y-0"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 border-b border-border/80 bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link
            to="/"
            aria-label="Aagomon home"
            className="flex min-h-11 items-center rounded-lg py-1"
            onClick={() => setMenuOpen(false)}
          >
            <Logo size="md" horizontal />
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
                      ? 'font-bold text-brand underline decoration-brand/40 decoration-2 underline-offset-8'
                      : 'font-medium text-muted-foreground hover:text-primary'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Button
              asChild
              variant="outline"
              className="ml-3 min-h-11 border-border bg-card px-4 font-semibold text-primary hover:bg-secondary/70"
            >
              <SignInLink>Sign In</SignInLink>
            </Button>
          </nav>

          <div className="flex items-center gap-2 md:hidden">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="min-h-11 border-gold-strong bg-card px-3.5 text-xs font-bold text-primary hover:bg-gold-soft"
            >
              <SignInLink>Sign In</SignInLink>
            </Button>
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-primary-nav"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-card text-primary hover:bg-gold-soft"
            >
              {menuOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="mobile-primary-nav"
            aria-label="Mobile navigation"
            className="border-t border-border bg-background px-5 py-4 md:hidden"
          >
            <ul className="space-y-1">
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
                          ? 'bg-brand text-white'
                          : 'text-foreground hover:bg-card'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowRight aria-hidden="true" className="h-4 w-4 opacity-70" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </header>

      <main id="main-content" className="relative z-10">{children}</main>

      <footer className="relative z-10 border-t border-border/80 bg-card/70">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="sm:col-span-2 lg:col-span-1">
              <Link to="/" aria-label="Aagomon home" className="inline-flex min-h-11 items-center rounded-lg">
                <Logo size="sm" horizontal />
              </Link>
              <p className="mt-3 max-w-xs text-sm leading-6 text-muted-foreground">
                Agent-as-a-Service (AaaS) hospitality operations system for
                independent hotels, guest houses, lodges and homestays in India.
              </p>
            </div>

            <nav aria-label="Product">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-muted-foreground">
                Product
              </p>
              <ul className="mt-3 space-y-1">
                <li><Link to="/product" className="inline-flex min-h-11 items-center text-sm font-semibold text-foreground hover:text-gold-strong">Modules</Link></li>
                <li><Link to="/workflow" className="inline-flex min-h-11 items-center text-sm font-semibold text-foreground hover:text-gold-strong">How it works</Link></li>
                <li><Link to="/pricing" className="inline-flex min-h-11 items-center text-sm font-semibold text-foreground hover:text-gold-strong">Pricing</Link></li>
              </ul>
            </nav>

            <nav aria-label="Company">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-muted-foreground">
                Company
              </p>
              <ul className="mt-3 space-y-1">
                <li><Link to="/contact" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-foreground hover:text-gold-strong">Book a Live Demo <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" /></Link></li>
                <li><SignInLink className="inline-flex min-h-11 items-center text-sm font-semibold text-foreground hover:text-gold-strong">Sign In</SignInLink></li>
              </ul>
            </nav>

            <nav aria-label="Legal and support">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-muted-foreground">
                Support
              </p>
              <ul className="mt-3 space-y-1">
                <li><Link to="/privacy" className="inline-flex min-h-11 items-center text-sm font-semibold text-foreground hover:text-gold-strong">Privacy</Link></li>
                <li><Link to="/terms" className="inline-flex min-h-11 items-center text-sm font-semibold text-foreground hover:text-gold-strong">Terms</Link></li>
                <li><Link to="/contact" className="inline-flex min-h-11 items-center text-sm font-semibold text-foreground hover:text-gold-strong">Contact</Link></li>
              </ul>
            </nav>
          </div>

          <div className="mt-8 flex flex-col gap-2 border-t border-border/80 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Nilachal Tech Solutions, Guwahati, Assam. All rights reserved.</p>
            <p>Aagomon — Agent-as-a-Service (AaaS) for Hospitality</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
