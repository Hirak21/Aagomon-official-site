import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Loader2, Mail, MapPin, Phone } from 'lucide-react';
import { api, errMsg } from '@/lib/api';
import { SeoHead } from '@/components/seo/SeoHead';
import { breadcrumbJsonLd, webPageJsonLd } from '@/lib/seo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { FieldLabel } from '@/components/common';

const EMPTY = {
  name: '', phone: '', email: '', property_name: '',
  room_count: '', message: '', website: '', // `website` is the honeypot
};

const looksLikeEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());

export default function ContactPage() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [failure, setFailure] = useState('');

  const set = (key) => (event) => {
    setForm((current) => ({ ...current, [key]: event.target.value }));
    setErrors((current) => ({ ...current, [key]: '' }));
    setFailure('');
  };

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Please tell us your name.';
    if (!form.phone.trim() && !form.email.trim()) {
      next.contact = 'Leave a phone number or an email so we can reach you.';
    } else if (form.email.trim() && !looksLikeEmail(form.email)) {
      next.email = 'That email address does not look right.';
    }
    if (form.message.trim().length < 10) {
      next.message = 'A sentence or two about your property helps us prepare.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setFailure('');
    try {
      // CEO Control Plane lead intake; `api` already prefixes `${VITE_BACKEND_URL}/api`.
      await api.post('/v1/public/marketing/inquiries', {
        owner_name: form.name.trim(),
        phone: form.phone.trim() || undefined,
        email: form.email.trim() || undefined,
        property_name: form.property_name.trim() || undefined,
        room_count: form.room_count.trim() ? Number(form.room_count) : undefined,
        notes: form.message.trim(),
        source: 'OFFICIAL_WEBSITE',
      });
      setSent(true);
      setForm(EMPTY);
    } catch (error) {
      setFailure(errMsg(error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="animate-fade-up">
      <SeoHead
        title="Book a Live Demo | Aagomon Hospitality OS"
        description="Schedule a thirty-minute walkthrough configured around your hotel, guest house, or homestay room list with Nilachal Tech Solutions in Guwahati."
        path="/contact"
        jsonLd={[
          webPageJsonLd({
            type: 'ContactPage',
            name: 'Book an Aagomon Live Demo',
            description: 'Request a tailored demo of Aagomon Hospitality Operations System.',
            path: '/contact',
          }),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
        ]}
      />

      <section className="border-b border-border/80">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-gold-strong">
            Contact
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-[1.08] tracking-[-0.02em] text-primary sm:text-4xl lg:text-5xl">
            Book a live demo for your property.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            Tell us a little about your property and we will get back to
            schedule a thirty-minute walkthrough on your own room list.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div>
          {sent ? (
            <div
              role="status"
              className="rounded-2xl border border-success/50 bg-success-soft p-6 text-center shadow-card sm:p-8"
              data-testid="contact-success"
            >
              <CheckCircle2 aria-hidden="true" className="mx-auto h-10 w-10 text-success" />
              <h2 className="mt-4 font-display text-2xl font-semibold text-primary">
                Enquiry received
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted-foreground">
                Thank you — we have your details and will reach out shortly to
                fix a demo time.
              </p>
              <Button
                type="button"
                variant="outline"
                className="mt-6 min-h-11 border-gold-strong bg-card font-bold text-primary hover:bg-gold-soft"
                onClick={() => setSent(false)}
              >
                Send another enquiry
              </Button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8" data-testid="contact-form">
              {failure && (
                <p role="alert" className="rounded-lg border border-destructive/50 bg-destructive/10 px-4 py-3 text-sm font-semibold text-destructive">
                  {failure}
                </p>
              )}

              <div>
                <FieldLabel htmlFor="enquiry-name" required>Your name</FieldLabel>
                <Input id="enquiry-name" value={form.name} onChange={set('name')} autoComplete="name" aria-invalid={!!errors.name} className="min-h-11" />
                {errors.name && <p role="alert" className="mt-1.5 text-xs font-semibold text-destructive">{errors.name}</p>}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <FieldLabel htmlFor="enquiry-phone">Phone</FieldLabel>
                  <Input id="enquiry-phone" type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" aria-invalid={!!errors.contact} className="min-h-11" />
                </div>
                <div>
                  <FieldLabel htmlFor="enquiry-email">Email</FieldLabel>
                  <Input id="enquiry-email" type="email" value={form.email} onChange={set('email')} autoComplete="email" aria-invalid={!!errors.email} className="min-h-11" />
                  {errors.email && <p role="alert" className="mt-1.5 text-xs font-semibold text-destructive">{errors.email}</p>}
                </div>
              </div>
              {errors.contact && <p role="alert" className="text-xs font-semibold text-destructive">{errors.contact}</p>}

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <FieldLabel htmlFor="enquiry-property">Property name</FieldLabel>
                  <Input id="enquiry-property" value={form.property_name} onChange={set('property_name')} autoComplete="organization" className="min-h-11" />
                </div>
                <div>
                  <FieldLabel htmlFor="enquiry-rooms">Number of rooms</FieldLabel>
                  <Input id="enquiry-rooms" type="number" min="0" max="9999" value={form.room_count} onChange={set('room_count')} inputMode="numeric" className="min-h-11" />
                </div>
              </div>

              <div>
                <FieldLabel htmlFor="enquiry-message" required>How can we help?</FieldLabel>
                <Textarea id="enquiry-message" rows={5} maxLength={2000} value={form.message} onChange={set('message')} aria-invalid={!!errors.message} />
                {errors.message && <p role="alert" className="mt-1.5 text-xs font-semibold text-destructive">{errors.message}</p>}
              </div>

              {/* Honeypot — visually hidden from people, tempting to bots.
                  Kept for the markup/tests; not submitted, because the lead
                  intake schema has no `website` field. */}
              <div aria-hidden="true" className="absolute left-[-9999px] top-[-9999px] h-px w-px overflow-hidden">
                <label htmlFor="enquiry-website">Website</label>
                <input
                  id="enquiry-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={set('website')}
                />
              </div>

              <Button type="submit" disabled={submitting} className="min-h-12 px-6 text-sm font-bold shadow-raised">
                {submitting ? (
                  <><Loader2 aria-hidden="true" className="mr-2 h-4 w-4 animate-spin" /> Sending…</>
                ) : (
                  <>Book a Live Demo <ArrowRight aria-hidden="true" /></>
                )}
              </Button>
            </form>
          )}
        </div>

        <aside className="space-y-4">
          <div className="rounded-xl border border-border bg-card p-5 shadow-card">
            <h2 className="text-sm font-extrabold text-foreground">What a demo covers</h2>
            <ul className="mt-3 space-y-2.5 text-sm leading-6 text-muted-foreground">
              <li>Your real room types and numbers, configured live.</li>
              <li>A full arrival → charge → payment → checkout → turnover run.</li>
              <li>Roles for your staff and what each of them can see.</li>
              <li>Honest answers on what the pilot does and does not include.</li>
            </ul>
          </div>
          <div className="rounded-xl border border-border bg-card p-5 shadow-card">
            <h2 className="text-sm font-extrabold text-foreground">Built in Guwahati</h2>
            <ul className="mt-3 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2.5">
                <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gold-strong" />
                Nilachal Tech Solutions, Guwahati, Assam
              </li>
              <li className="flex items-start gap-2.5">
                <Mail aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gold-strong" />
                <Link to="/privacy" className="inline-flex min-h-11 items-center font-semibold text-foreground hover:text-gold-strong">
                  Read how we handle your data
                </Link>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gold-strong" />
                Contact details are shared when we reply to your enquiry.
              </li>
            </ul>
          </div>
        </aside>
      </section>
    </div>
  );
}
