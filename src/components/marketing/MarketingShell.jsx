import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/button';

const APP_URL = (import.meta.env.VITE_APP_URL || '').replace(/\/$/, '');
const SIGN_IN_PATH = APP_URL ? `${APP_URL}/login` : '/login';

function SignInLink({ className, children }) {
  if (APP_URL) {
    return (
      <a href={SIGN_IN_PATH} className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link to="/login" className={className}>
      {children}
    </Link>
  );
}

/**
 * Shared chrome for every public marketing route: skip link, header, main
 * landmark, and footer.
 */
export function MarketingShell({ children }) {
  return (
    <div className="min-h-dvh overflow-x-hidden bg-background text-foreground">
      <a
        href="#main-content"
        className="absolute left-4 top-4 z-50 -translate-y-20 rounded-md bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-transform focus:translate-y-0"
      >
        Skip to main content
      </a>

      <header className="border-b border-border/80 bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link
            to="/"
            aria-label="Aagomon home"
            className="flex min-h-11 items-center rounded-lg py-1"
          >
            <Logo size="md" horizontal />
          </Link>

          <nav className="flex items-center gap-1 sm:gap-2" aria-label="Primary navigation">
            <Link
              to="/product"
              className="hidden min-h-11 items-center rounded-md px-3 text-sm font-semibold text-muted-foreground hover:bg-card hover:text-foreground sm:flex"
            >
              Product
            </Link>
            <Link
              to="/workflow"
              className="hidden min-h-11 items-center rounded-md px-3 text-sm font-semibold text-muted-foreground hover:bg-card hover:text-foreground md:flex"
            >
              Workflow
            </Link>
            <Link
              to="/pricing"
              className="hidden min-h-11 items-center rounded-md px-3 text-sm font-semibold text-muted-foreground hover:bg-card hover:text-foreground md:flex"
            >
              Pricing
            </Link>
            <Button asChild variant="outline" className="min-h-11 border-gold-strong bg-card px-4 font-bold text-primary hover:bg-gold-soft">
              <SignInLink>Sign In</SignInLink>
            </Button>
          </nav>
        </div>
      </header>

      <main id="main-content">{children}</main>

      <footer className="border-t border-border/80 bg-card/60">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="sm:col-span-2 lg:col-span-1">
              <Link to="/" aria-label="Aagomon home" className="inline-flex min-h-11 items-center rounded-lg">
                <Logo size="sm" horizontal />
              </Link>
              <p className="mt-3 max-w-xs text-sm leading-6 text-muted-foreground">
                Hospitality operations system for independent hotels, guest
                houses, lodges and homestays in India.
              </p>
            </div>

            <nav aria-label="Product">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-muted-foreground">
                Product
              </p>
              <ul className="mt-3 space-y-1">
                <li><Link to="/product" className="inline-flex min-h-10 items-center text-sm font-semibold text-foreground hover:text-gold-strong">Modules</Link></li>
                <li><Link to="/workflow" className="inline-flex min-h-10 items-center text-sm font-semibold text-foreground hover:text-gold-strong">How it works</Link></li>
                <li><Link to="/pricing" className="inline-flex min-h-10 items-center text-sm font-semibold text-foreground hover:text-gold-strong">Pricing</Link></li>
              </ul>
            </nav>

            <nav aria-label="Company">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-muted-foreground">
                Company
              </p>
              <ul className="mt-3 space-y-1">
                <li><Link to="/contact" className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-foreground hover:text-gold-strong">Book a Live Demo <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" /></Link></li>
                <li><SignInLink className="inline-flex min-h-10 items-center text-sm font-semibold text-foreground hover:text-gold-strong">Sign In</SignInLink></li>
              </ul>
            </nav>

            <nav aria-label="Legal and support">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-muted-foreground">
                Support
              </p>
              <ul className="mt-3 space-y-1">
                <li><Link to="/privacy" className="inline-flex min-h-10 items-center text-sm font-semibold text-foreground hover:text-gold-strong">Privacy</Link></li>
                <li><Link to="/terms" className="inline-flex min-h-10 items-center text-sm font-semibold text-foreground hover:text-gold-strong">Terms</Link></li>
                <li><Link to="/contact" className="inline-flex min-h-10 items-center text-sm font-semibold text-foreground hover:text-gold-strong">Contact</Link></li>
              </ul>
            </nav>
          </div>

          <div className="mt-8 flex flex-col gap-2 border-t border-border/80 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Nilachal Tech Solutions, Guwahati, Assam. All rights reserved.</p>
            <p>Aagomon — Hospitality Operations System</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
