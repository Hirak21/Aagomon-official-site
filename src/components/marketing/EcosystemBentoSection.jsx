import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BedDouble,
  Bot,
  Building2,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  ReceiptIndianRupee,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp,
  Users,
  UtensilsCrossed,
} from 'lucide-react';
import { SpotlightCard } from '@/components/reactbits/SpotlightCard';
import {
  ECOSYSTEM_COMING_SOON_MODULES,
  ECOSYSTEM_LIVE_MODULES,
} from '@/data/marketingContent';
import { useGsapReveal } from '@/lib/useGsapReveal';

const LIVE_ICONS = {
  'whatsapp-concierge': Bot,
  'room-board-pins': BedDouble,
  'split-billing-gst': ReceiptIndianRupee,
  'housekeeping-sla': ClipboardCheck,
  'channels-cli-switching': RefreshCw,
};

const ROADMAP_ICONS = {
  'portfolio-analytics': Building2,
  'staff-attendance': Clock,
  'shift-scheduling': CalendarClock,
  payroll: Users,
  'inventory-linen': Sparkles,
  'restaurant-pos': UtensilsCrossed,
  'guest-portal': Smartphone,
  'dynamic-pricing': TrendingUp,
  'loyalty-program': ShieldCheck,
  'full-accounting': ReceiptIndianRupee,
  'native-mobile-app': Smartphone,
};

/**
 * ACT IV — Asymmetric Bento Ecosystem showcasing EVERY verified LIVE capability
 * alongside EVERY explicitly badged COMING SOON module (Staff Attendance, Shift Scheduling,
 * Payroll, Cross-Property Portfolio Analytics, Inventory/Linen, Standalone POS, etc.).
 */
export function EcosystemBentoSection() {
  const sectionRef = useRef(null);
  useGsapReveal(sectionRef);

  return (
    <section
      id="ecosystem"
      ref={sectionRef}
      aria-labelledby="ecosystem-title"
      className="border-t border-border bg-background py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div data-reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-gold-strong">
              Act IV · Complete Aagomon OS Ecosystem
            </p>
            <h2
              id="ecosystem-title"
              className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.025em] text-foreground sm:text-5xl"
            >
              Operational modules running today — plus what ships next on the roadmap.
            </h2>
            <p className="mt-4 max-w-[62ch] text-base leading-7 text-muted-foreground sm:text-lg">
              Every capability is labeled honestly. Production modules run verified room,
              billing, housekeeping, and channel logic today; upcoming workforce and
              portfolio suites carry an explicit{' '}
              <span data-roadmap-status="coming-soon" className="font-mono text-xs font-bold uppercase tracking-[0.08em] text-gold-strong">
                Coming Soon
              </span>{' '}
              status badge.
            </p>
          </div>
          <Link
            to="/product"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-gold-strong hover:text-gold"
          >
            Inspect Full Module Directory
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        {/* LIVE Asymmetric Bento Grid */}
        <div data-reveal className="mt-12 grid gap-4 lg:grid-cols-12">
          {ECOSYSTEM_LIVE_MODULES.map((mod) => {
            const Icon = LIVE_ICONS[mod.id] || ShieldCheck;
            return (
              <SpotlightCard
                key={mod.id}
                theme="dark"
                spotlightColor="#DBA84B"
                intensity={0.14}
                className={`flex flex-col justify-between p-6 sm:p-7 ${mod.span}`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-gold/25 bg-gold-soft text-gold-strong" aria-hidden="true">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span
                      data-roadmap-status="live"
                      className="rounded border border-success/40 bg-success-soft px-2.5 py-1 font-mono text-[11px] font-bold tracking-[0.06em] text-success"
                    >
                      {mod.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold text-foreground sm:text-2xl">
                    {mod.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs font-semibold text-gold-strong">
                    {mod.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {mod.description}
                  </p>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2 border-t border-border/80 pt-4">
                  {mod.highlights.map((item) => (
                    <li
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary/80 px-2.5 py-1 text-xs font-medium text-foreground/90"
                    >
                      <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5 text-gold-strong" />
                      {item}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Honest Roadmap Sub-band: ALL 11 COMING SOON Modules */}
        <div
          data-reveal
          className="mt-10 overflow-hidden rounded-2xl border border-gold/25 bg-[var(--surface-background,#12100E)] p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-gold-strong">
                Transparent Platform Roadmap · Not Claimed as Shipping Today
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-foreground">
                Planned Workforce, Inventory, POS &amp; Portfolio Modules
              </h3>
            </div>
            <span
              data-roadmap-status="coming-soon"
              className="rounded border border-gold/40 bg-gold-soft px-3 py-1 font-mono text-xs font-bold uppercase tracking-[0.1em] text-gold-strong"
            >
              COMING SOON ROADMAP ({ECOSYSTEM_COMING_SOON_MODULES.length})
            </span>
          </div>

          <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {ECOSYSTEM_COMING_SOON_MODULES.map((item) => {
              const Icon = ROADMAP_ICONS[item.id] || Sparkles;
              return (
                <div
                  key={item.id}
                  data-roadmap-status="coming-soon"
                  className="flex flex-col justify-between rounded-xl border border-border bg-secondary/55 p-4"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                        <Icon aria-hidden="true" className="h-4 w-4 text-gold-strong" />
                        {item.category}
                      </span>
                      <span className="shrink-0 rounded border border-gold/30 bg-card px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-gold-strong">
                        COMING SOON
                      </span>
                    </div>
                    <h4 className="mt-2.5 text-base font-semibold text-foreground">{item.title}</h4>
                    <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
