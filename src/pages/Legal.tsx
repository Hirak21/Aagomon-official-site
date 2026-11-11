import { useParams } from 'react-router-dom'
import { Seo } from '../components/seo/Seo'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { Button } from '../components/ui/Button'
import { Icon } from '../components/ui/Icon'
import { getLegalDoc, legalDocs } from '../data/legal'
import { siteConfig } from '../lib/site'

function formatDate(iso: string) {
  const d = new Date(iso)
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function Legal() {
  const { slug = '' } = useParams()

  if (!slug) {
    return <LegalIndex />
  }

  const doc = getLegalDoc(slug)

  if (!doc) {
    return <LegalNotFound />
  }

  return (
    <>
      <Seo
        title={`${doc.title} — ${siteConfig.name}`}
        description={doc.summary}
        path={`/legal/${doc.slug}`}
        noindex
      />
      <Navbar />
      <main id="main" className="container-page max-w-3xl py-16 lg:py-24">
        <a
          href="/legal"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-ink"
        >
          <Icon name="arrow-right" size={16} className="rotate-180" />
          All legal documents
        </a>
        <header className="mt-6 border-b border-line pb-6">
          <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            {doc.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-muted">
            {doc.summary}
          </p>
          <p className="mt-4 text-xs text-muted">
            Last updated {formatDate(doc.updated)}
          </p>
        </header>

        <div className="mt-8 space-y-8">
          {doc.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-lg font-bold text-ink">{section.heading}</h2>
              <div className="mt-2 space-y-3">
                {section.body.map((p, i) => (
                  <p key={i} className="text-sm leading-relaxed text-ink-soft">
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  )
}

function LegalIndex() {
  return (
    <>
      <Seo
        title={`Legal & Policies — ${siteConfig.name}`}
        description="Policies and legal documents for Aagomon, including privacy, terms, security and pilot terms."
        path="/legal"
        noindex
      />
      <Navbar />
      <main id="main" className="container-page max-w-3xl py-16 lg:py-24">
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Legal & Policies
        </h1>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
          Aagomon is a pilot-stage product. These documents explain how we
          handle your data, the terms of the pilot, and how we keep things
          secure. We aim to be plain and honest.
        </p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {legalDocs.map((d) => (
            <li key={d.slug}>
              <a
                href={`/legal/${d.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-card"
              >
                <span className="flex items-center justify-between">
                  <span className="text-base font-bold text-ink">
                    {d.title}
                  </span>
                  <Icon
                    name="arrow-right"
                    size={18}
                    className="text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-brand-600"
                  />
                </span>
                <span className="mt-2 text-sm leading-relaxed text-muted">
                  {d.summary}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  )
}

function LegalNotFound() {
  return (
    <>
      <Seo title={`Not found — ${siteConfig.name}`} noindex />
      <Navbar />
      <main
        id="main"
        className="container-page flex min-h-[60vh] max-w-2xl flex-col items-center justify-center py-20 text-center"
      >
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-canvas-subtle text-muted">
          <Icon name="file" size={26} />
        </span>
        <h1 className="mt-5 text-2xl font-extrabold text-ink">
          Legal document not found
        </h1>
        <p className="mt-2 text-sm text-muted">
          The document you are looking for does not exist. Here are the ones we
          publish.
        </p>
        <ul className="mt-6 grid w-full gap-2 sm:grid-cols-2">
          {legalDocs.map((d) => (
            <li key={d.slug}>
              <a
                href={`/legal/${d.slug}`}
                className="flex items-center justify-between rounded-xl border border-line bg-surface px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-brand-200 hover:bg-canvas-subtle"
              >
                {d.title}
                <Icon name="arrow-right" size={16} className="text-muted" />
              </a>
            </li>
          ))}
        </ul>
        <Button to="/" variant="outline" className="mt-8" icon="arrow-right">
          Back to home
        </Button>
      </main>
      <Footer />
    </>
  )
}
