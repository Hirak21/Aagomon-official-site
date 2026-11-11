export interface LegalSection {
  heading: string
  body: string[]
}

export interface LegalDoc {
  slug: string
  title: string
  updated: string
  summary: string
  sections: LegalSection[]
}

export const legalDocs: LegalDoc[] = [
  {
    slug: 'privacy',
    title: 'Privacy Policy',
    updated: '2025-06-01',
    summary:
      'How Aagomon handles personal data — both yours as a visitor and the guest data you store in the product.',
    sections: [
      {
        heading: 'Overview',
        body: [
          'This policy explains what personal data Aagomon collects, why, and the choices you have. Aagomon is a pilot-stage product, so some practices are still being finalised; where that is the case we say so plainly.',
          'We act as a controller for data about our own website visitors and as a processor (or joint controller) for guest data that properties store in Aagomon, depending on the arrangement.',
        ],
      },
      {
        heading: 'Data we collect from visitors',
        body: [
          'When you browse this site we may collect standard technical logs such as IP address, browser type and pages viewed, used only to operate and improve the site.',
          'If you request pilot access or contact us, we collect the details you provide — your name, email, property information and any message — so we can respond.',
        ],
      },
      {
        heading: 'Data you store in Aagomon',
        body: [
          'Guest records, bookings and related information belong to your property. You decide what to collect and remain responsible for having a lawful basis to process it.',
          'We process that data only to provide the service, to keep it secure, and to support you when you ask. We do not sell it and we do not use it for advertising.',
        ],
      },
      {
        heading: 'Your rights',
        body: [
          'You can request access to, correction of, or deletion of your personal data, and you can ask us to export data you have stored. Contact hello@aagomon.com.',
          'Where we act as a processor for your guests, we act on your instructions; direct requests from guests should be directed to the property, which can then ask us to assist.',
        ],
      },
      {
        heading: 'Retention',
        body: [
          'We keep account data while your account is active and for a limited period afterwards to meet legal and operational needs. You can request earlier deletion.',
        ],
      },
      {
        heading: 'Contact',
        body: [
          'Questions about this policy can be sent to hello@aagomon.com.',
        ],
      },
    ],
  },
  {
    slug: 'terms',
    title: 'Terms of Service',
    updated: '2025-06-01',
    summary:
      'The basic terms that apply when you use Aagomon during the pilot program.',
    sections: [
      {
        heading: 'Acceptance',
        body: [
          'By using Aagomon you agree to these terms. If you use the product on behalf of a property, you confirm you are authorised to bind that property.',
        ],
      },
      {
        heading: 'The pilot program',
        body: [
          'Aagomon is provided during the pilot program on an “as is” basis. Features, pricing and availability may change as we learn. Participation does not guarantee continued access after the pilot.',
          'We do not charge during the pilot. Any future paid plans will be introduced with clear notice and will not apply retroactively without communication.',
        ],
      },
      {
        heading: 'Your responsibilities',
        body: [
          'You are responsible for the data you enter, for having the right to process guest information, and for keeping your account credentials safe.',
          'You agree not to misuse the service, attempt to disrupt it, or use it for unlawful purposes.',
        ],
      },
      {
        heading: 'Availability',
        body: [
          'We aim for the service to be reliable, but we do not guarantee uninterrupted operation during the pilot. We will communicate about planned maintenance where we can.',
        ],
      },
      {
        heading: 'Termination',
        body: [
          'You can stop using Aagomon at any time and request your data. We may suspend access for misuse or to protect the service, and will explain where we reasonably can.',
        ],
      },
      {
        heading: 'Changes',
        body: [
          'We may update these terms and will post the updated version here with a new date. Continued use after changes means acceptance of the updated terms.',
        ],
      },
    ],
  },
  {
    slug: 'cookies',
    title: 'Cookie Policy',
    updated: '2025-06-01',
    summary: 'What cookies and similar technologies Aagomon uses, and why.',
    sections: [
      {
        heading: 'What we use',
        body: [
          'We use a small number of essential cookies to keep the site and app working — for example, remembering your theme preference and keeping you signed in.',
          'We may use privacy-respecting analytics to understand how the site is used so we can improve it. These do not identify you individually.',
        ],
      },
      {
        heading: 'Your choices',
        body: [
          'You can control cookies through your browser settings. Disabling essential cookies may affect how the product works.',
        ],
      },
      {
        heading: 'Changes',
        body: [
          'This policy may be updated as our use of cookies changes. The current version is always posted here.',
        ],
      },
    ],
  },
  {
    slug: 'refund',
    title: 'Refund Policy',
    updated: '2025-06-01',
    summary: 'Aagomon is free during the pilot, so there is nothing to refund yet.',
    sections: [
      {
        heading: 'During the pilot',
        body: [
          'Aagomon is free for pilot participants. There are no fees and therefore no refunds at this stage.',
        ],
      },
      {
        heading: 'After paid plans launch',
        body: [
          'When paid plans are introduced we will publish a clear refund approach before any payment is taken. We expect simple monthly plans with no long lock-in.',
        ],
      },
    ],
  },
  {
    slug: 'acceptable-use',
    title: 'Acceptable Use Policy',
    updated: '2025-06-01',
    summary: 'A few boundaries on how Aagomon should be used.',
    sections: [
      {
        heading: 'Allowed use',
        body: [
          'Aagomon is for legitimate hospitality operations — managing reservations, guests, rooms and related work for properties you are authorised to represent.',
        ],
      },
      {
        heading: 'Not allowed',
        body: [
          'Do not use Aagomon for unlawful activity, to store unlawful content, to harass others, to attempt unauthorised access, or to disrupt the service for other users.',
        ],
      },
      {
        heading: 'Enforcement',
        body: [
          'We may limit or suspend access if these boundaries are crossed, particularly where there is risk to others or to the service.',
        ],
      },
    ],
  },
  {
    slug: 'responsible-disclosure',
    title: 'Responsible Disclosure Policy',
    updated: '2025-06-01',
    summary:
      'How to report a security vulnerability to the Aagomon team responsibly.',
    sections: [
      {
        heading: 'Reporting a vulnerability',
        body: [
          'If you find a security issue, please email hello@aagomon.com with the details. Include steps to reproduce where you can, without putting data at risk.',
        ],
      },
      {
        heading: 'What we ask',
        body: [
          'Please do not access or modify data that is not yours, avoid disrupting the service, and give us a reasonable time to address the issue before any public disclosure.',
        ],
      },
      {
        heading: 'What you can expect',
        body: [
          'We will acknowledge reports, investigate, and work to fix validated issues. We are a small team and appreciate researchers who help us keep properties safe.',
        ],
      },
    ],
  },
  {
    slug: 'data-processing',
    title: 'Data Processing Agreement',
    updated: '2025-06-01',
    summary:
      'The terms under which Aagomon processes guest and property data on your behalf.',
    sections: [
      {
        heading: 'Role of the parties',
        body: [
          'You (the property) are the controller of the personal data you enter. Aagomon processes that data only to provide the service you have requested.',
        ],
      },
      {
        heading: 'Processing instructions',
        body: [
          'We process data according to your instructions — created through normal use of the product — and as needed to keep the service running and secure.',
        ],
      },
      {
        heading: 'Sub-processors and security',
        body: [
          'We may use infrastructure and tooling providers to operate the service. We require them to protect data appropriately. A current list can be provided on request.',
        ],
      },
      {
        heading: 'Data return and deletion',
        body: [
          'You can export your data at any time. On request we will delete account data according to our retention schedule.',
        ],
      },
    ],
  },
  {
    slug: 'security',
    title: 'Security Policy',
    updated: '2025-06-01',
    summary:
      'The principles and practices Aagomon follows to protect your data.',
    sections: [
      {
        heading: 'Our approach',
        body: [
          'We design for security from the start: encryption in transit and at rest, least-privilege access, and role-based controls so staff only see what they need.',
          'As a pilot-stage product, some controls are still being hardened. We are transparent about this and prioritise it.',
        ],
      },
      {
        heading: 'Access and roles',
        body: [
          'You control who on your team can access what through roles. Invitations are by email and can be revoked at any time.',
          'Our own staff access customer data only with your permission for support, and such access is logged.',
        ],
      },
      {
        heading: 'Backups and resilience',
        body: [
          'We take regular automated backups and test restoration as part of normal operations, so data can be recovered if something goes wrong.',
        ],
      },
      {
        heading: 'Incidents',
        body: [
          'If a security incident affects your data, we will notify affected properties as required and explain what we are doing. See our Responsible Disclosure policy for reporting issues to us.',
        ],
      },
    ],
  },
  {
    slug: 'pilot-terms',
    title: 'Pilot Program Terms',
    updated: '2025-06-01',
    summary:
      'Specific terms for properties joining the Aagomon pilot program.',
    sections: [
      {
        heading: 'What the pilot is',
        body: [
          'The pilot is an early, invite-style program where a limited number of properties use Aagomon while we learn and improve. It is free during this period.',
        ],
      },
      {
        heading: 'Onboarding',
        body: [
          'We onboard properties gradually and work closely with each one. Onboarding is manual and includes help setting up rooms, rates and a starter guest list.',
        ],
      },
      {
        heading: 'Feedback and changes',
        body: [
          'Your feedback directly shapes the product. In return, features and behaviour may change between updates as we iterate. We will communicate significant changes.',
        ],
      },
      {
        heading: 'No guarantee of future terms',
        body: [
          'Participation in the pilot does not lock in future pricing or guarantee continued access. Pilot participants will be informed in advance of any transition to paid plans and will be treated fairly.',
        ],
      },
    ],
  },
]

export function getLegalDoc(slug: string): LegalDoc | undefined {
  return legalDocs.find((d) => d.slug === slug)
}
