export const AGENTIC_PILLARS = [
  {
    pillar: 'Workforce 01',
    title: 'WhatsApp Booking & Service Concierge',
    tag: 'Assamese · Hindi · English',
    summary:
      'Answers guest enquiries around the clock, queries real room locks via the M2M Bridge, and closes holds without staff typing a word.',
    bullets: [
      'Fluent in Assamese (অসমীয়া & Romanized Axomiya), Hindi/Hinglish, and English',
      'Places 15-minute TTL provisional holds and generates exact UPI payment links',
      'Routes in-stay complaints straight into SLA maintenance or recovery tickets',
    ],
  },
  {
    pillar: 'Workforce 02',
    title: 'Autonomous Dispatch & SLA Ticket Layer',
    tag: 'domain_events · agent_tickets',
    summary:
      'Turns operational state changes into self-assigning tasks instead of corridor chases and forgotten shift notes.',
    bullets: [
      'Checkout (including staggered room exits) spawns HOUSEKEEPING_CLEAN tickets',
      'Resolving a cleaning ticket returns the room to Vacant Ready automatically',
      'Background reconciler expires stale 15-min holds and flags OTA calendar overlaps',
    ],
  },
  {
    pillar: 'Workforce 03',
    title: 'ACID Core Ledger, OTA Sync & Operator CLI',
    tag: 'Integer Paise · 2-Way iCal · CLI',
    summary:
      'Backs every autonomous decision with Replica-Set ACID room locks, zero-paisa-loss splits, and tokenized external channels.',
    bullets: [
      'Per-room negotiated rates, PROPORTIONAL/EQUAL Cash+UPI splits, and toggleable 2026 GST',
      '2-way tokenized OTA iCal feeds (Booking.com / Airbnb) + Website Hold Connector',
      'UIDAI-masked Police KYC, salted-HMAC Arrival PINs, and Typer Operator CLI',
    ],
  },
];

export const AUTONOMOUS_CHAIN_STEPS = [
  {
    id: 'step-1',
    code: '01',
    title: 'Inbound Guest Message',
    agent: 'whatsapp_agent.py',
    legacyClicks: '4 manual chat replies',
    aaasClicks: '0 desk clicks',
    event: 'channel.whatsapp.inbound',
    trace: [
      'detect_language() -> trilingual_mode',
      'parse_intent() -> room_availability_hold (room_count=1, nights=1)',
      'validate_guardrail() -> deterministic_bridge_required=true',
    ],
    roomState: 'Room 101 · Vacant Ready',
    folioState: 'Quote pending',
    ticketState: 'None',
    messages: {
      as: '“নমস্কাৰ, কাইলৈ ১টা Deluxe কোঠা খালী আছেনে?”',
      hi: '“Namaste, kal ke liye 1 Deluxe room khali hai kya?”',
      en: '“Hi, do you have 1 Deluxe room open for tomorrow night?”',
    },
    replies: {
      as: 'Aagomon Agent: “নমস্কাৰ! Room 101 (Deluxe Twin) কাইলৈ ₹2,800-ত খালী আছে। ১৫ মিনিটৰ বাবে Hold কৰি UPI লিংক পঠিয়াইছো।”',
      hi: 'Aagomon Agent: “Namaste! Room 101 (Deluxe Twin) kal ₹2,800 par khali hai. 15-min hold lock kar ke UPI link bhej diya hai.”',
      en: 'Aagomon Agent: “Room 101 (Deluxe Twin) is open tomorrow at ₹2,800. Placed a 15-min hold and sent your UPI payment link.”',
    },
  },
  {
    id: 'step-2',
    code: '02',
    title: 'Bridge Inventory & 2-Way OTA Lock',
    agent: 'bridge/router.py + ical_sync.py',
    legacyClicks: '3 calendar & register checks',
    aaasClicks: '0 desk clicks',
    event: 'allocations.hold_created (ttl=900s)',
    trace: [
      'quote_bridge_availability(date=tomorrow, category="Deluxe Twin")',
      'check_ical_blocks(ota_feeds=["booking.com", "airbnb"]) -> 0 conflicts',
      'db.room_allocations.insert_one(room="101", status="hold", ttl=15m)',
    ],
    roomState: 'Room 101 · 15m Hold Locked',
    folioState: 'Agreed ₹2,800 (GST off)',
    ticketState: 'Auto-expiry timer active',
    messages: {
      as: 'Bridge queries ACID room locks & outbound .ics feeds simultaneously.',
      hi: 'Bridge queries ACID room locks & outbound .ics feeds simultaneously.',
      en: 'Bridge queries ACID room locks & outbound .ics feeds simultaneously.',
    },
    replies: {
      as: 'Unique index prevents double booking across walk-ins, website holds, and OTA feeds.',
      hi: 'Unique index prevents double booking across walk-ins, website holds, and OTA feeds.',
      en: 'Unique index prevents double booking across walk-ins, website holds, and OTA feeds.',
    },
  },
  {
    id: 'step-3',
    code: '03',
    title: 'UPI Webhook & 6-Digit Arrival PIN',
    agent: 'payments_whatsapp.py + arrival_pin.py',
    legacyClicks: '3 payment & PIN entries',
    aaasClicks: '0 desk clicks',
    event: 'webhook.upi.settled → arrival_pin.issued',
    trace: [
      'verify_hmac_signature(provider="razorpay") -> 200 OK',
      'convert_hold_to_reservation(room="101", deposit_paise=140000)',
      'arrival_pin.issue(hmac_salt=property_scope) -> PIN 482910 sent',
    ],
    roomState: 'Room 101 · Reserved (PIN 482910)',
    folioState: '₹1,400 UPI Advance Logged',
    ticketState: 'Arrival ready',
    messages: {
      as: 'Guest completes ₹1,400 UPI advance via deep link.',
      hi: 'Guest completes ₹1,400 UPI advance via deep link.',
      en: 'Guest completes ₹1,400 UPI advance via deep link.',
    },
    replies: {
      as: 'Confirmed reservation pushes out to OTA .ics feeds and delivers Arrival PIN 482910.',
      hi: 'Confirmed reservation pushes out to OTA .ics feeds and delivers Arrival PIN 482910.',
      en: 'Confirmed reservation pushes out to OTA .ics feeds and delivers Arrival PIN 482910.',
    },
  },
  {
    id: 'step-4',
    code: '04',
    title: 'Kitchen Charge & Auto Housekeeping Ticket',
    agent: 'events.py + tickets.py',
    legacyClicks: '3 calls + paper KOT tally',
    aaasClicks: '0 desk clicks',
    event: 'stay.checked_out → ticket.HOUSEKEEPING_CLEAN',
    trace: [
      'folio.add_service(item="Assam Tea & Thali", amount_paise=42000)',
      'stay.checkout(room="101") → arrival_pin.revoke("482910")',
      'tickets.spawn(id="TK-101", type="HOUSEKEEPING_CLEAN", sla="35m")',
    ],
    roomState: 'Room 101 · Vacant Dirty → Inspection',
    folioState: '₹3,220 Total (Room + Kitchen)',
    ticketState: 'TK-101 · Housekeeping SLA',
    messages: {
      as: 'In-stay kitchen order posts to folio; checkout auto-raises cleaning ticket.',
      hi: 'In-stay kitchen order posts to folio; checkout auto-raises cleaning ticket.',
      en: 'In-stay kitchen order posts to folio; checkout auto-raises cleaning ticket.',
    },
    replies: {
      as: 'Housekeeping resolves TK-101 on mobile and Room 101 flips back to Vacant Ready.',
      hi: 'Housekeeping resolves TK-101 on mobile and Room 101 flips back to Vacant Ready.',
      en: 'Housekeeping resolves TK-101 on mobile and Room 101 flips back to Vacant Ready.',
    },
  },
  {
    id: 'step-5',
    code: '05',
    title: 'Integer-Paise Cash + UPI Split & Audit Close',
    agent: 'folio_math.py + super_admin/service.py',
    legacyClicks: '3 Excel reconciliation steps',
    aaasClicks: '1 confirmation tap',
    event: 'folio.settled → audit.appended',
    trace: [
      'allocate_proportional(balance_paise=182000, cash=91000, upi=91000)',
      'optional_gst_slab(gst_enabled=false) -> ₹0.00 tax columns omitted',
      'audit_log.append(actor="reception", balance_due_paise=0)',
    ],
    roomState: 'Room 101 · Vacant Ready (Next Guest)',
    folioState: 'Settled ₹0 due (₹910 Cash + ₹2,310 UPI)',
    ticketState: 'TK-101 · Resolved',
    messages: {
      as: 'Guest settles remaining ₹1,820 across half Cash and half UPI.',
      hi: 'Guest settles remaining ₹1,820 across half Cash and half UPI.',
      en: 'Guest settles remaining ₹1,820 across half Cash and half UPI.',
    },
    replies: {
      as: 'Zero-paisa-loss Largest Remainder receipt printed; owner ledger updated automatically.',
      hi: 'Zero-paisa-loss Largest Remainder receipt printed; owner ledger updated automatically.',
      en: 'Zero-paisa-loss Largest Remainder receipt printed; owner ledger updated automatically.',
    },
  },
];

export const TRANSFORMATION_PAIRS = [
  {
    before: 'Legacy SaaS: Receptionists reply to WhatsApp manually and check registers',
    after: 'Aagomon AaaS: Trilingual agent quotes, locks 15-min holds, and sends UPI links',
    outcome: '0 manual replies',
    detail: 'Assamese, Hindi, and English guests get instant tool-verified availability without waiting for front-desk typing.',
  },
  {
    before: 'Legacy SaaS: Staff copy OTA bookings by hand and attach unmasked ID photos',
    after: 'Aagomon AaaS: 2-way iCal syncs blocks while Arrival PINs & masked KYC verify guests',
    outcome: 'ACID locked',
    detail: 'Salted-HMAC 6-digit PINs confirm check-ins while UIDAI-masked Aadhaar & travel logs replace risky chat forwards.',
  },
  {
    before: 'Legacy SaaS: Managers call housekeeping and chase paper kitchen KOT slips',
    after: 'Aagomon AaaS: Events auto-dispatch SLA cleaning tickets and post kitchen folios',
    outcome: 'Auto-dispatch',
    detail: 'Checkouts immediately spawn HOUSEKEEPING_CLEAN tickets; resolving them flips rooms back to Vacant Ready.',
  },
  {
    before: 'Legacy SaaS: Accountants wrestle Excel formulas for mixed Cash + UPI & GST',
    after: 'Aagomon AaaS: Integer-paise splits & optional 2026 GST reconcile automatically',
    outcome: 'Exact paise',
    detail: 'Largest-Remainder allocations guarantee zero rounding loss across negotiated room rates and split receipts.',
  },
];

export const WORKBENCH_INITIAL_ROOMS = [
  { number: '101', category: 'Deluxe Twin', rate: 2800, status: 'Vacant Ready', guest: null },
  { number: '102', category: 'Deluxe Queen', rate: 3200, status: 'Occupied', guest: 'R. Bordoloi · 2 Adults' },
  { number: '103', category: 'Courtyard Twin', rate: 2600, status: 'Vacant Dirty', guest: 'Checked out · Ticket TK-103' },
  { number: '201', category: 'Heritage Suite', rate: 4200, status: 'Reserved', guest: 'M. Kalita · PIN 482910' },
  { number: '202', category: 'Standard Queen', rate: 2200, status: 'Inspection', guest: 'Checklist 4/4 · Awaiting release' },
  { number: '204', category: 'Family Room', rate: 3800, status: 'OTA Block', guest: '2-Way iCal Sync · Booking.com' },
];

export const WHATSAPP_SIM_SCENARIOS = [
  {
    id: 'as-booking',
    langLabel: 'Assamese (অসমীয়া)',
    guestText: 'নমস্কাৰ, কাইলৈ ১টা Deluxe Twin কোঠা খালী আছেনে?',
    intent: 'book_hold · Tool-grounded Bridge query',
    bridgeAction: 'quote_bridge_availability() → create_bridge_hold(room=101, ttl=15m)',
    agentReply:
      'নমস্কাৰ! কাইলৈ Room 101 (Deluxe Twin) ₹2,800/night-ত খালী আছে। ১৫ মিনিটৰ বাবে Hold ৰখা হৈছে — UPI লিংকৰ জৰিয়তে নিশ্চিত কৰিলেই আপোনাৰ ৬-অংকৰ Arrival PIN পাই যাব।',
    effectLabel: 'Execute Autonomous 15-min Hold on Room 101',
    effectType: 'hold-101',
  },
  {
    id: 'hi-issue',
    langLabel: 'Hindi / Hinglish',
    guestText: 'Room 102 mein AC thanda nahi ho raha hai, please check.',
    intent: 'ticket_issue · Autonomous ticket dispatch',
    bridgeAction: 'publish_domain_event("guest.issue") → create_ticket(MAINTENANCE_FIX, room=102)',
    agentReply:
      'Aapki Room 102 ki AC request front desk aur maintenance team ko bhej di gayi hai (Ticket TK-102, 20-min SLA). Staff abhi check karne aa rahe hain.',
    effectLabel: 'Auto-Dispatch Ticket TK-102 to SLA Queue',
    effectType: 'ticket-102',
  },
  {
    id: 'en-split',
    langLabel: 'English',
    guestText: 'Hold 1 Heritage Suite for tonight, paying ₹2,000 Cash + balance UPI.',
    intent: 'quote_and_pin · Split billing ready',
    bridgeAction: 'folio_math.allocate_proportional() + arrival_pin.issue()',
    agentReply:
      'Heritage Suite (Room 201) is reserved under PIN 482910. Agreed rate ₹4,200/night supports split Cash + UPI settlement at the desk with optional GST.',
    effectLabel: 'Open Arrival PIN 482910 Flow',
    effectType: 'goto-checkin',
  },
];

export const WORKBENCH_INITIAL_FOLIO = [
  { id: 'room-102', label: 'Room 102 · 2 Nights (Agreed Rate ₹3,200 vs ₹3,600 rack)', source: 'Multi-Room Tariff', amount: 6400 },
  { id: 'tea-102', label: 'Assam Orthodox Tea & Breakfast (x2)', source: 'Kitchen & Services', amount: 420 },
  { id: 'laundry-102', label: 'Express Laundry Service', source: 'Guest Request', amount: 280 },
];

export const WORKBENCH_KITCHEN_ADDONS = [
  { id: 'thali', label: 'Assamese Lunch Thali (x2)', source: 'Kitchen Order', amount: 560 },
  { id: 'transfer', label: 'Lokpriya Airport Pickup', source: 'Desk Transfer', amount: 950 },
  { id: 'extrabed', label: 'Compulsory Extra Bed (1 Night)', source: 'Room Extra', amount: 600 },
];

export const WORKBENCH_INITIAL_TICKETS = [
  {
    id: 'TK-103',
    room: '103',
    category: 'HOUSEKEEPING_CLEAN',
    sla: '35 min SLA',
    stage: 'Dirty',
    assignee: 'Auto-spawned on checkout',
  },
  {
    id: 'TK-202',
    room: '202',
    category: 'HOUSEKEEPING_INSPECT',
    sla: '10 min SLA',
    stage: 'Inspection',
    assignee: 'Duty Manager',
  },
];

export const COMPARISON_ROWS = [
  {
    area: 'Guest WhatsApp enquiries',
    traditional: 'Manual late replies & guessed room counts across shifts',
    aagomon: 'Tool-grounded Assamese/Hindi/English agent locks 15-min holds & UPI links',
  },
  {
    area: 'Booking & OTA calendars',
    traditional: 'Manual register entries and copy-pasted OTA calendar blocks',
    aagomon: 'ACID conflict locks + 2-way tokenized OTA iCal sync with conflict tickets',
  },
  {
    area: 'Check-in & Police KYC',
    traditional: 'Paper forms and unmasked Aadhaar photos shared over chat',
    aagomon: 'Salted-HMAC 6-digit Arrival PINs + UIDAI-masked KYC validation',
  },
  {
    area: 'Housekeeping & complaints',
    traditional: 'Verbal corridor updates and missed room-maintenance alerts',
    aagomon: 'Event-driven SLA Agent Tickets synced bi-directionally with rooms',
  },
  {
    area: 'Billing, splits & GST',
    traditional: 'Manual Excel totals for negotiated tariffs & Cash + UPI',
    aagomon: 'Integer-paise Proportional/Equal splits + toggleable 2026 Hotel GST (5% / 18%)',
  },
  {
    area: 'Operator control & scale',
    traditional: 'Passive forms requiring constant staff clicks and manual audits',
    aagomon: 'RBAC permissions, append-only audit logs, Typer CLI & CEO Control Plane',
  },
];

export const PROPERTY_SOLUTIONS = [
  {
    id: 'guest-houses',
    name: 'Guest Houses',
    roomsRange: '5–25 rooms',
    headline: 'Let an autonomous desk handle midnight WhatsApp holds and mixed splits',
    description:
      'Built for family-run and corporate guest houses where small teams cannot afford missed messages, unmasked IDs, or messy Cash + UPI handovers.',
    highlights: [
      'Non-GST default mode (gst_enabled=false) with optional 2026 5% / 18% GST toggle',
      'Exact-paise Proportional / Equal Cash, UPI & Card split settlements',
      'Assamese, Hindi & English WhatsApp booking agent placing 15-min holds',
    ],
    focus: 'WhatsApp Agent + KYC + Split Billing',
  },
  {
    id: 'homestays',
    name: 'Homestays',
    roomsRange: '2–12 rooms',
    headline: 'Two-way OTA iCal sync and mobile execution without enterprise bloat',
    description:
      'Hosts never sit behind a reception desk all day. Aagomon syncs Booking.com / Airbnb calendars every 15 minutes and captures direct website holds automatically.',
    highlights: [
      'Tokenized outbound .ics feeds (no guest PII leaked) + inbound OTA_BLOCK sync',
      'Embeddable Website Connector returning UPI + WhatsApp confirmation links',
      'Zero booking commission on direct stays',
    ],
    focus: '2-Way iCal Sync + Website Connector + Mobile Desk',
  },
  {
    id: 'boutique-hotels',
    name: 'Boutique Hotels',
    roomsRange: '12–30 rooms',
    headline: 'Zero-gap coordination between reception, kitchen, and housekeeping',
    description:
      'Every checkout or guest issue dispatches tracked SLA Agent Tickets automatically so rooms pass inspection before resale and kitchen orders settle cleanly.',
    highlights: [
      'Automated HOUSEKEEPING_CLEAN, MAINTENANCE_FIX & GUEST_RECOVERY tickets',
      'Staggered single-room checkout for multi-room group stays',
      'Salted-HMAC 6-digit Arrival PIN verification at arrival',
    ],
    focus: 'Agent Ticket Service + Staggered Stays + Arrival PINs',
  },
  {
    id: 'independent-hotels',
    name: 'Independent Hotels',
    roomsRange: '20–40+ rooms',
    headline: 'Deploy full-stack Agent-as-a-Service across every shift and role',
    description:
      'Standardize morning, evening, and night handovers with server-enforced roles, MongoDB Replica-Set ACID allocations, Operator CLI commands, and runtime module toggles.',
    highlights: [
      'Owner, Manager, Reception, Housekeeping, and Accountant role isolation',
      'Typer + Rich Operator CLI (status, checkin, split-pay, tickets, ical-sync)',
      'Per-property runtime module control & daily operational telemetry',
    ],
    focus: 'ACID Core + Operator CLI + Audit Trail',
  },
];

export function getCapabilityLedger() {
  return [
    {
      capability: 'Core PMS: Reservations, Arrival PINs & UIDAI KYC',
      stage: 'core',
      detail: 'Always-on ACID room allocation, 6-digit HMAC Arrival PINs, and masked last-4 Aadhaar / Voter ID validation.',
    },
    {
      capability: 'Integer-Paise Split Billing & Optional 2026 Hotel GST',
      stage: 'core',
      detail: 'Negotiated per-room rates, Largest-Remainder PROPORTIONAL / EQUAL / CUSTOM splits, and toggleable 5% / 18% GST.',
    },
    {
      capability: 'Event Dispatcher & Agent Ticket Service (SLA)',
      stage: 'core',
      detail: 'Checkout-triggered HOUSEKEEPING_CLEAN, MAINTENANCE_FIX & GUEST_RECOVERY tickets synced with room status.',
    },
    {
      capability: 'Trilingual WhatsApp Booking & Service Agent (AS / HI / EN)',
      stage: 'toggle',
      detail: 'Tool-grounded M2M Bridge agent placing 15-min TTL holds, UPI deep links, and HMAC Meta/Razorpay/Cashfree webhooks.',
    },
    {
      capability: '2-Way OTA iCal Sync & Public Website Connector',
      stage: 'toggle',
      detail: 'PII-free tokenized .ics exports, 15-min inbound OTA_BLOCK sync with conflict alerts, and embeddable hold widgets.',
    },
    {
      capability: 'Operator CLI, CEO Control Plane & Assisted Onboarding',
      stage: 'pilot',
      detail: 'Typer Operator CLI (cli/aagomon.py), super-admin per-tenant module provisioning, and register migration.',
    },
  ];
}

export const HOME_FAQS = [
  {
    category: 'Agent-as-a-Service',
    question: 'Why is Aagomon Agent-as-a-Service (AaaS) instead of traditional hotel SaaS?',
    answer:
      'Old hotel SaaS gives your staff more dashboards and forms to click manually. Aagomon deploys an active digital workforce: a tool-grounded trilingual WhatsApp booking and service agent, an event-driven Agent Ticket Service that auto-dispatches SLA housekeeping and maintenance tickets, and an ACID-safe Core Ledger that reconciles 2-way OTA iCal sync and split Cash/UPI folios automatically.',
  },
  {
    category: 'Agent-as-a-Service',
    question: 'Does the WhatsApp agent ever invent room rates or double-book rooms?',
    answer:
      'No. Every availability check, negotiated rate quote, 15-minute provisional hold, and UPI payment link executes deterministically through Aagomon’s Secure Internal Bridge backed by database unique allocation locks. Language understanding handles Assamese, Hindi, and English while prices and room locks remain 100% deterministic.',
  },
  {
    category: 'Channels & Sync',
    question: 'How do 2-way OTA iCal sync and the Website Connector work?',
    answer:
      'Aagomon publishes tokenized, PII-free .ics availability feeds for OTAs like Booking.com and Airbnb while syncing inbound OTA reservations every 15 minutes as conflict-checked blocks. Your property website can also connect directly via public availability and 15-minute hold endpoints with UPI and WhatsApp confirmation links.',
  },
  {
    category: 'Pricing',
    question: 'How much does deploying Aagomon cost?',
    answer:
      'Indicative pilot-stage plans start at Starter (₹1,499/month or ₹14,999/year for up to 15 rooms) and Standard (₹2,499/month or ₹24,999/year for up to 30 rooms), excluding GST. One-time setup starts at ₹3,000, or ₹5,000–₹8,000 for register migration and extended staff onboarding, always confirmed in writing before onboarding.',
  },
  {
    category: 'Billing & GST',
    question: 'Can we handle non-GST guest houses, optional 2026 GST, and Cash + UPI splits?',
    answer:
      'Yes. Properties default to non-GST mode unless GST is enabled, with authoritative 2026 Indian hotel GST slabs (5% up to ₹7,500/night, 18% above) applied consistently across reception, WhatsApp quotes, and website holds. Multi-room stays support exact-paise Proportional, Equal, and Custom splits across Cash, UPI, and Card.',
  },
  {
    category: 'Access & Security',
    question: 'What devices do staff need and who owns our operational records?',
    answer:
      'Aagomon runs in any modern browser on front-desk laptops, tablets, and staff smartphones (plus an Operator CLI for power admins), with server-enforced roles for Owner, Manager, Reception, Housekeeping, and Accountant. Your property retains full ownership of operational records with export support.',
  },
];
