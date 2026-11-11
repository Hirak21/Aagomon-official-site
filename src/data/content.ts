import type { IconName } from '../components/ui/Icon'

export interface Feature {
  icon: IconName
  title: string
  description: string
  points: string[]
}

export const features: Feature[] = [
  {
    icon: 'calendar',
    title: 'Reservations',
    description:
      'Every booking lands in one inbox, so a double booking becomes something that simply cannot happen.',
    points: ['Unified booking inbox', 'OTA & direct sync', 'Deposit tracking'],
  },
  {
    icon: 'bed',
    title: 'Room Calendar',
    description:
      'One glance tells the whole team what is occupied, reserved or being cleaned — no walking the floor to find out.',
    points: ['Live availability', 'Drag-to-assign', 'Rate plans'],
  },
  {
    icon: 'user',
    title: 'Guest Profiles',
    description:
      'Returning guests feel recognised, because their history and preferences are right there when you need them.',
    points: ['Stay history', 'Preferences', 'ID & documents'],
  },
  {
    icon: 'receipt',
    title: 'Billing',
    description:
      'The bill builds itself as the stay happens, so checkout is calm instead of a last-minute scramble.',
    points: ['Itemised invoices', 'Tax handling', 'Split payments'],
  },
  {
    icon: 'broom',
    title: 'Housekeeping',
    description:
      'Turnover becomes a clear list your team acts on from a phone — nothing slips through the cracks.',
    points: ['Task assignment', 'Status updates', 'Inspection notes'],
  },
  {
    icon: 'chart',
    title: 'Reports',
    description:
      'End the day knowing your occupancy and revenue without building a single spreadsheet.',
    points: ['Occupancy', 'Revenue', 'Export to CSV'],
  },
  {
    icon: 'key',
    title: 'Role Management',
    description:
      'Everyone sees exactly what they need and nothing they don’t — front desk, housekeeping and managers.',
    points: ['Granular roles', 'Invite by email', 'Revoke instantly'],
  },
  {
    icon: 'list',
    title: 'Audit Logs',
    description:
      'If something looks off, you can see who changed what and when — no guessing, no blame games.',
    points: ['Full history', 'Tamper-evident', 'Filtered search'],
  },
  {
    icon: 'message',
    title: 'WhatsApp',
    description:
      'Confirm bookings and answer guests where they already are — no new app for your team to learn.',
    points: ['Booking confirmations', 'Quick replies', 'No new app'],
  },
  {
    icon: 'analytics',
    title: 'Analytics',
    description:
      'A clear daily picture of how the property is doing, with no analytics degree required.',
    points: ['Live dashboard', 'Daily summary', 'Pilot insights'],
  },
]

export interface FlowStep {
  icon: IconName
  title: string
  description: string
}

export const solutionFlow: FlowStep[] = [
  {
    icon: 'calendar',
    title: 'Reservation',
    description: 'A booking arrives from a guest or a channel and lands in one inbox.',
  },
  {
    icon: 'door',
    title: 'Check-in',
    description: 'Pull up the guest, confirm details and hand over the room in moments.',
  },
  {
    icon: 'bed',
    title: 'Room Status',
    description: 'See which rooms are occupied, available or being cleaned, live.',
  },
  {
    icon: 'bell',
    title: 'Guest Services',
    description: 'Log requests, answer on WhatsApp and keep the stay smooth.',
  },
  {
    icon: 'receipt',
    title: 'Billing',
    description: 'Build the bill as the stay happens — no end-of-day scramble.',
  },
  {
    icon: 'user',
    title: 'Checkout',
    description: 'Settle up, email the invoice and free the room for the next arrival.',
  },
  {
    icon: 'broom',
    title: 'Housekeeping',
    description: 'The room is queued for cleaning and inspected before re-listing.',
  },
  {
    icon: 'chart',
    title: 'Reports',
    description: 'The day closes with a clear picture of occupancy and revenue.',
  },
]

export interface ComparisonRow {
  area: string
  traditional: string
  aagomon: string
}

export const comparison: ComparisonRow[] = [
  {
    area: 'Where bookings live',
    traditional: 'Paper register, phone notes, scattered messages',
    aagomon: 'One shared reservation inbox',
  },
  {
    area: 'Knowing room status',
    traditional: 'Walk the floor or ask around',
    aagomon: 'Live room calendar for the whole team',
  },
  {
    area: 'Billing',
    traditional: 'Excel or handwritten at checkout',
    aagomon: 'Itemised bills built as the stay happens',
  },
  {
    area: 'End-of-day report',
    traditional: 'Reconciled by hand, often next morning',
    aagomon: 'Generated automatically at close',
  },
  {
    area: 'Guest history',
    traditional: 'Lost between seasons',
    aagomon: 'A profile that follows the guest',
  },
  {
    area: 'Housekeeping',
    traditional: 'Verbal handovers, missed tasks',
    aagomon: 'Clear tasks with live status',
  },
  {
    area: 'Access for staff',
    traditional: 'Everyone sees everything',
    aagomon: 'Roles matched to each person',
  },
  {
    area: 'Working offline',
    traditional: 'Paper still works, software does not',
    aagomon: 'Core operations keep working without internet',
  },
]
