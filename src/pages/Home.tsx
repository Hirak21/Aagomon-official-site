import { Seo } from '../components/seo/Seo'
import { AnnouncementBar } from '../components/layout/AnnouncementBar'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { Hero } from '../components/sections/Hero'
import { TrustedFor } from '../components/sections/TrustedFor'
import { WhyExists } from '../components/sections/WhyExists'
import { Problem } from '../components/sections/Problem'
import { Solution } from '../components/sections/Solution'
import { Transformation } from '../components/sections/Transformation'
import { Features } from '../components/sections/Features'
import { Showcase } from '../components/sections/Showcase'
import { WhyChoose } from '../components/sections/WhyChoose'
import { Trust } from '../components/sections/Trust'
import { Faq } from '../components/sections/Faq'
import { Pilot } from '../components/sections/Pilot'
import {
  organizationJsonLd,
  webSiteJsonLd,
  softwareApplicationJsonLd,
  faqPageJsonLd,
} from '../lib/seo'
import { faqs } from '../data/faq'
import { siteConfig } from '../lib/site'

export function Home() {
  return (
    <>
      <Seo
        title={`${siteConfig.name} — ${siteConfig.tagline}`}
        description={siteConfig.description}
        path="/"
        jsonLd={[
          organizationJsonLd(),
          webSiteJsonLd(),
          softwareApplicationJsonLd(),
          faqPageJsonLd(faqs.map((f) => ({ question: f.question, answer: f.answer }))),
        ]}
      />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <AnnouncementBar />
      <Navbar />
      <main id="main">
        <Hero />
        <TrustedFor />
        <WhyExists />
        <Problem />
        <Solution />
        <Transformation />
        <Features />
        <Showcase />
        <WhyChoose />
        <Trust />
        <Faq />
        <Pilot />
      </main>
      <Footer />
    </>
  )
}
