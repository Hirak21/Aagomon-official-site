import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { LightRays } from '@/components/reactbits/LightRays';
import { MarketingShell } from '@/components/marketing/MarketingShell';
import { Hero3DStage } from '@/components/marketing/Hero3DStage';
import { AutopilotStorySection } from '@/components/marketing/AutopilotStorySection';
import { AutonomousChainSection } from '@/components/marketing/AutonomousChainSection';
import { InteractiveWorkbench } from '@/components/marketing/InteractiveWorkbench';
import { EcosystemBentoSection } from '@/components/marketing/EcosystemBentoSection';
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

const APP_URL = (import.meta.env.VITE_APP_URL || '').replace(/\/$/, '');

export default function LandingPage() {
  return (
    <MarketingShell>
      <SeoHead
        title="Aagomon | Modern Operating System for Hotels & Guest Houses"
        description="From check-in to checkout, everything in one place. Run trilingual WhatsApp bookings, 6-digit Arrival PINs, housekeeping SLA tickets, 2-way OTA sync, and exact-paise Cash/UPI billing."
        path="/"
        jsonLd={[
          organizationJsonLd(),
          webSiteJsonLd(),
          softwareApplicationJsonLd(),
          faqPageJsonLd(HOME_FAQS),
        ]}
      />

      {/* ACT I — Full-Viewport Cinematic Obsidian Hero + 3D Device Stage */}
      <section
        aria-labelledby="landing-hero-title"
        className="relative flex min-h-dvh flex-col justify-center overflow-hidden bg-background py-16 sm:py-24"
      >
        {/* Warm dusk volumetric rays (adapted @react-bits/LightRays) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          <LightRays
            raysOrigin="top-center"
            raysColor="#DBA84B"
            raysSpeed={0.48}
            lightSpread={1.15}
            rayLength={2.1}
            rayDensity={0.85}
            glow={0.45}
            haze={0.25}
            atmosphere={0.22}
            intensity={0.62}
            opacity={0.55}
            maxDevicePixelRatio={1.5}
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 text-center sm:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-gold-strong">
            Hospitality Operating System · Live Across Assam
          </p>

          <h1
            id="landing-hero-title"
            className="mx-auto mt-5 max-w-4xl font-display text-[clamp(2.45rem,5.2vw,4.45rem)] font-semibold leading-[1.05] tracking-[-0.025em] text-foreground"
          >
            Your front desk can sleep.
            <span className="block text-gold">Your hotel never does.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            Aagomon replaces scattered registers with an autonomous hospitality OS —
            answering WhatsApp bookings in Assamese, Hindi, and English, issuing
            6-digit Arrival PINs, dispatching housekeeping tickets, and balancing Cash + UPI billing.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="min-h-12 w-full bg-gold px-7 text-sm font-bold text-gold-foreground shadow-raised hover:bg-gold-strong sm:w-auto"
            >
              <Link to="/contact">
                Book a Live Demo
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </Button>

            {APP_URL ? (
              <Button
                asChild
                size="lg"
                variant="outline"
                className="min-h-12 w-full border-border bg-card px-7 text-sm font-bold text-foreground hover:border-gold/45 hover:bg-secondary sm:w-auto"
              >
                <a href={`${APP_URL}/login`}>
                  Launch Interactive OS
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </Button>
            ) : (
              <Button
                asChild
                size="lg"
                variant="outline"
                className="min-h-12 w-full border-border bg-card px-7 text-sm font-bold text-foreground hover:border-gold/45 hover:bg-secondary sm:w-auto"
              >
                <a href="#workbench">
                  Launch Interactive OS
                  <ArrowDown aria-hidden="true" className="h-4 w-4" />
                </a>
              </Button>
            )}
          </div>

          <Hero3DStage />
        </div>
      </section>

      {/* ACT II — Scroll-Choreographed "24 Hours on Autopilot" */}
      <AutopilotStorySection />

      {/* ACT III — Interactive Proof Inside Dark Hardware Chassis */}
      <AutonomousChainSection />
      <InteractiveWorkbench />

      {/* ACT IV — Complete Verified Live + Coming Soon Bento Ecosystem */}
      <EcosystemBentoSection />

      {/* ACT V — Intentional Warm Alabaster Daylight Break + Obsidian Closing CTA */}
      <PropertyFitAndLedger />
      <FaqSection />
      <ClosingCtaBand />
    </MarketingShell>
  );
}
