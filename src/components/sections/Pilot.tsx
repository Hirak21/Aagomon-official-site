import {
  useState,
  useRef,
  type FormEvent,
  type ChangeEvent,
  type ReactNode,
} from 'react'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { siteConfig } from '../../lib/site'

const propertyTypes = [
  'Guest house',
  'Homestay',
  'Boutique hotel',
  'Small hotel',
  'Resort',
  'Other',
]

const ENDPOINT = '/api/pilot'

type Status = 'idle' | 'submitting' | 'success' | 'error'

interface FormState {
  name: string
  property: string
  type: string
  rooms: string
  email: string
  message: string
  company: string
}

type FormErrors = Partial<Record<keyof FormState, string>>

const initial: FormState = {
  name: '',
  property: '',
  type: '',
  rooms: '',
  email: '',
  message: '',
  company: '',
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {}
  if (!values.name.trim()) {
    errors.name = 'Add your name so we know who to reply to.'
  }
  if (!values.property.trim()) {
    errors.property = 'Tell us your property name.'
  }
  if (!values.email.trim()) {
    errors.email = 'We need an email address to reach you.'
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = 'That email looks off — check the format.'
  }
  return errors
}

export function Pilot() {
  const [form, setForm] = useState<FormState>(initial)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [serverError, setServerError] = useState('')
  const successRef = useRef<HTMLHeadingElement>(null)
  const liveRef = useRef<HTMLDivElement>(null)

  const update =
    (key: keyof FormState) =>
    (
      e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
    ) => {
      setForm((f) => ({ ...f, [key]: e.target.value }))
      if (errors[key]) {
        setErrors((prev) => {
          const next = { ...prev }
          delete next[key]
          return next
        })
      }
    }

  const firstErrorKey = (errs: FormErrors): keyof FormState | null => {
    for (const k of ['name', 'property', 'email'] as const) {
      if (errs[k]) return k
    }
    return null
  }

  const reset = () => {
    setForm(initial)
    setErrors({})
    setStatus('idle')
    setServerError('')
    requestAnimationFrame(() => document.getElementById('pf-name')?.focus())
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const errs = validate(form)
    setErrors(errs)
    const first = firstErrorKey(errs)
    if (first) {
      document.getElementById(`pf-${first}`)?.focus()
      return
    }

    setStatus('submitting')
    setServerError('')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          property: form.property.trim(),
          type: form.type || undefined,
          rooms: form.rooms || undefined,
          email: form.email.trim(),
          message: form.message.trim(),
          company: form.company,
        }),
      })
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean
        error?: string
        fields?: FormErrors
      }

      if (res.ok && data.ok) {
        setStatus('success')
        requestAnimationFrame(() => successRef.current?.focus())
        return
      }

      if (res.status === 400 && data.fields) {
        setErrors(data.fields)
        const fk = (['name', 'property', 'email'] as const).find(
          (k) => data.fields?.[k],
        )
        if (fk) document.getElementById(`pf-${fk}`)?.focus()
        setStatus('idle')
        return
      }

      setServerError(
        data.error || 'Something went wrong. Please try again in a moment.',
      )
      setStatus('error')
    } catch {
      setServerError(
        'We could not reach the server. Please check your connection and try again.',
      )
      setStatus('error')
    }
  }

  const submitting = status === 'submitting'

  return (
    <section
      id="pilot"
      className="relative scroll-mt-24 overflow-hidden bg-canvas-subtle/60 py-20 lg:py-28"
    >
      <div className="container-page">
        <SectionHeading
          eyebrow="Pilot Program"
          title="Request a demo or join the pilot"
          description="See Aagomon on your property, or join a small group of pioneers shaping it. Tell us how you run today and we will reach out personally."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <div className="rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-8">
              {status === 'success' ? (
                <div className="flex flex-col items-center gap-3 py-10 text-center">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-emerald-50 text-emerald-600">
                    <Icon name="check-circle" size={30} />
                  </span>
                  <h3
                    ref={successRef}
                    tabIndex={-1}
                    className="text-xl font-bold text-ink outline-none"
                  >
                    Thank you, {form.name.split(' ')[0] || 'friend'}.
                  </h3>
                  <p className="max-w-md text-sm leading-relaxed text-muted">
                    Your request is with us. We will reach out at{' '}
                    <span className="font-semibold text-ink">
                      {form.email || 'your email'}
                    </span>{' '}
                    soon. If anything urgent comes up, just email us directly.
                  </p>
                  <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      icon="arrow-right"
                      onClick={reset}
                    >
                      Submit another request
                    </Button>
                    <Button to={`mailto:${siteConfig.email}`} external variant="ghost" icon="mail">
                      Email the team
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {/* Server / network status, announced politely to AT. */}
                  <div
                    ref={liveRef}
                    aria-live="polite"
                    className="sr-only"
                  >
                    {submitting
                      ? 'Sending your request…'
                      : status === 'error'
                        ? serverError
                        : ''}
                  </div>

                  {status === 'error' && serverError && (
                    <p
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
                    >
                      {serverError}
                    </p>
                  )}

                  {Object.keys(errors).length > 0 && (
                    <p
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
                    >
                      Please fix the {Object.keys(errors).length} highlighted
                      field{Object.keys(errors).length > 1 ? 's' : ''} below.
                    </p>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Your name" id="pf-name" error={errors.name} required>
                      <input
                        id="pf-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={form.name}
                        onChange={update('name')}
                        placeholder="Priya Nair…"
                        aria-invalid={errors.name ? true : undefined}
                        aria-describedby={errors.name ? 'pf-name-error' : undefined}
                        className={fieldCls(errors.name)}
                      />
                    </Field>
                    <Field label="Property name" id="pf-property" error={errors.property} required>
                      <input
                        id="pf-property"
                        name="organization"
                        type="text"
                        autoComplete="organization"
                        required
                        value={form.property}
                        onChange={update('property')}
                        placeholder="Lakeview Guest House…"
                        aria-invalid={errors.property ? true : undefined}
                        aria-describedby={errors.property ? 'pf-property-error' : undefined}
                        className={fieldCls(errors.property)}
                      />
                    </Field>
                    <Field label="Property type" id="pf-type">
                      <select
                        id="pf-type"
                        name="property-type"
                        value={form.type}
                        onChange={update('type')}
                        className={inputCls}
                      >
                        <option value="">Select…</option>
                        {propertyTypes.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Rooms" id="pf-rooms">
                      <input
                        id="pf-rooms"
                        name="rooms"
                        type="number"
                        min={1}
                        inputMode="numeric"
                        value={form.rooms}
                        onChange={update('rooms')}
                        placeholder="12…"
                        className={inputCls}
                      />
                    </Field>
                  </div>
                  <Field label="Email" id="pf-email" error={errors.email} required>
                    <input
                      id="pf-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      spellCheck={false}
                      value={form.email}
                      onChange={update('email')}
                      placeholder="you@example.com…"
                      aria-invalid={errors.email ? true : undefined}
                      aria-describedby={errors.email ? 'pf-email-error' : undefined}
                      className={fieldCls(errors.email)}
                    />
                  </Field>
                  <Field label="Anything we should know?" id="pf-message">
                    <textarea
                      id="pf-message"
                      name="message"
                      rows={3}
                      value={form.message}
                      onChange={update('message')}
                      placeholder="How you run today, what is painful, what you hope for…"
                      className={inputCls}
                    />
                  </Field>

                  {/* Honeypot — hidden from real visitors, traps bots. */}
                  <div
                    aria-hidden="true"
                    className="absolute left-[-9999px] h-0 w-0 overflow-hidden"
                  >
                    <label htmlFor="pf-company">Leave this field empty</label>
                    <input
                      id="pf-company"
                      name="company"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.company}
                      onChange={update('company')}
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <Button
                      type="submit"
                      size="lg"
                      iconRight={submitting ? undefined : 'arrow-right'}
                      disabled={submitting}
                      aria-busy={submitting}
                    >
                      {submitting ? (
                        <>
                          <span
                            aria-hidden="true"
                            className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                          />
                          Sending…
                        </>
                      ) : (
                        'Request a demo'
                      )}
                    </Button>
                    <span className="text-xs text-muted">
                      Free during the pilot · no card required.
                    </span>
                  </div>
                </form>
              )}
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div
              id="contact"
              className="scroll-mt-24 space-y-4 lg:sticky lg:top-24 lg:self-start"
            >
              <div className="rounded-2xl border border-line bg-surface p-6">
                <h3 className="text-sm font-semibold text-ink">
                  Talk to a human
                </h3>
                <ul className="mt-4 space-y-3 text-sm">
                  <li>
                    <a
                      href="mailto:hello@aagomon.com"
                      className="flex items-center gap-3 text-muted transition-colors hover:text-ink"
                    >
                      <Icon name="mail" size={18} className="text-brand-600" />
                      hello@aagomon.com
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://twitter.com/aagomon"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3 text-muted transition-colors hover:text-ink"
                    >
                      <Icon name="twitter" size={18} className="text-brand-600" />
                      @aagomon
                    </a>
                  </li>
                  <li className="flex items-center gap-3 text-muted">
                    <Icon name="map-pin" size={18} className="text-brand-600" />
                    Remote-first · working with properties everywhere
                  </li>
                </ul>
              </div>
              <div className="rounded-2xl border border-line bg-brand-50/60 p-6">
                <div className="flex items-start gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-500 text-white">
                    <Icon name="sparkles" size={18} />
                  </span>
                  <p className="text-sm leading-relaxed text-ink-soft">
                    Aagomon is a pilot-stage product. We would rather be honest
                    about what exists today than promise what does not. Your
                    feedback shapes what we build next.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

const inputCls =
  'w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 outline-none transition-colors focus:border-brand-400 focus:ring-2 focus:ring-brand-100'

const fieldCls = (error?: string) =>
  `${inputCls} ${
    error
      ? 'border-red-400 focus:border-red-400 focus:ring-2 focus:ring-red-100'
      : ''
  }`

function Field({
  label,
  id,
  error,
  required,
  children,
}: {
  label: string
  id?: string
  error?: string
  required?: boolean
  children: ReactNode
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-xs font-semibold text-ink-soft"
      >
        {label}
        {required && <span className="text-brand-500"> *</span>}
      </label>
      {children}
      {error && (
        <p
          id={id ? `${id}-error` : undefined}
          className="mt-1.5 text-[0.72rem] font-medium text-red-600"
        >
          {error}
        </p>
      )}
    </div>
  )
}
