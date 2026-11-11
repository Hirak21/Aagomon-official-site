import { useEffect, useRef, useState } from 'react'
import { Icon, type IconName } from '../ui/Icon'
import { useReveal } from '../../lib/useReveal'

type Tab = 'overview' | 'rooms' | 'guests'
type Status = 'occupied' | 'available' | 'cleaning' | 'reserved'

interface Room {
  id: string
  type: string
  status: Status
  guest: string | null
}

const initialRooms: Room[] = [
  { id: '101', type: 'Deluxe', status: 'occupied', guest: 'M. Rao' },
  { id: '102', type: 'Standard', status: 'available', guest: null },
  { id: '103', type: 'Suite', status: 'cleaning', guest: null },
  { id: '104', type: 'Deluxe', status: 'reserved', guest: 'A. Singh' },
  { id: '105', type: 'Standard', status: 'occupied', guest: 'K. Das' },
  { id: '106', type: 'Suite', status: 'available', guest: null },
]

interface Arrival {
  name: string
  room: string
  time: string
  tag: string
}

const initialArrivals: Arrival[] = [
  { name: 'A. Singh', room: '104', time: '14:00', tag: 'Reserved' },
  { name: 'P. Nair', room: '102', time: '15:30', tag: 'New' },
  { name: 'J. Menon', room: '106', time: '18:00', tag: 'New' },
]

const guests = [
  { name: 'M. Rao', stays: 3, note: 'Prefers quiet room' },
  { name: 'K. Das', stays: 1, note: 'Early checkout' },
  { name: 'A. Singh', stays: 2, note: 'Anniversary trip' },
]

const spark = [8, 12, 9, 14, 11, 16, 13, 18, 15, 20, 17, 22]

const statusStyle: Record<Status, string> = {
  occupied: 'bg-brand-50 text-brand-700',
  available: 'bg-emerald-50 text-emerald-700',
  cleaning: 'bg-amber-50 text-amber-700',
  reserved: 'bg-violet-50 text-violet-700',
}
const statusLabel: Record<Status, string> = {
  occupied: 'Occupied',
  available: 'Available',
  cleaning: 'Cleaning',
  reserved: 'Reserved',
}

function Sparkline() {
  const max = Math.max(...spark)
  const min = Math.min(...spark)
  const pts = spark
    .map((v, i) => {
      const x = (i / (spark.length - 1)) * 100
      const y = 28 - ((v - min) / (max - min)) * 24 - 2
      return `${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')
  return (
    <svg viewBox="0 0 100 28" className="h-8 w-full" preserveAspectRatio="none" aria-hidden="true">
      <polyline
        points={pts}
        fill="none"
        stroke="var(--color-brand-500)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

function Stat({
  icon,
  label,
  value,
  sub,
}: {
  icon: IconName
  label: string
  value: string
  sub: string
}) {
  return (
    <div className="rounded-xl border border-line bg-surface p-3">
      <div className="flex items-center gap-2 text-muted">
        <Icon name={icon} size={15} />
        <span className="text-[0.7rem] font-medium uppercase tracking-wide">{label}</span>
      </div>
      <div className="mt-2 text-xl font-bold text-ink tabular-nums">{value}</div>
      <div className="text-[0.7rem] text-muted">{sub}</div>
    </div>
  )
}

interface Toast {
  id: number
  text: string
  tone: 'success' | 'info'
}

export function DashboardCard({
  className = '',
  interactive = false,
}: {
  className?: string
  interactive?: boolean
}) {
  const [tab, setTab] = useState<Tab>('overview')
  const [rooms, setRooms] = useState<Room[]>(initialRooms)
  const [arrivals, setArrivals] = useState<Arrival[]>(initialArrivals)
  const [occupancy, setOccupancy] = useState(11)
  const [revenue, setRevenue] = useState(1240)
  const [toast, setToast] = useState<Toast | null>(null)
  const [flash, setFlash] = useState<string | null>(null)
  const { ref, visible } = useReveal<HTMLDivElement>({ threshold: 0.05 })
  const eventRef = useRef(0)
  const toastTimer = useRef<number | undefined>(undefined)
  const flashTimer = useRef<number | undefined>(undefined)

  // A short, looping script of "real-world" updates. Only runs in the
  // interactive Product Tour instance (not the calm hero mock), when on
  // screen, and only if the visitor has not asked for reduced motion.
  useEffect(() => {
    if (!visible || !interactive) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

    const fire = (id: number) => {
      switch (id % 4) {
        case 0: {
          setRooms((r) =>
            r.map((x) =>
              x.id === '104' ? { ...x, status: 'occupied', guest: 'A. Singh' } : x,
            ),
          )
          setArrivals((a) =>
            a.map((x) => (x.name === 'A. Singh' ? { ...x, tag: 'Checked in' } : x)),
          )
          setOccupancy((o) => Math.min(14, o + 1))
          setFlash('104')
          setToast({ id, text: '✓ Checked in · Room 104', tone: 'success' })
          break
        }
        case 1: {
          setRooms((r) =>
            r.map((x) => (x.id === '103' ? { ...x, status: 'available' } : x)),
          )
          setFlash('103')
          setToast({ id, text: '✓ Room 103 cleaned & ready', tone: 'success' })
          break
        }
        case 2: {
          setRevenue((v) => v + 240)
          setToast({ id, text: 'Payment received · $240', tone: 'info' })
          break
        }
        default: {
          setArrivals((a) => [
            { name: 'New booking', room: '108', time: '16:45', tag: 'New' },
            ...a,
          ])
          setToast({ id, text: 'New booking · Room 108', tone: 'info' })
        }
      }
    }

    const interval = window.setInterval(() => {
      const id = eventRef.current++
      fire(id)
      window.clearTimeout(toastTimer.current)
      window.clearTimeout(flashTimer.current)
      toastTimer.current = window.setTimeout(() => setToast(null), 2600)
      flashTimer.current = window.setTimeout(() => setFlash(null), 600)
    }, 3600)

    return () => {
      window.clearInterval(interval)
      window.clearTimeout(toastTimer.current)
      window.clearTimeout(flashTimer.current)
    }
  }, [visible, interactive])

  const available = rooms.filter((r) => r.status === 'available').length
  const pct = Math.round((occupancy / 14) * 100)
  const tabs: { id: Tab; label: string; icon: IconName }[] = [
    { id: 'overview', label: 'Overview', icon: 'chart' },
    { id: 'rooms', label: 'Rooms', icon: 'bed' },
    { id: 'guests', label: 'Guests', icon: 'user' },
  ]

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden rounded-2xl border border-line bg-surface shadow-float ${className}`}
    >
      {/* toast / live notification (persistent live region) */}
      <div
        aria-live="polite"
        className={`absolute right-3 top-14 z-20 flex items-center gap-2 rounded-full px-3 py-1.5 text-[0.72rem] font-semibold text-white shadow-card transition-opacity duration-300 ${
          toast ? 'opacity-100' : 'pointer-events-none opacity-0'
        } ${toast?.tone === 'success' ? 'bg-emerald-500' : 'bg-brand-500'}`}
      >
        {toast?.tone === 'success' && <Icon name="check" size={13} />}
        {toast?.text}
      </div>

      {/* window chrome */}
      <div className="flex items-center gap-2 border-b border-line bg-canvas-subtle/70 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <div className="ml-3 flex-1">
          <div className="mx-auto flex w-fit items-center gap-2 rounded-md bg-surface px-3 py-1 text-[0.7rem] text-muted">
            <Icon name="lock" size={12} /> app.aagomon.com
          </div>
        </div>
      </div>

      <div className="flex">
        {/* sidebar */}
        <aside className="hidden w-14 flex-col items-center gap-3 border-r border-line bg-canvas-subtle/40 py-4 sm:flex">
          {(['calendar', 'bed', 'receipt', 'broom', 'chart', 'key'] as IconName[]).map(
            (ic, i) => (
              <span
                key={ic}
                className={`grid h-9 w-9 place-items-center rounded-xl ${
                  i === 0 ? 'bg-brand-500 text-white' : 'text-muted'
                }`}
              >
                <Icon name={ic} size={18} />
              </span>
            ),
          )}
        </aside>

        {/* main */}
        <div className="min-w-0 flex-1 p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-bold text-ink">Lakeview Guest House</div>
              <div className="text-[0.72rem] text-muted">Today · 14 rooms</div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[0.7rem] font-semibold text-emerald-700">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
              Live
            </span>
          </div>

          {/* tabs */}
          <div className="mt-4 flex gap-1 rounded-xl bg-canvas-subtle p-1">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                aria-pressed={tab === t.id}
                className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors ${
                  tab === t.id
                    ? 'bg-surface text-ink shadow-soft'
                    : 'text-muted hover:text-ink'
                }`}
              >
                <Icon name={t.icon} size={14} />
                <span className="hidden sm:inline">{t.label}</span>
              </button>
            ))}
          </div>

          {tab === 'overview' && (
            <div
              className={`mt-4 transition-opacity duration-300 ${visible ? 'opacity-100' : 'opacity-90'}`}
            >
              <div className="grid grid-cols-2 gap-2.5">
                <Stat icon="bed" label="Occupancy" value={`${pct}%`} sub={`${occupancy} of 14 rooms`} />
                <Stat icon="door" label="Arrivals" value={String(arrivals.length)} sub="Today" />
                <Stat icon="key" label="Available" value={String(available)} sub="Ready now" />
                <Stat icon="receipt" label="Revenue" value={`$${revenue.toLocaleString()}`} sub="Today" />
              </div>
              <div className="mt-3 rounded-xl border border-line bg-surface p-3">
                <div className="mb-1 flex items-center justify-between text-[0.7rem] text-muted">
                  <span className="font-medium uppercase tracking-wide">Revenue · 12 days</span>
                  <span className="text-emerald-600">+18%</span>
                </div>
                <div className="animate-breathe">
                  <Sparkline />
                </div>
              </div>
              <div className="mt-3">
                <div className="mb-2 text-[0.7rem] font-medium uppercase tracking-wide text-muted">
                  Arrivals today
                </div>
                <ul className="space-y-1.5">
                  {arrivals.map((a) => (
                    <li
                      key={`${a.name}-${a.room}`}
                      className="flex items-center justify-between rounded-lg border border-line bg-surface px-3 py-2 text-xs"
                    >
                      <span className="font-medium text-ink">{a.name}</span>
                      <span className="text-muted">
                        Room {a.room} · {a.time}
                      </span>
                      <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[0.65rem] font-semibold text-brand-700">
                        {a.tag}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {tab === 'rooms' && (
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {rooms.map((r) => (
                <div key={r.id} className="rounded-xl border border-line bg-surface p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-ink">{r.id}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[0.65rem] font-semibold ${statusStyle[r.status]} ${
                        flash === r.id ? 'animate-status-pop' : ''
                      }`}
                    >
                      {statusLabel[r.status]}
                    </span>
                  </div>
                  <div className="mt-1 text-[0.7rem] text-muted">{r.type}</div>
                  <div className="mt-2 truncate text-xs text-ink-soft">
                    {r.guest ?? '—'}
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'guests' && (
            <div className="mt-4 space-y-2">
              {guests.map((g) => (
                <div
                  key={g.name}
                  className="flex items-center gap-3 rounded-xl border border-line bg-surface p-3"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-50 text-sm font-bold text-brand-700">
                    {g.name.charAt(0)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-ink">{g.name}</div>
                    <div className="truncate text-[0.7rem] text-muted">{g.note}</div>
                  </div>
                  <span className="text-[0.7rem] font-semibold text-muted">
                    {g.stays} {g.stays === 1 ? 'stay' : 'stays'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
