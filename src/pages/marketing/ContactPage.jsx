import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Loader2, Mail, MapPin, Phone } from 'lucide-react';
import { BorderBeam } from '@/components/magicui/BorderBeam';
import { SpotlightCard } from '@/components/reactbits/SpotlightCard';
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
      // CEO Control Plane lead intake; `api` prefixes `${VITE_BACKEND_URL}/api`.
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
    <div className="animate-fade-up bg-background text-foreground">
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

      {/* Obsidian Header */}
      <section className="aagomon-dusk-atmosphere border-b border-border bg-background">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-gold-strong">
            Contact &amp; Walkthrough
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-[1.06] tracking-[-0.025em] text-foreground sm:text-5xl">
            Book a live demo for your property.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            Tell us a little about your property and we will get back to
            schedule a thirty-minute walkthrough configured on your own room list.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div>
          {sent ? (
            <div
              role="status"
              className="rounded-2xl border border-success/45 bg-success-soft p-7 text-center shadow-raised sm:p-10"
              data-testid="contact-success"
            >
              <CheckCircle2 aria-hidden="true" className="mx-auto h-10 w-10 text-success" />
              <h2 className="mt-4 font-display text-2xl font-semibold text-foreground">
                Enquiry received
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted-foreground">
                Thank you — we have your details and will reach out shortly to
                fix a demo time.
              </p>
              <Button
                type="button"
                variant="outline"
                className="mt-6 min-h-11 border-gold/45 bg-card font-bold text-gold-strong hover:bg-secondary"
                onClick={() => setSent(false)}
              >
                Send another enquiry
              </Button>
            </div>
          ) : (
            <div className="relative overflow-hidden rounded-2xl border border-gold/30 bg-[var(--surface-card,#463A30)] shadow-raised">
              <BorderBeam size={220} duration={11} colorFrom="#F2C97D" colorTo="#8F2418" />
              <form
                onSubmit={submit}
                noValidate
                className="relative z-10 space-y-4 p-6 sm:p-8"
                data-testid="contact-form"
              >
                {failure && (
                  <p role="alert" className="rounded-lg border border-[#E05A4A]/50 bg-brand-soft px-4 py-3 text-sm font-semibold text-alert-ink">
                    {failure}
                  </p>
                )}

                <div>
                  <FieldLabel htmlFor="enquiry-name" required>Your name</FieldLabel>
                  <Input
                    id="enquiry-name"
                    value={form.name}
                    onChange={set('name')}
                    autoComplete="name"
                    aria-invalid={!!errors.name}
                    className="min-h-11 border-input bg-secondary/90 text-base text-foreground placeholder:text-muted-foreground focus-visible:border-gold"
                  />
                  {errors.name && <p role="alert" className="mt-1.5 text-xs font-semibold text-alert-ink">{errors.name}</p>}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <FieldLabel htmlFor="enquiry-phone">Phone</FieldLabel>
                    <Input
                      id="enquiry-phone"
                      type="tel"
                      value={form.phone}
                      onChange={set('phone')}
                      autoComplete="tel"
                      aria-invalid={!!errors.contact}
                      className="min-h-11 border-input bg-secondary/90 text-base text-foreground focus-visible:border-gold"
                    />
                  </div>
                  <div>
                    <FieldLabel htmlFor="enquiry-email">Email</FieldLabel>
                    <Input
                      id="enquiry-email"
                      type="email"
                      value={form.email}
                      onChange={set('email')}
                      autoComplete="email"
                      aria-invalid={!!errors.email}
                      className="min-h-11 border-input bg-secondary/90 text-base text-foreground focus-visible:border-gold"
                    />
                    {errors.email && <p role="alert" className="mt-1.5 text-xs font-semibold text-alert-ink">{errors.email}</p>}
                  </div>
                </div>
                {errors.contact && <p role="alert" className="text-xs font-semibold text-alert-ink">{errors.contact}</p>}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <FieldLabel htmlFor="enquiry-property">Property name</FieldLabel>
                    <Input
                      id="enquiry-property"
                      value={form.property_name}
                      onChange={set('property_name')}
                      autoComplete="organization"
                      className="min-h-11 border-input bg-secondary/90 text-base text-foreground focus-visible:border-gold"
                    />
                  </div>
                  <div>
                    <FieldLabel htmlFor="enquiry-rooms">Number of rooms</FieldLabel>
                    <Input
                      id="enquiry-rooms"
                      type="number"
                      min="0"
                      max="9999"
                      value={form.room_count}
                      onChange={set('room_count')}
                      inputMode="numeric"
                      className="min-h-11 border-input bg-secondary/90 text-base text-foreground focus-visible:border-gold"
                    />
                  </div>
                </div>

                <div>
                  <FieldLabel htmlFor="enquiry-message" required>How can we help?</FieldLabel>
                  <Textarea
                    id="enquiry-message"
                    rows={5}
                    maxLength={2000}
                    value={form.message}
                    onChange={set('message')}
                    aria-invalid={!!errors.message}
                    className="border-input bg-secondary/90 text-base text-foreground focus-visible:border-gold"
                  />
                  {errors.message && <p role="alert" className="mt-1.5 text-xs font-semibold text-alert-ink">{errors.message}</p>}
                </div>

                {/* Honeypot */}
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

                <Button
                  type="submit"
                  disabled={submitting}
                  className="min-h-12 bg-gold px-7 text-sm font-bold text-gold-foreground shadow-raised hover:bg-gold-strong"
                >
                  {submitting ? (
                    <><Loader2 aria-hidden="true" className="mr-2 h-4 w-4 animate-spin" /> Sending…</>
                  ) : (
                    <>Book a Live Demo <ArrowRight aria-hidden="true" className="h-4 w-4" /></>
                  )}
                </Button>
              </form>
            </div>
          )}
        </div>

        <aside className="space-y-4">
          <SpotlightCard theme="dark" spotlightColor="#DBA84B" className="p-6">
            <h2 className="font-display text-lg font-semibold text-foreground">What a demo covers</h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-6 text-muted-foreground">
              <li>Your real room types and numbers, configured live.</li>
              <li>A full arrival → charge → payment → checkout → turnover run.</li>
              <li>Roles for your staff and what each of them can see.</li>
              <li>
                Honest breakdown of live modules vs.{' '}
                <span data-roadmap-status="coming-soon" className="font-mono text-xs font-bold uppercase tracking-[0.06em] text-gold-strong">
                  Coming Soon
                </span>{' '}
                roadmap extensions.
              </li>
            </ul>
          </SpotlightCard>

          <SpotlightCard theme="charcoal" spotlightColor="#DBA84B" className="p-6">
            <h2 className="font-display text-lg font-semibold text-foreground">Built in Guwahati</h2>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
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
          </SpotlightCard>
        </aside>
      </section>
    </div>
  );
}
