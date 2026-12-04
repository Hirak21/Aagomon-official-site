import { useEffect, useRef, useState } from 'react';
import {
  BedDouble,
  CheckCircle2,
  ClipboardCheck,
  KeyRound,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';
import { AnimatedBeam } from '@/components/magicui/AnimatedBeam';
import { BorderBeam } from '@/components/magicui/BorderBeam';
import { HERO_LANGUAGES } from '@/data/marketingContent';
import markTileLight from '@/assets/brand/aagomon-mark-light.png';

/**
 * ACT I — 3D Interactive Hardware Stage
 * Connects Guest Smartphone (AS/HI/EN WhatsApp) -> Reception Laptop (Room & Revenue Board)
 * -> Staff Smartphone (Live Housekeeping SLA Ticket) via AnimatedBeams.
 * Uses CSS perspective mouse tilt on desktop (>=768px) and flat responsive stacking on mobile.
 */
export function Hero3DStage() {
  const stageRef = useRef(null);
  const guestRef = useRef(null);
  const laptopRef = useRef(null);
  const staffRef = useRef(null);

  const [lang, setLang] = useState('as');
  const [ticketDone, setTicketDone] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [canTilt, setCanTilt] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const checkTilt = () => {
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const hover = window.matchMedia?.('(hover: hover)').matches;
      const desktop = window.innerWidth >= 768;
      setCanTilt(Boolean(!reduced && hover && desktop));
    };
    checkTilt();
    window.addEventListener('resize', checkTilt, { passive: true });
    return () => window.removeEventListener('resize', checkTilt);
  }, []);

  const handleMouseMove = (event) => {
    if (!canTilt || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const xRatio = (event.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const yRatio = (event.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    setTilt({
      rx: Number((-yRatio * 5).toFixed(2)),
      ry: Number((xRatio * 7).toFixed(2)),
    });
  };

  const resetTilt = () => {
    if (tilt.rx !== 0 || tilt.ry !== 0) setTilt({ rx: 0, ry: 0 });
  };

  const activeCopy = HERO_LANGUAGES.find((item) => item.id === lang) || HERO_LANGUAGES[0];

  return (
    <div
      data-testid="hero-3d-stage"
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      className="relative mx-auto mt-12 max-w-6xl text-left sm:mt-16"
      style={{ perspective: '1600px' }}
    >
      {/* Top Stage Control Ribbon */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card/85 px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <img
            src={markTileLight}
            alt="Aagomon mark"
            width="22"
            height="22"
            className="h-[22px] w-[22px] rounded-md border border-gold/30 object-cover"
            draggable="false"
          />
          <span className="whitespace-nowrap font-mono text-xs font-semibold text-gold-strong">
            aagomon-os · live sync
          </span>
          <span className="hidden h-3 w-px bg-border sm:inline-block" aria-hidden="true" />
          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-success" aria-hidden="true" />
            Representative demo data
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
                    ? 'bg-gold text-gold-foreground'
                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-Device Connected Canvas */}
      <div
        className="relative grid items-center gap-6 transition-transform duration-300 ease-out md:grid-cols-12 md:gap-5"
        style={
          canTilt
            ? {
                transformStyle: 'preserve-3d',
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }
            : undefined
        }
      >
        {/* Dynamic Animated Beams connecting Guest Phone -> Reception Laptop -> Staff Phone (Desktop+) */}
        <AnimatedBeam
          containerRef={stageRef}
          fromRef={guestRef}
          toRef={laptopRef}
          curvature={28}
          duration={4.2}
          className="hidden md:block"
          pathColor="rgba(219, 168, 75, 0.16)"
          gradientStartColor="#F2C97D"
          gradientStopColor="#DBA84B"
        />
        <AnimatedBeam
          containerRef={stageRef}
          fromRef={laptopRef}
          toRef={staffRef}
          curvature={-28}
          duration={4.2}
          delay={1.1}
          className="hidden md:block"
          pathColor="rgba(219, 168, 75, 0.16)"
          gradientStartColor="#DBA84B"
          gradientStopColor="#B33224"
        />

        {/* LEFT DEVICE: Guest Smartphone (Trilingual WhatsApp Booking) */}
        <div
          ref={guestRef}
          className="relative z-10 mx-auto w-full max-w-[300px] md:col-span-3 md:max-w-none"
        >
          <div className="relative overflow-hidden rounded-[1.75rem] border border-gold/25 bg-[var(--surface-background,#12100E)] p-3.5 shadow-raised">
            <div className="mx-auto mb-3 h-1 w-12 rounded-full bg-border" aria-hidden="true" />
            <div className="flex items-center justify-between border-b border-border/80 pb-2.5">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand text-white" aria-hidden="true">
                  <MessageSquare className="h-3.5 w-3.5" />
                </span>
                <div>
                  <p className="text-xs font-bold text-foreground">Guest WhatsApp</p>
                  <p className="text-[11px] text-gold-strong">{activeCopy.fullName} · Active</p>
                </div>
              </div>
              <span className="rounded border border-gold/30 bg-gold-soft px-1.5 py-0.5 font-mono text-[10px] font-bold text-gold-strong">
                LIVE
              </span>
            </div>

            <div className="mt-3 space-y-2.5">
              <div className="rounded-xl border border-border bg-secondary/90 p-2.5">
                <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-muted-foreground">
                  Inbound Guest
                </p>
                <p className="mt-1 font-assamese text-xs font-semibold leading-5 text-foreground">
                  {activeCopy.guestMessage}
                </p>
              </div>
              <div className="rounded-xl border border-gold/30 bg-gold-soft/80 p-2.5">
                <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-gold-strong">
                  Aagomon Response
                </p>
                <p className="mt-1 font-assamese text-xs leading-5 text-foreground">
                  {activeCopy.agentReply}
                </p>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-border/80 pt-2.5 text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1 text-gold-strong">
                <KeyRound aria-hidden="true" className="h-3 w-3" />
                PIN 482910
              </span>
              <span className="tabular font-semibold text-foreground">UPI Link Sent</span>
            </div>
          </div>
        </div>

        {/* CENTERPIECE DEVICE: Reception Laptop (Miniature Aagomon Room & Revenue Board) */}
        <div ref={laptopRef} className="relative z-20 md:col-span-6">
          <div className="relative overflow-hidden rounded-2xl border border-gold/35 bg-[var(--surface-card,#463A30)] shadow-raised">
            <BorderBeam size={200} duration={10} colorFrom="#F2C97D" colorTo="#8F2418" />

            {/* Laptop Bezel Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-[var(--surface-secondary,#4B3E34)] px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-brand" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-gold" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-success" aria-hidden="true" />
                <span className="ml-2 text-xs font-bold text-foreground">Reception Command Desk</span>
              </div>
              <span className="rounded border border-border bg-secondary px-2 py-0.5 text-[11px] font-semibold text-muted-foreground">
                Active Property: Hillview Wing
              </span>
            </div>

            {/* Laptop Screen Content */}
            <div className="p-4 sm:p-5">
              {/* Top Metric Strip */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="rounded-xl border border-border bg-secondary/75 p-2.5">
                  <p className="text-[11px] text-muted-foreground">15m Holds &amp; Pins</p>
                  <p className="tabular mt-0.5 text-sm font-bold text-gold-strong sm:text-base">PIN 482910</p>
                </div>
                <div className="rounded-xl border border-border bg-secondary/75 p-2.5">
                  <p className="text-[11px] text-muted-foreground">Rooms Ready</p>
                  <p className="tabular mt-0.5 text-sm font-bold text-foreground sm:text-base">
                    {ticketDone ? '3 / 4 Ready' : '2 / 4 Ready'}
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-secondary/75 p-2.5">
                  <p className="text-[11px] text-muted-foreground">Shift Split Total</p>
                  <p className="tabular mt-0.5 text-sm font-bold text-success sm:text-base">₹6,400</p>
                </div>
              </div>

              {/* Live Miniature Room Board */}
              <div className="mt-3.5 grid gap-2 sm:grid-cols-2">
                <div className="rounded-xl border border-gold/30 bg-gold-soft/45 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-xs font-bold text-foreground">
                      <BedDouble aria-hidden="true" className="h-3.5 w-3.5 text-gold-strong" />
                      Room 101 · Deluxe
                    </span>
                    <span className="rounded bg-gold px-1.5 py-0.5 text-[10px] font-bold text-gold-foreground">
                      15m Hold
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11px] text-muted-foreground">
                    WhatsApp ({activeCopy.fullName}) · UPI advance queued
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-secondary/80 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-xs font-bold text-foreground">
                      <BedDouble aria-hidden="true" className="h-3.5 w-3.5 text-muted-foreground" />
                      Room 102 · Queen
                    </span>
                    <span className="rounded border border-brand/40 bg-brand-soft px-1.5 py-0.5 text-[10px] font-bold text-foreground">
                      Occupied
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11px] text-muted-foreground">
                    Masked KYC Verified · Tea folio +₹420
                  </p>
                </div>

                <div
                  className={`rounded-xl border p-3 ${
                    ticketDone
                      ? 'border-success/35 bg-success-soft/50'
                      : 'border-warning/35 bg-warning-soft/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-foreground">Room 103 · Courtyard</span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.06em] text-gold-strong">
                      {ticketDone ? 'Vacant Ready' : 'SLA Cleaning'}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11px] text-muted-foreground">
                    {ticketDone ? 'TK-103 resolved by housekeeping' : 'Checkout auto-dispatched TK-103'}
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-secondary/80 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-foreground">Room 204 · Family</span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.06em] text-info">
                      OTA iCal Lock
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11px] text-muted-foreground">
                    2-way Booking.com sync · 0 conflicts
                  </p>
                </div>
              </div>

              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-border/80 pt-3 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5 text-foreground">
                  <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5 text-gold-strong" />
                  Cash ₹3,200 + UPI ₹3,200 balanced to 0 paise variance
                </span>
                <span className="font-mono text-[11px] text-gold-strong">Optional GST Off</span>
              </div>
            </div>
          </div>
          {/* Laptop aluminum obsidian base lip */}
          <div
            aria-hidden="true"
            className="mx-auto h-2.5 w-[92%] rounded-b-xl border-x border-b border-gold/25 bg-[var(--surface-secondary,#4C4035)]"
          />
        </div>

        {/* RIGHT DEVICE: Staff Smartphone (Live Housekeeping SLA Workflow — NO fake attendance!) */}
        <div
          ref={staffRef}
          className="relative z-10 mx-auto w-full max-w-[300px] md:col-span-3 md:max-w-none"
        >
          <div className="relative overflow-hidden rounded-[1.75rem] border border-gold/25 bg-[var(--surface-background,#12100E)] p-3.5 shadow-raised">
            <div className="mx-auto mb-3 h-1 w-12 rounded-full bg-border" aria-hidden="true" />
            <div className="flex items-center justify-between border-b border-border/80 pb-2.5">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gold-soft text-gold-strong" aria-hidden="true">
                  <ClipboardCheck className="h-3.5 w-3.5" />
                </span>
                <div>
                  <p className="text-xs font-bold text-foreground">Staff Mobile</p>
                  <p className="text-[11px] text-muted-foreground">Housekeeping SLA</p>
                </div>
              </div>
              <span className="rounded border border-success/35 bg-success-soft px-1.5 py-0.5 font-mono text-[10px] font-bold text-success">
                LIVE
              </span>
            </div>

            <div className="mt-3 rounded-xl border border-border bg-secondary/85 p-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-gold-strong">TK-103</span>
                <span className="text-[11px] font-semibold text-warning">
                  {ticketDone ? 'Completed' : '35 min SLA'}
                </span>
              </div>
              <p className="mt-1.5 text-xs font-semibold text-foreground">
                Room 103 · Turnover Clean
              </p>
              <p className="mt-1 text-[11px] leading-5 text-muted-foreground">
                Auto-created on checkout. Bathroom sanitize, fresh linen, amenity refill.
              </p>

              <button
                type="button"
                onClick={() => setTicketDone((prev) => !prev)}
                className={`mt-3 inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-lg px-3 text-xs font-bold transition-colors ${
                  ticketDone
                    ? 'border border-success/40 bg-success-soft text-success hover:bg-secondary'
                    : 'bg-gold text-gold-foreground hover:bg-gold-strong'
                }`}
              >
                <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5" />
                {ticketDone ? 'Reset Demo Ticket' : 'Mark Room 103 Ready'}
              </button>
            </div>

            <p className="mt-2.5 text-center text-[11px] text-muted-foreground">
              Interactive SLA preview · synced to board
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
