import { SeoHead } from '@/components/seo/SeoHead';
import { breadcrumbJsonLd, webPageJsonLd } from '@/lib/seo';

// Privacy and terms for the public site. Authentic pilot-stage wording: no
// claims of certifications or compliance programmes that do not exist.

const PRIVACY = {
  title: 'Privacy Policy',
  path: '/privacy',
  updated: 'Last updated: November 2026',
  intro:
    'This policy explains what Nilachal Tech Solutions (NTS), Guwahati, Assam collects through the Aagomon website and hospitality operations system, and why.',
  sections: [
    {
      h: 'What we collect',
      p: [
        'Website: when you submit a demo enquiry, we store the details you enter — your name, phone or email, property name, room count and message — so we can respond to you.',
        'Application: properties using Aagomon store operational records such as reservations, stays, folios, payments, housekeeping tasks and staff activity logs. These belong to the property, not to NTS, and are administered by the property owner.',
      ],
    },
    {
      h: 'How it is used',
      p: [
        'Enquiry details are used only to contact you about Aagomon. Operational records are used to run the property’s own operations, reporting and audit history as configured by the property owner.',
        'We do not sell personal data, and we do not use guest details for marketing.',
      ],
    },
    {
      h: 'Who can see it',
      p: [
        'Inside Aagomon, access is controlled by role: staff see only what their role permits, and property records are isolated between properties. Activity within the application is logged for accountability.',
      ],
    },
    {
      h: 'Retention and deletion',
      p: [
        'Operational and financial records are retained for as long as the property needs them for accounting and audit purposes; completed stays and payments are not silently deleted.',
        'Demo enquiries are kept only for follow-up. You can ask us to delete them at any time using the contact form.',
      ],
    },
    {
      h: 'Cookies',
      p: [
        'The website itself does not use tracking cookies. The application uses a session cookie to keep you signed in and a security token to protect submissions.',
      ],
    },
    {
      h: 'Your questions',
      p: [
        'For any privacy question, use the contact page. We are a small team based in Guwahati and respond directly.',
      ],
    },
  ],
};

const TERMS = {
  title: 'Terms of Service',
  path: '/terms',
  updated: 'Last updated: November 2026',
  intro:
    'These terms cover your use of the Aagomon website and, where you are a customer, the Aagomon hospitality operations system operated by Nilachal Tech Solutions (NTS), Guwahati, Assam.',
  sections: [
    {
      h: 'The service',
      p: [
        'Aagomon is a hospitality operations system for independent hotels, guest houses, lodges and homestays of roughly 5–40 rooms. It covers reservations, check-in, room status, guest services, billing, checkout, housekeeping, reporting and staff accountability.',
        'The property name, pricing and setup figures shown during the pilot are indicative and are confirmed in writing before a property is onboarded.',
      ],
    },
    {
      h: 'Pilot terms',
      p: [
        'Properties joining the pilot run Aagomon for an agreed period alongside their existing register. During the pilot, pricing and scope may be adjusted as real operational needs are understood; any change is agreed with the owner before it takes effect.',
      ],
    },
    {
      h: 'Your account',
      p: [
        'Each staff member uses an individual account and is responsible for keeping their credentials confidential.',
        'The property owner is responsible for assigning appropriate roles and for the accuracy of records entered by their staff.',
      ],
    },
    {
      h: 'Your data',
      p: [
        'Operational records entered into Aagomon remain the property’s data. NTS processes it only to operate and support the service, and does not sell it.',
        'Backups and exports are provided so a property is never locked in.',
      ],
    },
    {
      h: 'Billing and tax',
      p: [
        'Subscription billing inside the application is not enabled during the pilot. Commercial terms for continued use are agreed separately.',
        'Aagomon does not claim GST compliance; invoice format and tax behaviour must be reviewed with your accountant.',
      ],
    },
    {
      h: 'Availability and support',
      p: [
        'We aim to keep the service reliable and respond to operational issues promptly, but no service can be guaranteed uninterrupted. Reported faults are handled in good faith by the NTS team.',
      ],
    },
    {
      h: 'Limitation',
      p: [
        'Aagomon is an operational tool. The property remains responsible for its own guest commitments, statutory records and financial filings. To the extent permitted by law, NTS’s liability for claims arising from use of the service is limited to the fees paid for the pilot period.',
      ],
    },
    {
      h: 'Changes',
      p: [
        'We may update these terms as the product matures. Material changes will be communicated to property owners before they take effect. Continued use after that point constitutes acceptance.',
      ],
    },
  ],
};

const CONTENT = { privacy: PRIVACY, terms: TERMS };

export default function LegalPage({ kind = 'privacy' }) {
  const doc = CONTENT[kind] || PRIVACY;

  return (
    <div className="animate-fade-up bg-background text-foreground">
      <SeoHead
        title={`${doc.title} | Aagomon Hospitality OS`}
        description={doc.intro}
        path={doc.path}
        jsonLd={[
          webPageJsonLd({
            name: `Aagomon ${doc.title}`,
            description: doc.intro,
            path: doc.path,
          }),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: doc.title, path: doc.path },
          ]),
        ]}
      />

      <section className="aagomon-dusk-atmosphere border-b border-border bg-background">
        <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-gold-strong">
            Legal
          </p>
          <h1 className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.025em] text-foreground sm:text-5xl">
            {doc.title}
          </h1>
          <p className="mt-3 text-sm font-semibold text-gold-strong">{doc.updated}</p>
          <p className="mt-5 text-base leading-7 text-muted-foreground">{doc.intro}</p>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="divide-y divide-border rounded-2xl border border-border bg-[var(--surface-card,#463A30)] p-6 shadow-card sm:p-10">
          {doc.sections.map((section, index) => (
            <section key={section.h} className="py-6 first:pt-0 last:pb-0">
              <h2 className="font-display text-lg font-semibold text-foreground sm:text-xl">
                {index + 1}. {section.h}
              </h2>
              {section.p.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
      </article>
    </div>
  );
}
