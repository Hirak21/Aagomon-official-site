import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Play, RotateCcw, Terminal } from 'lucide-react';
import { BorderBeam } from '@/components/magicui/BorderBeam';
import { AUTONOMOUS_CHAIN_STEPS } from '@/data/marketingContent';
import { useGsapReveal } from '@/lib/useGsapReveal';

const LANGUAGES = [
  { id: 'as', label: 'Assamese (অসমীয়া)' },
  { id: 'hi', label: 'Hindi / Hinglish' },
  { id: 'en', label: 'English' },
];

/**
 * ACT IIIa — Dark Hardware Chassis Replay
 * Steps interactively or automatically across guest WhatsApp enquiry, Bridge/OTA lock,
 * UPI Webhook + Arrival PIN, Housekeeping SLA dispatch, and integer-paise settlement.
 */
export function AutonomousChainSection() {
  const sectionRef = useRef(null);
  useGsapReveal(sectionRef);

  const [activeIndex, setActiveIndex] = useState(0);
  const [lang, setLang] = useState('as');
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        if (prev >= AUTONOMOUS_CHAIN_STEPS.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1700);
    return () => window.clearInterval(timer);
  }, [playing]);

  const activeStep = AUTONOMOUS_CHAIN_STEPS[activeIndex];

  const startAutoPlay = () => {
    setActiveIndex(0);
    setPlaying(true);
  };

  return (
    <section
      id="autonomous-flow"
      ref={sectionRef}
      aria-labelledby="autonomous-flow-title"
      className="border-t border-border bg-background py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div data-reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-gold-strong">
              Act III · Dark Hardware Proof Chassis
            </p>
            <h2
              id="autonomous-flow-title"
              className="mt-3 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.025em] text-foreground sm:text-5xl"
            >
              Watch one WhatsApp message execute check, hold, PIN, SLA ticket, and split settlement.
            </h2>
            <p className="mt-4 max-w-[60ch] text-base leading-7 text-muted-foreground">
              Switch between Assamese, Hindi, and English and step through the verified
              operational trace from enquiry to zero-balance checkout.
            </p>
          </div>

          <div>
            <button
              type="button"
              onClick={startAutoPlay}
              className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-gold px-6 text-xs font-bold text-gold-foreground shadow-raised hover:bg-gold-strong sm:text-sm"
            >
              {playing ? (
                <>
                  <RotateCcw aria-hidden="true" className="h-4 w-4" />
                  Restart Autonomous Run
                </>
              ) : (
                <>
                  <Play aria-hidden="true" className="h-4 w-4" />
                  Run Autonomous Flow
                </>
              )}
            </button>
          </div>
        </div>

        {/* Flagship Dark Chassis Frame */}
        <div
          data-reveal
          className="relative mt-10 overflow-hidden rounded-2xl border border-gold/25 bg-[var(--surface-card,#463A30)] shadow-raised"
        >
          <BorderBeam size={240} duration={12} colorFrom="#F2C97D" colorTo="#8F2418" />

          <div className="relative z-10 grid divide-y divide-border lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Left step selector rail */}
            <ol className="divide-y divide-border/80 bg-[var(--surface-background,#40352D)] lg:col-span-5" aria-label="Autonomous execution stages">
              {AUTONOMOUS_CHAIN_STEPS.map((step, index) => {
                const selected = index === activeIndex;
                const completed = index < activeIndex;
                return (
                  <li key={step.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setPlaying(false);
                        setActiveIndex(index);
                      }}
                      aria-current={selected ? 'step' : undefined}
                      className={`flex min-h-12 w-full items-start gap-3.5 px-5 py-4 text-left transition-colors ${
                        selected ? 'bg-[var(--surface-secondary,#4B3E34)]' : 'hover:bg-[var(--surface-secondary,#483B32)]'
                      }`}
                    >
                      <span
                        className={`tabular mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                          selected
                            ? 'bg-gold text-gold-foreground'
                            : completed
                              ? 'bg-success-soft text-success'
                              : 'border border-border bg-secondary text-foreground'
                        }`}
                      >
                        {completed ? <CheckCircle2 aria-hidden="true" className="h-4 w-4" /> : step.code}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className={`text-sm font-bold ${selected ? 'text-gold-strong' : 'text-foreground'}`}>
                            {step.title}
                          </span>
                          <span className="font-mono text-[11px] font-semibold text-gold-strong">
                            {step.aaasClicks}
                          </span>
                        </div>
                        <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                          {step.agent} · vs {step.legacyClicks}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>

            {/* Right telemetry inspection surface */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-[var(--surface-secondary,#493D33)] px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <Terminal aria-hidden="true" className="h-4 w-4 text-gold-strong" />
                    <span className="font-mono text-xs font-bold text-foreground">
                      {activeStep.event}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1" role="group" aria-label="Guest language">
                    {LANGUAGES.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={lang === item.id}
                        onClick={() => setLang(item.id)}
                        className={`min-h-11 rounded-md px-3 text-[11px] font-bold ${
                          lang === item.id
                            ? 'bg-gold text-gold-foreground'
                            : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-5 p-5 sm:p-6">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-border bg-secondary/80 p-4">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                        Trigger Input
                      </p>
                      <p className="mt-2 font-assamese text-sm font-semibold leading-6 text-foreground">
                        {activeStep.messages[lang]}
                      </p>
                    </div>
                    <div className="rounded-xl border border-gold/35 bg-gold-soft/65 p-4">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-strong">
                        Autonomous Execution Result
                      </p>
                      <p className="mt-2 font-assamese text-sm font-semibold leading-6 text-foreground">
                        {activeStep.replies[lang]}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-border bg-[var(--surface-background,#3D332B)] p-4">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      Verified Bridge &amp; Ledger Calls (Representative Demo Trace)
                    </p>
                    <ul className="mt-2.5 space-y-1.5 font-mono text-xs text-foreground">
                      {activeStep.trace.map((line) => (
                        <li key={line} className="break-all">
                          <span className="mr-2 text-gold-strong">$</span>
                          {line}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="grid divide-y divide-border border-t border-border bg-[var(--surface-background,#40352D)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                <div className="px-5 py-3.5">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                    Room Allocation
                  </p>
                  <p className="mt-1 text-xs font-bold text-foreground">
                    {activeStep.roomState}
                  </p>
                </div>
                <div className="px-5 py-3.5">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                    Folio Ledger
                  </p>
                  <p className="tabular mt-1 text-xs font-bold text-gold-strong">
                    {activeStep.folioState}
                  </p>
                </div>
                <div className="px-5 py-3.5">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                    Agent Ticket
                  </p>
                  <p className="mt-1 text-xs font-bold text-success">
                    {activeStep.ticketState}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
