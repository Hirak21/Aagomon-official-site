export const HERO_LANGUAGES = [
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
      'Room 101 (Deluxe Twin) is available tomorrow at ₹2,800. Placed a 15-min hold and issued UPI link + Arrival PIN 482910.',
  },
];

export const AUTOPILOT_CHAPTERS = [
  {
    id: 'night',
    time: '11:42 PM',
    tag: 'Midnight Booking · WhatsApp Concierge',
    title: 'Your desk is asleep. Enquiries still convert.',
    summary:
      'A traveler messages in Assamese, Hindi, or English looking for a late check-in room. Aagomon checks real availability, locks a 15-minute provisional hold so nobody double-books, sends an exact UPI payment link, and issues a 6-digit Arrival PIN once paid.',
    proofBadge: 'LIVE · Assamese / Hindi / English + UPI Webhook + Arrival PIN',
    roomHighlight: 'Room 101 · 15m Hold Locked',
    telemetryLine: 'Trilingual availability quoted -> ₹1,400 UPI advance confirmed -> PIN 482910 issued',
    outcomes: [
      'Replies around the clock without waking the night manager',
      'Uses confirmed room availability and property rates only — never guesses',
      'Confirms reservation automatically on signed Razorpay / Cashfree / Meta webhooks',
    ],
  },
  {
    id: 'morning',
    time: '08:30 AM',
    tag: 'Morning Operations · Arrival & OTA Sync',
    title: 'Guests verify in seconds while external calendars stay locked.',
    summary:
      'At breakfast check-in, the receptionist verifies the guest’s 6-digit Arrival PIN, records police-ready masked Aadhaar (last 4 digits) or Voter ID KYC with travel route details, while 2-way Booking.com & Airbnb iCal sync blocks double bookings.',
    proofBadge: 'LIVE · Arrival PIN + Masked KYC + 2-Way OTA iCal',
    roomHighlight: 'Room 201 · PIN 482910 Verified',
    telemetryLine: 'Arrival PIN matched -> Masked last-4 KYC saved -> Outbound .ics calendars updated',
    outcomes: [
      'No unmasked Aadhaar card photos lingering on staff phones',
      'Tokenized Booking.com & Airbnb iCal feeds refresh every 15 minutes',
      'Multi-room stays checked in with agreed per-room tariffs from the start',
    ],
  },
  {
    id: 'afternoon',
    time: '01:15 PM',
    tag: 'Checkout & Turnover · Split Billing & SLA',
    title: 'Checkout triggers housekeeping automatically and settles exact paise.',
    summary:
      'In-stay tea, meals, and laundry land on the guest folio automatically. At checkout, Aagomon splits mixed Cash + UPI payments cleanly with optional 2026 hotel GST, revokes the Arrival PIN, and dispatches a tracked cleaning ticket to housekeeping mobile screens.',
    proofBadge: 'LIVE · Split Billing + Kitchen Folio Orders + Housekeeping SLA',
    roomHighlight: 'Room 103 · TK-103 Dispatched',
    telemetryLine: 'Cash ₹910 + UPI ₹2,310 settled -> PIN revoked -> HOUSEKEEPING_CLEAN SLA active',
    outcomes: [
      'Staggered early checkouts let settled rooms turn over before group departure',
      'Housekeeping completes inspection checklists so rooms flip cleanly to Vacant Ready',
      'Note: Standalone Restaurant POS sits on the planned roadmap; stay Kitchen folio ordering is LIVE',
    ],
  },
  {
    id: 'evening',
    time: '09:00 PM',
    tag: 'Owner Command · Multi-Property Switcher & Audit',
    title: 'Close the day with verified numbers across every active property.',
    summary:
      'Switch cleanly between properties you own from the command header, inspect daily arrivals, collections, and exportable reports, and review every staff action inside an append-only permission-checked audit trail.',
    proofBadge: 'LIVE (Property Switcher & Reports) · Consolidated Portfolio Rollup on Roadmap',
    roomHighlight: 'Owner View · Active Property Audited',
    telemetryLine: 'Daily collections reconciled -> Audit trail exported -> Role boundaries enforced',
    outcomes: [
      'Property switching and strict cross-property data isolation run in production today',
      'Role-scoped views separate Owner, Manager, Reception, Housekeeping, and Accountant',
      'Consolidated cross-property portfolio analytics rollup sits on the planned roadmap',
    ],
  },
];

export const AGENTIC_PILLARS = [
  {
    pillar: 'Workforce 01',
    title: 'Trilingual WhatsApp Booking & Service Concierge',
    tag: 'Assamese · Hindi · English',
    summary:
      'Answers guest enquiries around the clock, queries verified room availability, and closes 15-minute holds with UPI links without staff typing a word.',
    bullets: [
      'Fluent in Assamese (অসমীয়া & Romanized Axomiya), Hindi/Hinglish, and English',
      'Places 15-minute provisional holds and generates exact UPI payment links',
      'Routes in-stay guest complaints straight into tracked maintenance or recovery tickets',
    ],
  },
  {
    pillar: 'Workforce 02',
    title: 'Autonomous Dispatch & Housekeeping SLA Layer',
    tag: 'Auto-Dispatch · Room Sync',
    summary:
      'Turns operational state changes into self-assigning tasks instead of corridor chases and forgotten shift notes.',
    bullets: [
      'Checkout (including staggered single-room exits) spawns tracked cleaning tickets',
      'Completing housekeeping inspection returns rooms to Vacant Ready automatically',
      'Background checks release expired 15-min holds and alert staff on OTA overlaps',
    ],
  },
  {
    pillar: 'Workforce 03',
    title: 'ACID Core Ledger, 2-Way OTA Sync & Operator CLI',
    tag: 'Exact Paise · 2-Way iCal · CLI',
    summary:
      'Backs every autonomous workflow with conflict-free room locks, zero-paisa-loss billing, and strict role controls.',
    bullets: [
      'Negotiated per-room rates, Proportional/Equal Cash+UPI splits & optional 2026 GST',
      'Tokenized 2-way OTA iCal sync (Booking.com / Airbnb) + Website Booking Connector',
      'Masked Police KYC, 6-digit Arrival PINs, Property Switcher, and Operator CLI',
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
    agent: 'folio_math.py + audit_log',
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

export const ECOSYSTEM_LIVE_MODULES = [
  {
    id: 'whatsapp-concierge',
    badge: 'LIVE · GUEST CHANNEL',
    span: 'lg:col-span-7',
    title: 'Trilingual WhatsApp Booking & Service Concierge',
    subtitle: 'Assamese · Hindi / Hinglish · English',
    description:
      'Replies around the clock, queries verified availability and agreed tariffs, holds rooms for 15 minutes, sends UPI deep links, and routes guest complaints into SLA tickets.',
    highlights: ['Assamese Unicode & Romanized', '15-min provisional holds', 'Signed UPI webhooks'],
  },
  {
    id: 'room-board-pins',
    badge: 'LIVE · FRONT DESK & CHECK-IN',
    span: 'lg:col-span-5',
    title: 'Room Board, 6-Digit Arrival PINs & Masked KYC',
    subtitle: 'Mobile Reception Workspace',
    description:
      'Instant check-in via salted 6-digit Arrival PINs, police-aligned last-4 Aadhaar / Voter ID capture, staggered multi-room checkouts, and maintenance blocks.',
    highlights: ['Arrival PIN verification', 'Masked KYC storage', 'Staggered checkouts'],
  },
  {
    id: 'split-billing-gst',
    badge: 'LIVE · FOLIOS & BILLING',
    span: 'lg:col-span-4',
    title: 'Split Billing, Kitchen Folio Orders & 2026 GST',
    subtitle: 'Exact Integer-Paise Math',
    description:
      'Per-room agreed rates, Proportional / Equal / Custom Cash + UPI + Card splits with zero rounding errors, toggleable 5%/18% GST, and in-stay kitchen folio posting.',
    highlights: ['Proportional & Equal splits', 'Toggleable 2026 GST', 'Kitchen & laundry charges'],
  },
  {
    id: 'housekeeping-sla',
    badge: 'LIVE · OPERATIONS',
    span: 'lg:col-span-4',
    title: 'Housekeeping Turnover & SLA Tickets',
    subtitle: 'Auto-Dispatched Checklists',
    description:
      'Room checkouts automatically create tracked HOUSEKEEPING_CLEAN tickets with checklists and inspection transitions right on housekeeping mobile browsers.',
    highlights: ['Checkout auto-dispatch', 'Checklist inspection', 'Maintenance blocks'],
  },
  {
    id: 'channels-cli-switching',
    badge: 'LIVE · CHANNELS & MULTI-PROPERTY',
    span: 'lg:col-span-4',
    title: '2-Way OTA iCal, Website Connector & Property Switcher',
    subtitle: 'CLI + Multi-Property Scoping',
    description:
      'Two-way Booking.com & Airbnb `.ics` sync every 15 minutes, CORS-locked Website Booking Connector, Operator CLI, daily/monthly reports, and active property switching.',
    highlights: ['2-way OTA iCal feeds', 'Property Switcher', 'Operator CLI & audit logs'],
  },
];

export const ECOSYSTEM_COMING_SOON_MODULES = [
  {
    id: 'portfolio-analytics',
    title: 'Cross-Property Portfolio Analytics',
    category: 'Multi-Property Owner Rollup',
    description:
      'Consolidated owner roll-up view across all properties with comparative occupancy, revenue trends, and channel attribution. (Property switching is LIVE today.)',
  },
  {
    id: 'staff-attendance',
    title: 'Staff Attendance',
    category: 'Workforce Ops',
    description: 'Shift-wise digital staff check-in and daily attendance verification.',
  },
  {
    id: 'shift-scheduling',
    title: 'Shift Scheduling',
    category: 'Workforce Ops',
    description: 'Advance morning, evening, and night handover roster planning by role.',
  },
  {
    id: 'payroll',
    title: 'Payroll',
    category: 'Workforce Ops',
    description: 'Monthly staff salary calculation linked directly to verified shifts and attendance.',
  },
  {
    id: 'inventory-linen',
    title: 'Inventory & Linen Tracking',
    category: 'Housekeeping Stock',
    description: 'Room-level linen rotation, toiletries, and housekeeping consumables tracking.',
  },
  {
    id: 'restaurant-pos',
    title: 'Standalone Restaurant POS',
    category: 'Dining & Kitchen',
    description:
      'Table-service KOT and walk-in dining billing beyond today’s live stay-folio Kitchen ordering.',
  },
  {
    id: 'guest-portal',
    title: 'Guest Self-Service Portal',
    category: 'Guest Experience',
    description: 'Browser link for guests to preview their folio and submit service requests directly.',
  },
  {
    id: 'dynamic-pricing',
    title: 'Dynamic Pricing',
    category: 'Revenue Controls',
    description: 'Occupancy- and season-aware rate rules for weekends and peak bookings.',
  },
  {
    id: 'loyalty-program',
    title: 'Loyalty Programme',
    category: 'Direct Retention',
    description: 'Repeat guest credits and direct-stay perks across connected properties.',
  },
  {
    id: 'full-accounting',
    title: 'Full Accounting',
    category: 'Finance Backoffice',
    description: 'Double-entry chart of accounts, vendor ledgers, and accountant close tools.',
  },
  {
    id: 'native-mobile-app',
    title: 'Native Mobile Application',
    category: 'Mobile Companion',
    description: 'Dedicated Android app for owners and housekeeping teams alongside today’s responsive web OS.',
  },
];

export const TRANSFORMATION_PAIRS = [
  {
    before: 'Legacy SaaS: Receptionists reply to WhatsApp manually and check registers',
    after: 'Aagomon: Trilingual agent quotes availability, holds 15 mins, and sends UPI links',
    outcome: '0 manual replies',
    detail: 'Assamese, Hindi, and English guests get verified answers without waiting for front-desk typing.',
  },
  {
    before: 'Legacy SaaS: Staff copy OTA bookings by hand and forward unmasked ID photos',
    after: 'Aagomon: 2-way iCal syncs blocks while Arrival PINs & masked KYC verify guests',
    outcome: 'Conflict-free',
    detail: '6-digit Arrival PINs confirm arrivals while masked last-4 Aadhaar/Voter ID logs replace risky chat forwards.',
  },
  {
    before: 'Legacy SaaS: Managers chase housekeeping by phone and paper kitchen KOT slips',
    after: 'Aagomon: Checkouts auto-dispatch SLA cleaning tickets and Kitchen charges post to folios',
    outcome: 'Auto-dispatch',
    detail: 'Checkouts immediately spawn tracked HOUSEKEEPING_CLEAN tickets so inspected rooms return to sale smoothly.',
  },
  {
    before: 'Legacy SaaS: Accountants reconcile Cash + UPI splits & GST manually in Excel',
    after: 'Aagomon: Integer-paise splits & optional 2026 GST balance automatically',
    outcome: 'Exact paise',
    detail: 'Largest-Remainder allocations keep every split payment accurate to the paisa across room tariffs.',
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
    intent: 'book_hold · Verified Availability Query',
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
    intent: 'ticket_issue · Maintenance Ticket Dispatch',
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
    intent: 'quote_and_pin · Split Billing Ready',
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
    aagomon: 'Conflict-free room locks + 2-way tokenized OTA iCal sync with alerts',
  },
  {
    area: 'Check-in & Police KYC',
    traditional: 'Paper forms and unmasked Aadhaar photos shared over chat',
    aagomon: '6-digit Arrival PIN verification + UIDAI-masked KYC capture',
  },
  {
    area: 'Housekeeping & complaints',
    traditional: 'Verbal corridor updates and missed room-maintenance alerts',
    aagomon: 'Auto-dispatched SLA cleaning & maintenance tickets synced to room readiness',
  },
  {
    area: 'Billing, splits & GST',
    traditional: 'Manual Excel totals for negotiated tariffs & Cash + UPI',
    aagomon: 'Integer-paise Proportional/Equal splits + toggleable 2026 Hotel GST (5% / 18%)',
  },
  {
    area: 'Multi-property & control',
    traditional: 'Separate logins or un-audited manual ledger overrides',
    aagomon: 'Property Switcher, RBAC roles, audit logs, CLI today + Owner Rollup on Roadmap',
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
      'Non-GST default mode with optional 2026 5% / 18% GST toggle',
      'Exact-paise Proportional / Equal Cash, UPI & Card split settlements',
      'Assamese, Hindi & English WhatsApp booking agent placing 15-min holds',
    ],
    focus: 'WhatsApp Agent + KYC + Split Billing',
  },
  {
    id: 'homestays',
    name: 'Homestays & Lodges',
    roomsRange: '2–12 rooms',
    headline: 'Two-way OTA iCal sync and mobile execution without enterprise bloat',
    description:
      'Hosts never sit behind a reception desk all day. Aagomon syncs Booking.com / Airbnb calendars every 15 minutes and captures direct website holds automatically.',
    highlights: [
      'Tokenized outbound .ics feeds (no guest PII leaked) + inbound OTA_BLOCK sync',
      'Embeddable Website Connector returning UPI + WhatsApp confirmation links',
      'Zero booking commission added by Aagomon on direct stays',
    ],
    focus: '2-Way iCal Sync + Website Connector + Mobile Desk',
  },
  {
    id: 'boutique-hotels',
    name: 'Boutique Hotels',
    roomsRange: '12–30 rooms',
    headline: 'Connected coordination between reception, kitchen folio orders, and housekeeping',
    description:
      'Every checkout or guest issue dispatches tracked SLA tickets automatically so rooms pass inspection before resale and stay kitchen orders settle cleanly.',
    highlights: [
      'Automated housekeeping, maintenance & guest-recovery SLA tickets',
      'Staggered single-room checkout for multi-room group stays',
      '6-digit Arrival PIN verification at reception check-in',
    ],
    focus: 'SLA Tickets + Staggered Stays + Arrival PINs',
  },
  {
    id: 'multi-property',
    name: 'Multi-Property Operators',
    roomsRange: '20–50+ rooms',
    headline: 'Property-isolated operations today, portfolio analytics coming next',
    description:
      'Manage sister properties under one account using active property switching, server-enforced roles, and Operator CLI commands—while consolidated multi-property rollups advance on the roadmap.',
    highlights: [
      'LIVE: Active property switcher with strict cross-property isolation & audit trails',
      'LIVE: Owner, Manager, Reception, Housekeeping, and Accountant role controls',
      'COMING SOON: Consolidated multi-property owner analytics roll-up dashboard',
    ],
    focus: 'Property Switcher + RBAC + Roadmap Rollup',
  },
];

export function getCapabilityLedger() {
  return [
    {
      capability: 'Core PMS: Reservations, Arrival PINs & Masked KYC',
      stage: 'live',
      detail: 'Room allocation locks, 6-digit Arrival PINs, and masked last-4 Aadhaar / Voter ID validation.',
    },
    {
      capability: 'Integer-Paise Split Billing, Kitchen Orders & 2026 GST',
      stage: 'live',
      detail: 'Agreed tariffs, Proportional/Equal/Custom splits, stay folio kitchen orders, and toggleable 5%/18% GST.',
    },
    {
      capability: 'Housekeeping Turnover & SLA Ticket Service',
      stage: 'live',
      detail: 'Checkout-triggered cleaning & guest issue tickets synced cleanly with room inspection status.',
    },
    {
      capability: 'Trilingual WhatsApp Agent, 2-Way iCal & Website Connector',
      stage: 'live',
      detail: 'Assamese/Hindi/English 15-min holds with UPI deep links, `.ics` sync, and embeddable hold API.',
    },
    {
      capability: 'Property Switcher, Daily/Monthly Reports & Operator CLI',
      stage: 'live',
      detail: 'Active multi-property switching, exportable property reports, RBAC audit logs, and CLI tools.',
    },
    {
      capability: 'Attendance, Shifts, Payroll, Standalone POS & Portfolio Analytics',
      stage: 'coming_soon',
      detail: 'Upcoming roadmap suite: workforce attendance/payroll, linen inventory, restaurant POS, and portfolio roll-ups.',
    },
  ];
}

export const HOME_FAQS = [
  {
    category: 'Agentic Hospitality OS',
    question: 'Why does Aagomon describe itself as an Autonomous Hospitality OS rather than traditional SaaS?',
    answer:
      'Legacy hotel dashboards require front-desk teams to click every step manually. Aagomon pairs the core ledger (reservations, Arrival PINs, KYC, split folios, reports) with active automation: a trilingual WhatsApp booking concierge, auto-dispatched housekeeping SLA tickets, and 2-way OTA calendar synchronisation.',
  },
  {
    category: 'Agentic Hospitality OS',
    question: 'Does the WhatsApp agent ever invent room rates or double-book rooms?',
    answer:
      'No. Every availability check, room tariff quote, 15-minute provisional hold, and UPI payment link executes deterministically against verified room availability and database allocation locks. Natural-language understanding covers Assamese, Hindi, and English while room state and pricing remain deterministic.',
  },
  {
    category: 'Multi-Property & Roadmap',
    question: 'What multi-property capabilities are LIVE today versus COMING SOON?',
    answer:
      'Property-isolated operations and instant active property switching across sister properties are LIVE in production today, along with per-property daily and monthly reports. Consolidated multi-property owner analytics, along with Staff Attendance, Shift Scheduling, Payroll, Inventory & Linen, and Standalone Restaurant POS, sit on our clearly labeled Coming Soon roadmap.',
  },
  {
    category: 'Channels & Sync',
    question: 'How do 2-way OTA iCal sync and the Website Connector work?',
    answer:
      'Aagomon publishes tokenized, PII-free `.ics` availability feeds for OTAs like Booking.com and Airbnb while syncing inbound OTA bookings every 15 minutes as conflict-checked blocks. Your property website can also connect directly via our origin-locked availability and 15-minute hold connector.',
  },
  {
    category: 'Pricing',
    question: 'How much does deploying Aagomon cost?',
    answer:
      'Indicative pilot plans start at Starter (₹1,499/month or ₹14,999/year for up to 15 rooms) and Standard (₹2,499/month or ₹24,999/year for up to 30 rooms), excluding GST. One-time setup starts at ₹3,000, or ₹5,000–₹8,000 for register migration and extended staff onboarding, always confirmed in writing upfront.',
  },
  {
    category: 'Access & Security',
    question: 'What devices do staff need and who owns our operational records?',
    answer:
      'Aagomon runs in any modern mobile or desktop browser (plus an Operator CLI for technical operators), with server-enforced roles for Owner, Manager, Reception, Housekeeping, and Accountant. Your property retains full ownership of operational records with export support.',
  },
];
