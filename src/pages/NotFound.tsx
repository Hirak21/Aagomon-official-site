import { Seo } from '../components/seo/Seo'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { Button } from '../components/ui/Button'
import { Icon } from '../components/ui/Icon'
import { siteConfig } from '../lib/site'

export function NotFound() {
  return (
    <>
      <Seo title={`Page not found — ${siteConfig.name}`} noindex />
      <Navbar />
      <main
        id="main"
        className="container-page flex min-h-[70vh] max-w-2xl flex-col items-center justify-center py-20 text-center"
      >
        <span className="grid h-16 w-16 place-items-center rounded-2xl bg-canvas-subtle text-muted">
          <Icon name="globe" size={30} />
        </span>
        <p className="mt-6 text-sm font-semibold uppercase tracking-wide text-brand-500">
          404
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          We could not find that page
        </h1>
        <p className="mt-3 max-w-md text-base leading-relaxed text-muted">
          The link may be broken or the page may have moved. Let’s get you back
          to something useful.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button to="/" size="lg" iconRight="arrow-right">
            Back to home
          </Button>
          <Button to="/#pilot" variant="outline" size="lg">
            Request access
          </Button>
        </div>
      </main>
      <Footer />
    </>
  )
}
