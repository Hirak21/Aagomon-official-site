import { useMemo, useRef, useState } from 'react';
import {
  Activity,
  BedDouble,
  Bot,
  CheckCircle2,
  ChefHat,
  KeyRound,
  ReceiptIndianRupee,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { BorderBeam } from '@/components/magicui/BorderBeam';
import {
  WHATSAPP_SIM_SCENARIOS,
  WORKBENCH_INITIAL_FOLIO,
  WORKBENCH_INITIAL_ROOMS,
  WORKBENCH_INITIAL_TICKETS,
  WORKBENCH_KITCHEN_ADDONS,
} from '@/data/marketingContent';
import { useGsapReveal } from '@/lib/useGsapReveal';

const STATUS_BADGE = {
  'Vacant Ready': 'bg-success-soft text-success border-success/35',
  Occupied: 'bg-brand-soft text-alert-ink border-[#E05A4A]/40',
  'Vacant Dirty': 'bg-warning-soft text-warning border-warning/35',
  Inspection: 'bg-info-soft text-info border-info/35',
  Reserved: 'bg-gold-soft text-gold-strong border-gold/40',
  '15m Hold': 'bg-gold-soft text-gold-strong border-gold/40',
  'OTA Block': 'bg-info-soft text-info border-info/35',
};

const TABS = [
  { id: 'rooms', label: 'Room Board', Icon: BedDouble },
  { id: 'whatsapp', label: 'WhatsApp Agent', Icon: Bot },
  { id: 'checkin', label: 'Arrival PIN & KYC', Icon: KeyRound },
  { id: 'kitchen', label: 'SLA Tickets & Kitchen', Icon: ChefHat },
  { id: 'billing', label: 'Split Billing & GST', Icon: ReceiptIndianRupee },
];

const formatInr = (amount) =>
  `₹${Number(amount).toLocaleString('en-IN')}`;

export function InteractiveWorkbench() {
  const sectionRef = useRef(null);
  useGsapReveal(sectionRef);

  const [activeTab, setActiveTab] = useState('rooms');
  const [rooms, setRooms] = useState(WORKBENCH_INITIAL_ROOMS);
  const [roomFilter, setRoomFilter] = useState('All');
  const [scenarioId, setScenarioId] = useState(WHATSAPP_SIM_SCENARIOS[0].id);
  const [agentNotice, setAgentNotice] = useState('');
  const [pinVerified, setPinVerified] = useState(false);
  const [kycVerified, setKycVerified] = useState(true);
  const [checkedIn201, setCheckedIn201] = useState(false);
  const [tickets, setTickets] = useState(WORKBENCH_INITIAL_TICKETS);
  const [folioItems, setFolioItems] = useState(WORKBENCH_INITIAL_FOLIO);
  const [includeGst, setIncludeGst] = useState(false);
  const [cashPaid, setCashPaid] = useState(2500);
  const [upiPaid, setUpiPaid] = useState(2000);
  const [lastEvent, setLastEvent] = useState('ical_sync.tick -> 0 overlap conflicts detected');

  const activeScenario =
    WHATSAPP_SIM_SCENARIOS.find((s) => s.id === scenarioId) || WHATSAPP_SIM_SCENARIOS[0];

  const counts = useMemo(
    () => ({
      ready: rooms.filter((r) => r.status === 'Vacant Ready').length,
      occupied: rooms.filter((r) => r.status === 'Occupied').length,
      dirty: rooms.filter((r) => r.status === 'Vacant Dirty').length,
      holds: rooms.filter((r) => r.status === '15m Hold' || r.status === 'Reserved').length,
    }),
    [rooms],
  );

  const filteredRooms = useMemo(
    () => (roomFilter === 'All' ? rooms : rooms.filter((r) => r.status === roomFilter)),
    [rooms, roomFilter],
  );

  const subtotal = useMemo(
    () => folioItems.reduce((sum, item) => sum + item.amount, 0),
    [folioItems],
  );
  const gstAmount = includeGst ? Math.round(subtotal * 0.05) : 0;
  const grandTotal = subtotal + gstAmount;
  const totalPaid = cashPaid + upiPaid;
  const balanceDue = Math.max(0, grandTotal - totalPaid);

  const updateRoom = (roomNumber, nextStatus, guestLabel, eventTag) => {
    setRooms((prev) =>
      prev.map((room) =>
        room.number === roomNumber
          ? { ...room, status: nextStatus, guest: guestLabel ?? room.guest }
          : room,
      ),
    );
    if (eventTag) setLastEvent(eventTag);
  };

  const runAgentAction = () => {
    if (activeScenario.effectType === 'hold-101') {
      updateRoom(
        '101',
        '15m Hold',
        'WhatsApp Hold · 15m TTL · UPI pending',
        'whatsapp_agent.hold_placed(room=101, ttl=900s)',
      );
      setAgentNotice('Placed 15-minute provisional hold on Room 101. Switch to Room Board to see the lock.');
    } else if (activeScenario.effectType === 'ticket-102') {
      setTickets((prev) => {
        if (prev.some((t) => t.id === 'TK-102')) return prev;
        return [
          {
            id: 'TK-102',
            room: '102',
            category: 'MAINTENANCE_FIX',
            sla: '20 min SLA',
            stage: 'Dirty',
            assignee: 'Auto-dispatched from WhatsApp',
          },
          ...prev,
        ];
      });
      setLastEvent('whatsapp_agent.ticket_dispatched(id=TK-102, type=MAINTENANCE_FIX)');
      setAgentNotice('Created SLA ticket TK-102 (MAINTENANCE_FIX) from WhatsApp. View it in SLA Tickets & Kitchen.');
    } else if (activeScenario.effectType === 'goto-checkin') {
      setLastEvent('arrival_pin.ready(room=201, pin_verified=pending)');
      setActiveTab('checkin');
    }
  };

  const advanceTicket = (ticketId) => {
    setTickets((prev) =>
      prev.map((ticket) => {
        if (ticket.id !== ticketId) return ticket;
        if (ticket.stage === 'Dirty') {
          if (ticket.category.startsWith('HOUSEKEEPING')) {
            updateRoom(
              ticket.room,
              'Inspection',
              'Checklist complete · Inspect',
              `ticket.inspection_pending(${ticket.id}, room=${ticket.room})`,
            );
          } else {
            setLastEvent(`ticket.in_review(${ticket.id})`);
          }
          return { ...ticket, stage: 'Inspection', assignee: 'Duty Manager' };
        }
        if (ticket.category.startsWith('HOUSEKEEPING')) {
          updateRoom(
            ticket.room,
            'Vacant Ready',
            null,
            `ticket.resolved(${ticket.id}) -> room_${ticket.room}=vacant_ready`,
          );
        } else {
          setLastEvent(`ticket.resolved(${ticket.id})`);
        }
        return { ...ticket, stage: 'Resolved', assignee: 'Resolved cleanly' };
      }),
    );
  };

  const completeCheckIn201 = () => {
    setPinVerified(true);
    setCheckedIn201(true);
    updateRoom(
      '201',
      'Occupied',
      'M. Kalita · 2 Adults (KYC Verified)',
      'arrival_pin.verified(482910) + kyc.masked_aadhaar -> stay.active(room=201)',
    );
  };

  const addServiceToFolio = (addon) => {
    setFolioItems((prev) => [
      ...prev,
      {
        id: `${addon.id}-${Date.now()}`,
        label: addon.label,
        source: addon.source,
        amount: addon.amount,
      },
    ]);
    setLastEvent(`folio.charge_posted(room=102, item=${addon.id}, amount_paise=${addon.amount * 100})`);
  };

  const settleEqualSplit = () => {
    if (balanceDue <= 0) return;
    const half = Math.floor(balanceDue / 2);
    setCashPaid((c) => c + half);
    setUpiPaid((u) => u + (balanceDue - half));
    setLastEvent(`folio_math.split_settled(mode=EQUAL, cash=${half}, upi=${balanceDue - half})`);
  };

  const resetWorkbench = () => {
    setRooms(WORKBENCH_INITIAL_ROOMS);
    setRoomFilter('All');
    setScenarioId(WHATSAPP_SIM_SCENARIOS[0].id);
    setAgentNotice('');
    setPinVerified(false);
    setKycVerified(true);
    setCheckedIn201(false);
    setTickets(WORKBENCH_INITIAL_TICKETS);
    setFolioItems(WORKBENCH_INITIAL_FOLIO);
    setIncludeGst(false);
    setCashPaid(2500);
    setUpiPaid(2000);
    setLastEvent('ical_sync.tick -> 0 overlap conflicts detected');
  };

  return (
    <section
      id="workbench"
      ref={sectionRef}
      aria-labelledby="workbench-title"
      className="border-t border-border bg-[var(--surface-background,#3D332B)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div data-reveal className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-gold-strong">
            Act III · Interactive Operating System Sandbox
          </p>
          <h2
            id="workbench-title"
            className="mt-3 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.025em] text-foreground sm:text-5xl"
          >
            Test rooms, WhatsApp holds, Arrival PINs, SLA tickets, and split billing live.
          </h2>
          <p className="mt-4 max-w-[62ch] text-base leading-7 text-muted-foreground">
            Trigger a WhatsApp hold, complete a housekeeping checklist, verify
            PIN 482910, or settle Cash + UPI folios while live telemetry updates across tabs.
          </p>
        </div>

        <div
          data-reveal
          className="relative mt-10 overflow-hidden rounded-2xl border border-gold/30 bg-[var(--surface-card,#463A30)] shadow-raised"
        >
          <BorderBeam size={260} duration={13} colorFrom="#F2C97D" colorTo="#8F2418" />

          {/* Simulator header bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-border bg-[var(--surface-secondary,#4B3E34)] px-5 py-3.5 sm:px-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-gold-strong">
                Sample Property · Demo Data
              </span>
              <span className="hidden h-3 w-px bg-border sm:inline-block" aria-hidden="true" />
              <span className="tabular text-xs font-medium text-muted-foreground">
                {counts.occupied} Occupied · {counts.ready} Ready · {counts.dirty} Dirty · {counts.holds} Holds/Reserved
              </span>
            </div>
            <button
              type="button"
              onClick={resetWorkbench}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-border bg-secondary px-3.5 text-xs font-semibold text-foreground hover:border-gold/40 hover:bg-card"
            >
              <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
              Reset sample
            </button>
          </div>

          {/* Interactive workflow tabs */}
          <div
            role="tablist"
            aria-label="Aagomon interactive OS views"
            className="relative z-10 flex flex-wrap gap-1.5 border-b border-border bg-[var(--surface-background,#40352D)] px-4 py-2.5 sm:px-6"
          >
            {TABS.map(({ id, label, Icon }) => {
              const selected = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  id={`tab-${id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${id}`}
                  onClick={() => setActiveTab(id)}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-lg px-3.5 text-xs font-bold transition-colors sm:px-4 sm:text-sm ${
                    selected
                      ? 'bg-gold text-gold-foreground'
                      : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                  }`}
                >
                  <Icon aria-hidden="true" className="h-4 w-4" />
                  {label}
                </button>
              );
            })}
          </div>

          {/* Tab panels */}
          <div className="relative z-10 p-5 sm:p-7">
            {activeTab === 'rooms' && (
              <div role="tabpanel" id="panel-rooms" aria-labelledby="tab-rooms" className="space-y-5">
                <div className="flex flex-wrap gap-1.5">
                  {['All', 'Vacant Ready', 'Occupied', 'Vacant Dirty', 'Inspection', '15m Hold', 'Reserved', 'OTA Block'].map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setRoomFilter(status)}
                      className={`min-h-11 rounded-md border px-3 text-xs font-semibold ${
                        roomFilter === status
                          ? 'border-gold bg-gold text-gold-foreground'
                          : 'border-border bg-secondary/70 text-muted-foreground hover:border-gold/30 hover:text-foreground'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>

                <ul className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredRooms.map((room) => (
                    <li
                      key={room.number}
                      className="flex flex-col justify-between rounded-xl border border-border bg-background/55 p-4"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="tabular text-base font-bold text-primary">
                              Room {room.number}
                            </p>
                            <p className="text-xs font-medium text-muted-foreground">
                              {room.category} · {formatInr(room.rate)}/night
                            </p>
                          </div>
                          <span
                            className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${STATUS_BADGE[room.status] || STATUS_BADGE.Reserved}`}
                          >
                            {room.status}
                          </span>
                        </div>
                        <p className="mt-3 text-xs leading-5 text-muted-foreground">
                          {room.guest || 'Ready for autonomous WhatsApp hold, website booking, or walk-in'}
                        </p>
                      </div>

                      <div className="mt-4 border-t border-border/80 pt-3">
                        {room.status === 'Vacant Ready' && (
                          <button
                            type="button"
                            onClick={() => updateRoom(room.number, 'Occupied', 'Walk-in Guest · 1 Adult', `stay.walkin_checked_in(room=${room.number})`)}
                            className="min-h-11 w-full rounded-lg border border-border bg-card px-3 text-xs font-bold text-primary hover:bg-secondary/70"
                          >
                            Check in walk-in
                          </button>
                        )}
                        {room.status === 'Occupied' && (
                          <button
                            type="button"
                            onClick={() => updateRoom(room.number, 'Vacant Dirty', 'Checked out · Ticket raised', `stay.checkout(room=${room.number}) -> ticket.HOUSEKEEPING_CLEAN`)}
                            className="min-h-11 w-full rounded-lg border border-border bg-card px-3 text-xs font-bold text-primary hover:bg-warning-soft"
                          >
                            Checkout → Auto-raise Ticket
                          </button>
                        )}
                        {room.status === 'Vacant Dirty' && (
                          <button
                            type="button"
                            onClick={() => updateRoom(room.number, 'Inspection', 'Checklist complete · Inspect', `housekeeping.checklist_done(room=${room.number})`)}
                            className="min-h-11 w-full rounded-lg border border-border bg-card px-3 text-xs font-bold text-primary hover:bg-info-soft"
                          >
                            Finish cleaning → Inspect
                          </button>
                        )}
                        {room.status === 'Inspection' && (
                          <button
                            type="button"
                            onClick={() => updateRoom(room.number, 'Vacant Ready', null, `room.released_ready(room=${room.number})`)}
                            className="min-h-11 w-full rounded-lg bg-gold px-3 text-xs font-bold text-gold-foreground hover:bg-gold-strong"
                          >
                            Approve → Vacant Ready
                          </button>
                        )}
                        {room.status === 'Reserved' && (
                          <button
                            type="button"
                            onClick={() => setActiveTab('checkin')}
                            className="min-h-11 w-full rounded-lg bg-gold px-3 text-xs font-bold text-gold-foreground hover:bg-gold-strong"
                          >
                            Open Arrival PIN Check-in
                          </button>
                        )}
                        {room.status === '15m Hold' && (
                          <button
                            type="button"
                            onClick={() => updateRoom(room.number, 'Reserved', 'UPI Confirmed · PIN 719402', `webhook.upi_confirmed(room=${room.number}, pin=719402)`)}
                            className="min-h-11 w-full rounded-lg bg-gold px-3 text-xs font-bold text-gold-foreground hover:bg-gold-strong"
                          >
                            Simulate UPI Webhook → Confirm
                          </button>
                        )}
                        {room.status === 'OTA Block' && (
                          <button
                            type="button"
                            onClick={() => updateRoom(room.number, 'Vacant Ready', null, `ical_sync.block_released(room=${room.number})`)}
                            className="min-h-11 w-full rounded-lg border border-border bg-card px-3 text-xs font-bold text-primary hover:bg-secondary"
                          >
                            Release synced iCal block
                          </button>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'whatsapp' && (
              <div role="tabpanel" id="panel-whatsapp" aria-labelledby="tab-whatsapp" className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
                <div className="space-y-3">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-gold-strong">
                    Select Trilingual WhatsApp Input
                  </p>
                  {WHATSAPP_SIM_SCENARIOS.map((sc) => {
                    const active = sc.id === activeScenario.id;
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => {
                          setScenarioId(sc.id);
                          setAgentNotice('');
                        }}
                        className={`min-h-11 w-full rounded-xl border p-4 text-left ${
                          active
                            ? 'border-gold/60 bg-gold-soft/75'
                            : 'border-border bg-secondary/70 hover:bg-secondary'
                        }`}
                      >
                        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-gold-strong">
                          {sc.langLabel}
                        </p>
                        <p className="mt-1 font-assamese text-sm font-bold text-foreground">
                          “{sc.guestText}”
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-border bg-[var(--surface-background,#40352D)] p-5">
                  <div className="space-y-4">
                    <div>
                      <span className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-info">
                        {activeScenario.intent}
                      </span>
                      <p className="mt-2 rounded-lg border border-border bg-card px-3.5 py-2.5 font-mono text-xs text-foreground">
                        {activeScenario.bridgeAction}
                      </p>
                    </div>

                    <div className="rounded-xl border border-gold/40 bg-card p-4">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-gold-strong">
                        Deterministic WhatsApp Agent Reply
                      </p>
                      <p className="mt-2 font-assamese text-sm leading-6 text-foreground">
                        {activeScenario.agentReply}
                      </p>
                    </div>

                    {agentNotice && (
                      <p role="status" className="rounded-lg border border-success/40 bg-success-soft px-3.5 py-2.5 text-xs font-bold text-success">
                        {agentNotice}
                      </p>
                    )}
                  </div>

                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={runAgentAction}
                      className="min-h-12 w-full rounded-lg bg-gold px-4 text-sm font-bold text-gold-foreground hover:bg-gold-strong"
                    >
                      {activeScenario.effectLabel}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'checkin' && (
              <div role="tabpanel" id="panel-checkin" aria-labelledby="tab-checkin" className="grid gap-6 lg:grid-cols-2">
                <div className="rounded-xl border border-border bg-background/60 p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-gold-strong">
                        Reserved Arrival · Room 201
                      </p>
                      <h3 className="mt-1 font-display text-xl font-semibold text-primary">
                        M. Kalita — Heritage Suite (2 Nights)
                      </h3>
                    </div>
                    <span className="tabular rounded-md border border-gold/40 bg-gold-soft px-3 py-1 font-mono text-xs font-bold text-gold-strong">
                      PIN 482910
                    </span>
                  </div>

                  <div className="mt-5 space-y-3 text-sm">
                    <div className="flex items-center justify-between rounded-lg border border-border bg-card px-4 py-3">
                      <span className="font-semibold text-foreground">1. Verify 6-digit Arrival PIN</span>
                      <button
                        type="button"
                        onClick={() => {
                          setPinVerified(true);
                          setLastEvent('arrival_pin.matched(482910)');
                        }}
                        className={`min-h-11 rounded-md px-3 text-xs font-bold ${
                          pinVerified
                            ? 'bg-success-soft text-success'
                            : 'border border-border bg-background text-primary hover:bg-gold-soft'
                        }`}
                      >
                        {pinVerified ? 'PIN Verified' : 'Verify 482910'}
                      </button>
                    </div>

                    <div className="rounded-lg border border-border bg-card px-4 py-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-foreground">2. Multi-adult masked KYC</span>
                        <button
                          type="button"
                          onClick={() => setKycVerified((v) => !v)}
                          className="min-h-11 rounded-md border border-border px-3 text-xs font-bold text-primary hover:bg-secondary"
                        >
                          {kycVerified ? '2/2 IDs Verified' : 'Mark Verified'}
                        </button>
                      </div>
                      <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                        <li className="tabular">Adult 1: M. Kalita · Aadhaar XXXX-XXXX-4912 (UIDAI masked)</li>
                        <li className="tabular">Adult 2: P. Kalita · Voter ID AS/14/089241 · Guwahati → Shillong</li>
                      </ul>
                    </div>
                  </div>

                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={completeCheckIn201}
                      className="min-h-12 w-full rounded-lg bg-gold px-4 text-sm font-bold text-gold-foreground hover:bg-gold-strong"
                    >
                      {checkedIn201
                        ? 'Checked in — Room 201 is now Occupied'
                        : 'Confirm Arrival & Open Room 201 Folio'}
                    </button>
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-border bg-background/40 p-5">
                  <div>
                    <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">
                      Autonomous arrival &amp; compliance guards
                    </p>
                    <ul className="mt-4 space-y-3 text-sm leading-6 text-muted-foreground">
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-success" />
                        <span>Salted-HMAC 6-digit Arrival PINs are issued automatically on confirmation and revoked at checkout.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-success" />
                        <span>KYC validator stores masked last-4 Aadhaar digits + coming-from/going-to and rejects unmasked strings or standalone PAN IDs.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-success" />
                        <span>Staggered single-room early checkout releases settled rooms cleanly without disrupting sibling rooms.</span>
                      </li>
                    </ul>
                  </div>
                  <p className="mt-6 rounded-lg border border-border bg-card px-3.5 py-2.5 text-xs font-semibold text-muted-foreground">
                    Check the Room Board tab after confirming — Room 201 updates to Occupied automatically.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'kitchen' && (
              <div role="tabpanel" id="panel-kitchen" aria-labelledby="tab-kitchen" className="grid gap-6 lg:grid-cols-2">
                <div className="rounded-xl border border-border bg-background/60 p-5">
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-gold-strong">
                    Kitchen &amp; Guest Services → Room 102 Folio
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Tap any service below to post directly onto Room 102’s running folio.
                  </p>
                  <div className="mt-4 space-y-2.5">
                    {WORKBENCH_KITCHEN_ADDONS.map((addon) => (
                      <div
                        key={addon.id}
                        className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card px-4 py-3"
                      >
                        <div>
                          <p className="text-sm font-bold text-primary">{addon.label}</p>
                          <p className="tabular text-xs text-muted-foreground">
                            {addon.source} · {formatInr(addon.amount)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => addServiceToFolio(addon)}
                          className="min-h-11 rounded-lg border border-border bg-background px-3.5 text-xs font-bold text-primary hover:bg-gold-soft"
                        >
                          + Post to Folio
                        </button>
                      </div>
                    ))}
                  </div>
                  <p className="tabular mt-4 text-xs font-bold text-gold-strong">
                    Current Room 102 Subtotal: {formatInr(subtotal)} ({folioItems.length} line items)
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-background/60 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-gold-strong">
                      Autonomous Agent Ticket Service (SLA Queue)
                    </p>
                    <Sparkles aria-hidden="true" className="h-4 w-4 text-gold-strong" />
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Checkouts, stale holds, OTA overlaps, and WhatsApp complaints dispatch SLA tickets synced to rooms.
                  </p>
                  <ul className="mt-4 space-y-3">
                    {tickets.map((ticket) => (
                      <li
                        key={ticket.id}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-card px-4 py-3"
                      >
                        <div>
                          <p className="tabular text-sm font-bold text-primary">
                            {ticket.id} · Room {ticket.room} · {ticket.category}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {ticket.sla} · {ticket.assignee}
                          </p>
                        </div>
                        <button
                          type="button"
                          disabled={ticket.stage === 'Resolved'}
                          onClick={() => advanceTicket(ticket.id)}
                          className={`min-h-11 rounded-lg px-3.5 text-xs font-bold ${
                            ticket.stage === 'Resolved'
                              ? 'bg-success-soft text-success'
                              : 'bg-gold text-gold-foreground hover:bg-gold-strong'
                          }`}
                        >
                          {ticket.stage === 'Dirty'
                            ? 'Accept & Complete → Inspect'
                            : ticket.stage === 'Inspection'
                              ? 'Resolve Ticket → Ready'
                              : 'Resolved'}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'billing' && (
              <div role="tabpanel" id="panel-billing" aria-labelledby="tab-billing" className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
                <div className="rounded-xl border border-border bg-background/60 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-gold-strong">
                        Integer-Paise Stay Folio · Room 102
                      </p>
                      <h3 className="mt-1 font-display text-lg font-semibold text-primary">
                        R. Bordoloi (Deluxe Queen · Negotiated Rate)
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setIncludeGst((v) => !v);
                        setLastEvent(`folio_math.gst_toggle(gst_enabled=${!includeGst})`);
                      }}
                      className="min-h-11 rounded-lg border border-border bg-card px-3 text-xs font-bold text-primary hover:bg-gold-soft"
                    >
                      2026 Hotel GST (5%): {includeGst ? 'On' : 'Off (Default)'}
                    </button>
                  </div>

                  <ul className="mt-4 divide-y divide-border/80 rounded-lg border border-border bg-card">
                    {folioItems.map((item) => (
                      <li key={item.id} className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
                        <div>
                          <p className="font-semibold text-foreground">{item.label}</p>
                          <p className="text-xs text-muted-foreground">{item.source}</p>
                        </div>
                        <span className="tabular font-bold text-primary">{formatInr(item.amount)}</span>
                      </li>
                    ))}
                    {includeGst && (
                      <li className="flex items-center justify-between gap-4 px-4 py-3 text-sm text-muted-foreground">
                        <span>Optional 2026 Hotel GST (5% ≤ ₹7,500 slab)</span>
                        <span className="tabular font-semibold">{formatInr(gstAmount)}</span>
                      </li>
                    )}
                    <li className="flex items-center justify-between gap-4 bg-background/60 px-4 py-3 text-sm font-extrabold text-primary">
                      <span>Total Folio</span>
                      <span className="tabular">{formatInr(grandTotal)}</span>
                    </li>
                  </ul>
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-border bg-background/40 p-5">
                  <div className="space-y-3">
                    <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-gold-strong">
                      Split Payment Ledger (Largest-Remainder Paise)
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-lg border border-border bg-card p-3">
                        <p className="text-xs text-muted-foreground">Cash Recorded</p>
                        <p className="tabular mt-1 text-lg font-extrabold text-primary">{formatInr(cashPaid)}</p>
                      </div>
                      <div className="rounded-lg border border-border bg-card p-3">
                        <p className="text-xs text-muted-foreground">UPI Recorded</p>
                        <p className="tabular mt-1 text-lg font-extrabold text-primary">{formatInr(upiPaid)}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between rounded-lg border border-border bg-gold-soft/50 px-4 py-3">
                      <span className="text-sm font-bold text-primary">Balance Due</span>
                      <span className={`tabular text-lg font-extrabold ${balanceDue === 0 ? 'text-success' : 'text-gold-strong'}`}>
                        {balanceDue === 0 ? 'Settled (₹0)' : formatInr(balanceDue)}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 space-y-2.5">
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          const delta = Math.min(1000, balanceDue);
                          setCashPaid((c) => c + delta);
                          setLastEvent(`folio.payment(method=CASH, amount=${delta})`);
                        }}
                        disabled={balanceDue === 0}
                        className="min-h-11 rounded-lg border border-border bg-card px-3 text-xs font-bold text-primary hover:bg-secondary disabled:opacity-50"
                      >
                        + ₹1,000 Cash
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const delta = Math.min(1000, balanceDue);
                          setUpiPaid((u) => u + delta);
                          setLastEvent(`folio.payment(method=UPI, amount=${delta})`);
                        }}
                        disabled={balanceDue === 0}
                        className="min-h-11 rounded-lg border border-border bg-card px-3 text-xs font-bold text-primary hover:bg-secondary disabled:opacity-50"
                      >
                        + ₹1,000 UPI
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={settleEqualSplit}
                      disabled={balanceDue === 0}
                      className="min-h-12 w-full rounded-lg bg-gold px-4 text-sm font-bold text-gold-foreground hover:bg-gold-strong disabled:opacity-50"
                    >
                      {balanceDue === 0 ? 'Folio Settled cleanly' : 'Settle Balance 50/50 (Cash + UPI)'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Live domain_events execution strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-background/60 px-5 py-3 sm:px-6">
            <div className="flex items-center gap-2 font-mono text-[11px] text-primary">
              <Activity aria-hidden="true" className="h-3.5 w-3.5 text-success" />
              <span className="font-bold">domain_events:</span>
              <span className="text-muted-foreground">{lastEvent}</span>
            </div>
            <span className="font-mono text-[11px] font-medium text-muted-foreground">
              Live ACID Simulation
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
