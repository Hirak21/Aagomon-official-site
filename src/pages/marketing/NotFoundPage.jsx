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
      <div className="aagomon-card p-8 sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-gold-strong">
          {isLoginRoute ? 'Aagomon PMS Portal' : '404 · Not Found'}
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-primary sm:text-4xl">
          {isLoginRoute
            ? 'Sign in through your property workspace.'
            : 'We could not find that page.'}
        </h1>
        <p className="mt-4 text-base leading-7 text-muted-foreground">
          {isLoginRoute
            ? 'Active properties access the live operations portal at app.aagomon.com. Set VITE_APP_URL in your deployment environment to link directly.'
            : 'The link may have moved, or the address may be typed slightly differently. You can return home or request a live property walkthrough.'}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          {isLoginRoute && (
            <Button asChild size="lg" className="min-h-12 px-6 text-sm font-bold shadow-raised">
              <a href="https://app.aagomon.com/login">
                Open app.aagomon.com
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </Button>
          )}
          <Button asChild size="lg" variant={isLoginRoute ? 'outline' : 'default'} className="min-h-12 px-6 text-sm font-bold">
            <Link to="/">
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              Back to Home
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="min-h-12 border-gold-strong bg-card px-6 text-sm font-bold text-primary hover:bg-gold-soft">
            <Link to="/contact">Book a Live Demo</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
