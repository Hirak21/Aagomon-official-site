import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { MarketingShell } from '@/components/marketing/MarketingShell';
import { HeroAgentStage } from '@/components/marketing/HeroAgentStage';
import { TransformationSection } from '@/components/marketing/TransformationSection';
import { AutonomousChainSection } from '@/components/marketing/AutonomousChainSection';
import { InteractiveWorkbench } from '@/components/marketing/InteractiveWorkbench';
import { AgenticPillarsSection } from '@/components/marketing/AgenticPillarsSection';
import { LifecycleComparisonSection } from '@/components/marketing/LifecycleComparisonSection';
import { PropertyFitAndLedger } from '@/components/marketing/PropertyFitAndLedger';
import { FaqSection } from '@/components/marketing/FaqSection';
import { ClosingCtaBand } from '@/components/marketing/ClosingCtaBand';
import { SeoHead } from '@/components/seo/SeoHead';
import { Button } from '@/components/ui/button';
import { HOME_FAQS } from '@/data/marketingContent';
import {
  faqPageJsonLd,
  organizationJsonLd,
  softwareApplicationJsonLd,
  webSiteJsonLd,
} from '@/lib/seo';

export default function LandingPage() {
  return (
    <MarketingShell>
      <SeoHead
        title="Aagomon | Agent-as-a-Service (AaaS) for Hospitality Operations"
        description="Not SaaS. AaaS. Aagomon deploys an autonomous digital workforce running trilingual WhatsApp bookings, live room locks, SLA housekeeping/kitchen dispatch, 2-way OTA sync, and split Cash/UPI billing."
        path="/"
        jsonLd={[
          organizationJsonLd(),
          webSiteJsonLd(),
          softwareApplicationJsonLd(),
          faqPageJsonLd(HOME_FAQS),
        ]}
      />

      <section aria-labelledby="landing-hero-title" className="relative bg-background">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-14 text-center sm:px-8 sm:pb-24 sm:pt-20">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-gold-strong">
            Agent-as-a-Service · Hospitality
          </p>

          <h1
            id="landing-hero-title"
            className="mx-auto mt-5 max-w-4xl font-display text-[clamp(2.35rem,5.2vw,4.35rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-primary"
          >
            Hospitality runs itself.
            <span className="block text-brand">Your desk stays calm.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            Old SaaS gives staff more buttons to click. Aagomon deploys an
            autonomous digital workforce that executes WhatsApp bookings, room
            locks, housekeeping dispatch, OTA sync, and split Cash/UPI billing.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <Button asChild size="lg" className="min-h-12 w-full bg-brand px-7 text-sm font-bold text-white shadow-raised hover:bg-brand-hover sm:w-auto">
              <Link to="/contact">
                Book a Live Demo
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="min-h-12 w-full border-border bg-card px-7 text-sm font-bold text-primary hover:bg-secondary/70 sm:w-auto"
            >
              <a href="#workbench">
                Try Live Sandbox
                <ArrowDown aria-hidden="true" className="h-4 w-4" />
              </a>
            </Button>
          </div>

          <HeroAgentStage />
        </div>
      </section>

      <TransformationSection />
      <AutonomousChainSection />
      <InteractiveWorkbench />
      <AgenticPillarsSection />
      <LifecycleComparisonSection />
      <PropertyFitAndLedger />
      <FaqSection />
      <ClosingCtaBand />
    </MarketingShell>
  );
}
