import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Building2, CheckCircle2, Clock, KeyRound, MessageSquare, Sparkles } from 'lucide-react';
import { BorderBeam } from '@/components/magicui/BorderBeam';
import { AUTOPILOT_CHAPTERS } from '@/data/marketingContent';

let scrollRegistered = false;
function ensurePlugin() {
  if (scrollRegistered || typeof window === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);
  scrollRegistered = true;
}

const CHAPTER_ICONS = {
  night: MessageSquare,
  morning: KeyRound,
  afternoon: Sparkles,
  evening: Building2,
};

/**
 * ACT II — "24 Hours on Autopilot"
 * Uses Context7-verified GSAP useGSAP() + ScrollTrigger lifecycle with sticky visual pane
 * on desktop (>=1024px) and clean stacked chapters with direct interactive selection on all screens.
 */
export function AutopilotStorySection() {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      if (typeof window === 'undefined' || !containerRef.current) return;
      if (typeof navigator !== 'undefined' && /jsdom/i.test(navigator.userAgent)) return;
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

      ensurePlugin();

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const steps = gsap.utils.toArray('.autopilot-chapter', containerRef.current);
        steps.forEach((stepEl, idx) => {
          ScrollTrigger.create({
            trigger: stepEl,
            start: 'top 52%',
            end: 'bottom 48%',
            onEnter: () => setActiveIndex(idx),
            onEnterBack: () => setActiveIndex(idx),
          });
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef },
  );

  const active = AUTOPILOT_CHAPTERS[activeIndex] || AUTOPILOT_CHAPTERS[0];
  const ActiveIcon = CHAPTER_ICONS[active.id] || Clock;

  return (
    <section
      id="autopilot-story"
      ref={containerRef}
      aria-labelledby="autopilot-story-title"
      className="border-t border-border bg-[var(--surface-background,#3D332B)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-gold-strong">
            Act II · 24 Hours on Autopilot
          </p>
          <h2
            id="autopilot-story-title"
            className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.025em] text-foreground sm:text-5xl"
          >
            From midnight WhatsApp to closing ledger — verified workflows around the clock.
          </h2>
          <p className="mt-4 max-w-[60ch] text-base leading-7 text-muted-foreground sm:text-lg">
            Select or scroll through each shift milestone to see how shipped Aagomon
            modules coordinate guests, front desk, housekeeping, and multi-property switching.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left scrolling story chapters */}
          <div className="space-y-4 lg:col-span-6">
            {AUTOPILOT_CHAPTERS.map((chapter, idx) => {
              const activeState = idx === activeIndex;
              const Icon = CHAPTER_ICONS[chapter.id] || Clock;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={activeState}
                  className={`autopilot-chapter group block w-full rounded-2xl border p-6 text-left transition-colors ${
                    activeState
                      ? 'border-gold/45 bg-[var(--surface-card,#493C33)] shadow-card'
                      : 'border-border bg-card/70 hover:border-gold/25 hover:bg-card'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-bold text-gold-strong">
                      <Clock aria-hidden="true" className="h-3.5 w-3.5" />
                      {chapter.time}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                      {chapter.tag}
                    </span>
                  </div>

                  <div className="mt-3 flex items-start gap-3">
                    <span
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                        activeState
                          ? 'border-gold/40 bg-gold text-gold-foreground'
                          : 'border-border bg-secondary text-gold-strong'
                      }`}
                      aria-hidden="true"
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-foreground">
                        {chapter.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">
                        {chapter.summary}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right sticky Obsidian visual monitor */}
          <div className="lg:sticky lg:top-24 lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-gold/30 bg-[var(--surface-card,#463A30)] p-6 shadow-raised sm:p-8">
              <BorderBeam size={210} duration={11} colorFrom="#F2C97D" colorTo="#8F2418" />

              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold text-gold-foreground" aria-hidden="true">
                    <ActiveIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-xs font-bold text-gold-strong">{active.time}</p>
                    <p className="text-xs text-muted-foreground">{active.tag}</p>
                  </div>
                </div>
                <span className="rounded border border-success/35 bg-success-soft px-2.5 py-1 text-[11px] font-bold text-success">
                  {active.roomHighlight}
                </span>
              </div>

              <div className="mt-5 rounded-xl border border-border bg-secondary/80 p-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-strong">
                  Verified Capability State
                </p>
                <p className="mt-1.5 text-sm font-semibold text-foreground">{active.proofBadge}</p>
                <p className="mt-2 font-mono text-xs leading-5 text-muted-foreground">
                  {active.telemetryLine}
                </p>
              </div>

              <ul className="mt-6 space-y-3">
                {active.outcomes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-foreground/95">
                    <CheckCircle2 aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-gold-strong" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 border-t border-border/80 pt-4 text-xs text-muted-foreground">
                Representative shift scenario anchored strictly to production Aagomon modules.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
