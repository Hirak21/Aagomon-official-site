import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SeoHead } from '@/components/seo/SeoHead';

export default function NotFoundPage({ isLoginRoute = false }) {
  return (
    <section className="mx-auto max-w-3xl px-5 py-20 sm:px-8 sm:py-28">
      <SeoHead
        title={isLoginRoute ? 'Staff Sign In | Aagomon' : 'Page Not Found | Aagomon'}
        description="Access the Aagomon property operations workspace or return to the official marketing overview."
        noindex
      />
      <div className="rounded-2xl border border-gold/25 bg-[var(--surface-card,#463A30)] p-8 shadow-raised sm:p-10">
        <p className="font-mono text-xs font-extrabold uppercase tracking-[0.16em] text-gold-strong">
          {isLoginRoute ? 'Aagomon PMS Portal' : '404 · Not Found'}
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-foreground sm:text-4xl">
          {isLoginRoute
            ? 'Sign in through your property workspace.'
            : 'We could not find that page.'}
        </h1>
        <p className="mt-4 text-base leading-7 text-muted-foreground">
          {isLoginRoute
            ? 'Active properties access the live operations portal via their configured portal deployment (VITE_APP_URL), or you can explore our Interactive Sandbox right on the homepage.'
            : 'The link may have moved, or the address may be typed slightly differently. Return to the homepage or book a guided property walkthrough.'}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg" className="min-h-12 bg-gold px-6 text-sm font-bold text-gold-foreground shadow-raised hover:bg-gold-strong">
            <a href="/#workbench">
              Launch Interactive Sandbox
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="min-h-12 border-border bg-secondary px-6 text-sm font-bold text-foreground hover:bg-card">
            <Link to="/">
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              Back to Home
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="min-h-12 border-border bg-secondary px-6 text-sm font-bold text-foreground hover:bg-card">
            <Link to="/contact">Book a Live Demo</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
