import { useEffect, useState } from 'react';
import brandMarkDark from '@/assets/brand/aagomon-mark-dark.png';

const HERO_LANGUAGES = [
  {
    id: 'as',
    label: 'AS',
    fullName: 'Assamese',
    guestMessage: '“নমস্কাৰ, কাইলৈ ১টা Deluxe কোঠা খালী আছেনে?”',
    agentReply:
      'Room 101 (Deluxe Twin) কাইলৈ ₹2,800-ত খালী আছে। ১৫ মিনিটৰ Hold লক কৰা হৈছে — UPI লিংক আৰু Arrival PIN 482910 পঠিয়াইছো।',
  },
  {
    id: 'hi',
    label: 'HI',
    fullName: 'Hindi',
    guestMessage: '“Namaste, kal ke liye 1 Deluxe room khali hai kya?”',
    agentReply:
      'Room 101 (Deluxe Twin) kal ₹2,800 par khali hai. 15-min hold lock kar ke UPI link aur Arrival PIN 482910 bhej diya hai.',
  },
  {
    id: 'en',
    label: 'EN',
    fullName: 'English',
    guestMessage: '“Hi, is 1 Deluxe room available for tomorrow night?”',
    agentReply:
      'Room 101 (Deluxe Twin) is open tomorrow at ₹2,800. Placed a 15-min ACID hold and issued UPI link + Arrival PIN 482910.',
  },
];

const TRACE_EVENTS = [
  { fn: 'bridge.quote_availability', out: 'Room 101 open · ₹2,800' },
  { fn: 'allocations.hold_15m', out: 'ACID lock · 0 OTA conflicts' },
  { fn: 'arrival_pin.issued', out: 'Salted PIN 482910 · Masked KYC' },
  { fn: 'ticket.HOUSEKEEPING_CLEAN', out: 'TK-101 · 35m SLA dispatched' },
  { fn: 'folio_math.settled', out: '₹1,400 Cash + ₹1,400 UPI' },
];

export function HeroAgentStage() {
  const [lang, setLang] = useState('as');
  const [activeTrace, setActiveTrace] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || paused) return undefined;
    if (typeof navigator !== 'undefined' && /jsdom/i.test(navigator.userAgent)) return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;

    const timer = window.setInterval(() => {
      setActiveTrace((prev) => (prev + 1) % TRACE_EVENTS.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [paused]);

  const activeCopy = HERO_LANGUAGES.find((item) => item.id === lang) || HERO_LANGUAGES[0];

  return (
    <div
      data-testid="hero-agent-stage"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="mx-auto mt-14 max-w-5xl overflow-hidden rounded-2xl border border-border bg-card text-left shadow-raised sm:mt-16"
    >
      {/* Top architectural runtime header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-background/65 px-5 py-3">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <img
            src={brandMarkDark}
            alt="Aagomon mark"
            width="20"
            height="20"
            className="h-5 w-5 object-contain"
            draggable="false"
          />
          <span className="whitespace-nowrap font-mono text-xs font-semibold text-primary">
            aagomon-runtime
          </span>
          <span className="hidden h-3 w-px bg-border sm:inline-block" aria-hidden="true" />
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-medium text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
            Autonomous Engine Active
          </span>
        </div>

        <div className="flex items-center gap-1" role="group" aria-label="Sample WhatsApp guest language">
          {HERO_LANGUAGES.map((item) => {
            const selected = item.id === lang;
            return (
              <button
                key={item.id}
                type="button"
                aria-label={`Preview ${item.fullName} WhatsApp message`}
                aria-pressed={selected}
                onClick={() => setLang(item.id)}
                className={`min-h-11 rounded-md px-3 font-mono text-xs font-bold transition-colors ${
                  selected
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-secondary hover:text-primary'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-Column Calm Architectural Execution Stage */}
      <div className="grid divide-y divide-border md:grid-cols-12 md:divide-x md:divide-y-0">
        {/* Column 1: Trilingual WhatsApp Concierge */}
        <div className="p-5 sm:p-6 md:col-span-4">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            01 · Guest Channel ({activeCopy.fullName})
          </p>
          <div className="mt-4 space-y-3">
            <div className="rounded-xl border border-border bg-background/70 p-3.5">
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                Inbound WhatsApp
              </p>
              <p className="mt-1.5 text-sm font-semibold leading-6 text-primary">
                {activeCopy.guestMessage}
              </p>
            </div>
            <div className="rounded-xl border border-gold/40 bg-gold-soft/40 p-3.5">
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-gold-strong">
                Aagomon Concierge
              </p>
              <p className="mt-1.5 text-xs leading-5 text-foreground sm:text-sm sm:leading-6">
                {activeCopy.agentReply}
              </p>
            </div>
          </div>
        </div>

        {/* Column 2: Real-Time Domain Events Trace */}
        <div className="p-5 sm:p-6 md:col-span-5">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            02 · Autonomous Execution Trace
          </p>
          <ul className="mt-4 space-y-2" aria-label="Autonomous execution events">
            {TRACE_EVENTS.map((ev, index) => {
              const isCurrent = index === activeTrace;
              return (
                <li key={ev.fn}>
                  <button
                    type="button"
                    onClick={() => {
                      setPaused(true);
                      setActiveTrace(index);
                    }}
                    className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-lg border px-3 py-2 text-left transition-colors ${
                      isCurrent
                        ? 'border-brand/35 bg-brand-soft/65'
                        : 'border-transparent hover:border-border hover:bg-background/60'
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2 font-mono text-xs font-semibold text-primary">
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                          isCurrent ? 'bg-brand' : 'bg-success'
                        }`}
                      />
                      <span className="truncate">{ev.fn}</span>
                    </span>
                    <span className="tabular shrink-0 text-[11px] font-medium text-muted-foreground">
                      {ev.out}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Column 3: Synchronized Property State */}
        <div className="flex flex-col justify-between bg-background/35 p-5 sm:p-6 md:col-span-3">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              03 · Property State
            </p>
            <dl className="mt-4 divide-y divide-border/80 text-xs">
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-muted-foreground">Room 101</dt>
                <dd className="font-bold text-primary">15m Hold → Ready</dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-muted-foreground">Arrival PIN</dt>
                <dd className="tabular font-mono font-bold text-primary">482910</dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-muted-foreground">2-Way iCal</dt>
                <dd className="font-bold text-success">0 Overlaps</dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-muted-foreground">Split Folio</dt>
                <dd className="tabular font-bold text-primary">₹2,800 · ₹0 due</dd>
              </div>
            </dl>
          </div>
          <p className="mt-4 border-t border-border/80 pt-3 text-[11px] font-medium leading-5 text-muted-foreground">
            0 desk clicks required — executed by Aagomon AaaS.
          </p>
        </div>
      </div>
    </div>
  );
}
