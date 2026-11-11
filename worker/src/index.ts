import { Hono } from 'hono'
import { cors } from 'hono/cors'

type Bindings = {
  DB: D1Database
  RESEND_API_KEY: string
  NOTIFY_EMAIL: string
  ALLOWED_ORIGIN: string
}

interface Submission {
  name?: unknown
  property?: unknown
  type?: unknown
  rooms?: unknown
  email?: unknown
  message?: unknown
  company?: unknown
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const ALLOWED_TYPES = new Set([
  'Guest house',
  'Homestay',
  'Boutique hotel',
  'Small hotel',
  'Resort',
  'Other',
])

const app = new Hono<{ Bindings: Bindings }>()

app.use(
  '/api/*',
  cors({
    origin: (origin, c) => {
      if (!origin) return ''
      const allowed = c.env.ALLOWED_ORIGIN
      if (allowed && origin === allowed) return origin
      // Permit local dev origins (Vite + wrangler dev).
      if (/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) return origin
      return allowed || ''
    },
    allowMethods: ['POST', 'OPTIONS'],
    allowHeaders: ['Content-Type'],
    maxAge: 600,
  }),
)

app.get('/api/health', (c) => c.json({ ok: true }))

app.post('/api/pilot', async (c) => {
  let payload: Partial<Submission>
  try {
    payload = await c.req.json()
  } catch {
    return c.json({ ok: false, error: 'Invalid request body.' }, 400)
  }

  // Honeypot — a bot fills the hidden field. Silently accept, store nothing,
  // notify nobody. Real visitors never see or touch it.
  if (typeof payload.company === 'string' && payload.company.trim() !== '') {
    return c.json({ ok: true })
  }

  const name = typeof payload.name === 'string' ? payload.name.trim() : ''
  const property = typeof payload.property === 'string' ? payload.property.trim() : ''
  const email = typeof payload.email === 'string' ? payload.email.trim() : ''
  const message =
    typeof payload.message === 'string' ? payload.message.trim().slice(0, 5000) : ''
  const type =
    typeof payload.type === 'string' && ALLOWED_TYPES.has(payload.type)
      ? payload.type
      : undefined

  let rooms: number | undefined
  if (payload.rooms !== undefined && payload.rooms !== null && payload.rooms !== '') {
    const n = Number(payload.rooms)
    if (Number.isFinite(n) && n >= 1 && n <= 100000) rooms = Math.floor(n)
  }

  const fields: Record<string, string> = {}
  if (name.length < 2) fields.name = 'Please add your name.'
  if (property.length < 2) fields.property = 'Please add your property name.'
  if (!email) fields.email = 'An email is required.'
  else if (!EMAIL_RE.test(email)) fields.email = 'That email address looks invalid.'

  if (Object.keys(fields).length > 0) {
    return c.json(
      { ok: false, error: 'Please correct the highlighted fields.', fields },
      400,
    )
  }

  const ip =
    c.req.header('CF-Connecting-IP') ||
    c.req.header('X-Forwarded-For') ||
    'unknown'

  // Lightweight rate limit: 5 submissions per IP per 10 minutes.
  try {
    const row = await c.env.DB.prepare(
      `SELECT COUNT(*) AS c FROM submissions
       WHERE ip = ? AND created_at > datetime('now', '-10 minutes')`,
    )
      .bind(ip)
      .first<{ c: number }>()
    if (row && row.c >= 5) {
      return c.json(
        { ok: false, error: 'Too many requests. Please try again shortly.' },
        429,
      )
    }
  } catch (e) {
    console.error('Rate-limit check failed', e)
  }

  const id = crypto.randomUUID()
  const createdAt = new Date().toISOString()

  try {
    await c.env.DB.prepare(
      `INSERT INTO submissions
        (id, name, property, type, rooms, email, message, ip, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
      .bind(
        id,
        name,
        property,
        type ?? null,
        rooms ?? null,
        email,
        message || null,
        ip,
        createdAt,
      )
      .run()
  } catch (e) {
    console.error('DB insert failed', e)
    return c.json(
      { ok: false, error: 'Could not save your request. Please try again.' },
      500,
    )
  }

  // Notify the founder — best effort. The lead is already stored, so an email
  // failure must never lose the request.
  try {
    await notifyFounder(c.env, { name, property, type, rooms, email, message })
  } catch (e) {
    console.error('Founder notification failed', e)
  }

  return c.json({ ok: true })
})

async function notifyFounder(
  env: Bindings,
  data: {
    name: string
    property: string
    type?: string
    rooms?: number
    email: string
    message: string
  },
): Promise<void> {
  const text =
    `New Aagomon pilot request\n\n` +
    `Name: ${data.name}\n` +
    `Property: ${data.property}\n` +
    `Type: ${data.type || '—'}\n` +
    `Rooms: ${data.rooms ?? '—'}\n` +
    `Email: ${data.email}\n` +
    `Message:\n${data.message || '—'}\n`

  const html =
    `<h2>New Aagomon pilot request</h2>` +
    `<p><strong>Name:</strong> ${esc(data.name)}<br>` +
    `<strong>Property:</strong> ${esc(data.property)}<br>` +
    `<strong>Type:</strong> ${esc(data.type || '—')}<br>` +
    `<strong>Rooms:</strong> ${data.rooms ?? '—'}<br>` +
    `<strong>Email:</strong> <a href="mailto:${esc(data.email)}">${esc(data.email)}</a></p>` +
    `<p><strong>Message:</strong></p><pre>${esc(data.message || '—')}</pre>`

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'Aagomon <pilot@aagomon.com>',
      to: [env.NOTIFY_EMAIL],
      reply_to: [data.email],
      subject: `New pilot request — ${data.property}`,
      text,
      html,
    }),
  })

  if (!res.ok) {
    const body = await res.text().catch(() => '')
    throw new Error(`Resend ${res.status}: ${body}`)
  }
}

function esc(s: string): string {
  return s.replace(
    /[&<>"']/g,
    (ch) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[ch] as string,
  )
}

export default app
