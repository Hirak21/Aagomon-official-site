export interface Faq {
  question: string
  answer: string
  category: string
}

export const faqs: Faq[] = [
  {
    category: 'Getting started',
    question: 'What is Aagomon?',
    answer:
      'Aagomon is operations software for small hospitality businesses — hotels, guest houses, homestays and boutique properties. It brings reservations, check-in, room status, billing and reporting into one calm, easy-to-use system.',
  },
  {
    category: 'Getting started',
    question: 'Is Aagomon right for my property?',
    answer:
      'If you run a hotel, guest house, homestay, boutique hotel or small resort and you are currently juggling paper registers, Excel and WhatsApp, Aagomon is built for you. It is designed for properties that want order without enterprise complexity.',
  },
  {
    category: 'Getting started',
    question: 'What stage is Aagomon at right now?',
    answer:
      'Aagomon is in an early pilot program. We are onboarding a small number of properties, learning from real daily operations, and shaping the product around their feedback. Pricing and features may change as we learn.',
  },
  {
    category: 'Getting started',
    question: 'How do I join the pilot program?',
    answer:
      'Request access from the Pilot section of this site or contact us directly. We review each request, because during the pilot we onboard properties gradually and work closely with each one. There is no public sign-up yet.',
  },
  {
    category: 'Pricing',
    question: 'How much does Aagomon cost?',
    answer:
      'During the pilot program, Aagomon is free for participating properties. We have not finalised public pricing. When we do, pilot participants will be the first to know and will receive grandfathering consideration.',
  },
  {
    category: 'Pricing',
    question: 'Will pilot participants pay later?',
    answer:
      'We expect to introduce paid plans after the pilot, but we have not set dates or prices. Pilot participants will be informed well in advance and will not face surprise charges.',
  },
  {
    category: 'Pricing',
    question: 'Are there setup or onboarding fees?',
    answer:
      'No. During the pilot there are no setup or onboarding fees. Because we onboard manually, we work with you directly to get started.',
  },
  {
    category: 'Billing',
    question: 'How will billing work once paid plans launch?',
    answer:
      'We plan simple, per-property monthly plans with no long lock-in. Exact tiers, what is included, and payment methods will be published before any charges apply. This page will be updated when that is decided.',
  },
  {
    category: 'Billing',
    question: 'Do you take a commission on bookings?',
    answer:
      'No. Aagomon is software, not a booking marketplace. We do not take a commission on your reservations.',
  },
  {
    category: 'Features',
    question: 'Which features are included?',
    answer:
      'Reservations, room calendar, guest profiles, billing, housekeeping, reports, role management, audit logs, WhatsApp messaging and analytics. During the pilot, features are refined with participant feedback.',
  },
  {
    category: 'Features',
    question: 'Does Aagomon connect to OTAs like Booking.com or Airbnb?',
    answer:
      'Channel integration is on our roadmap. During the pilot, reservations are managed inside Aagomon and can be entered from any source. We are working toward direct OTA sync and will announce it when available.',
  },
  {
    category: 'Features',
    question: 'Can guests book directly through Aagomon?',
    answer:
      'A direct booking experience is part of our roadmap. For now, your team manages reservations inside Aagomon while guests continue to reach you through your existing channels.',
  },
  {
    category: 'Hotels & properties',
    question: 'Will it work for a single guest house with a few rooms?',
    answer:
      'Yes. Aagomon is built to be useful at five rooms, not just fifty. The interface stays calm and uncluttered regardless of size.',
  },
  {
    category: 'Hotels & properties',
    question: 'Can a resort with multiple room types use it?',
    answer:
      'Yes. You can define room types, rates and statuses, and the calendar scales to properties with many categories of rooms.',
  },
  {
    category: 'Hotels & properties',
    question: 'We run a small homestay — is Aagomon too much for us?',
    answer:
      'Not at all. Aagomon is built to feel calm at five rooms, not just fifty. The interface stays uncluttered however small you are, and you only use the parts you need — reservations, a simple room view and billing.',
  },
  {
    category: 'Cloud & access',
    question: 'Is Aagomon cloud-based?',
    answer:
      'Yes. Aagomon runs in the browser and syncs to the cloud, so your team can use it from a desktop at the front desk or a phone anywhere with reception. Data is available across devices signed into your property.',
  },
  {
    category: 'Cloud & access',
    question: 'Does it work offline?',
    answer:
      'We design core operations to keep working without a steady internet connection, syncing changes when you are back online. Offline behaviour is actively being hardened during the pilot, and we will be transparent about any limits.',
  },
  {
    category: 'Cloud & access',
    question: 'Can my team use it on phones?',
    answer:
      'Yes. The interface is responsive and works on phones and tablets, which matters for housekeeping and on-the-floor check-ins.',
  },
  {
    category: 'Security',
    question: 'Where is my data stored?',
    answer:
      'Your data is stored in secure cloud infrastructure with encryption in transit and at rest. We describe our current practices in the Security Policy. Specific infrastructure providers are listed there as they are finalised.',
  },
  {
    category: 'Security',
    question: 'Who can see my data?',
    answer:
      'Only people you invite to your property account, and only within the roles you assign. Aagomon staff access data only with your permission for support, and every such action is logged.',
  },
  {
    category: 'Security',
    question: 'Is guest data handled lawfully?',
    answer:
      'We handle personal data under our Privacy Policy and, where we act as a processor for your property, our Data Processing Policy. You remain responsible for the lawful basis on which you collect guest data; we provide the controls to help you meet it.',
  },
  {
    category: 'Backups',
    question: 'Are backups taken?',
    answer:
      'Yes. We take regular automated backups of customer data and test restoration as part of our operations. Details on frequency and retention are in the Security Policy.',
  },
  {
    category: 'Backups',
    question: 'What happens to my data if I leave?',
    answer:
      'You can export your data at any time, and on request we will delete your account and associated data according to our retention schedule. This is described in the Privacy and Terms documents.',
  },
  {
    category: 'Migration',
    question: 'How do I move from paper or Excel to Aagomon?',
    answer:
      'During the pilot we help you set up rooms, rates and a starter guest list. Simple imports from spreadsheets are supported, and our team assists with the move so it is not a big bang change.',
  },
  {
    category: 'Migration',
    question: 'Can I import my existing guest list?',
    answer:
      'Yes, where the data is in a reasonable format such as a spreadsheet. During the pilot we review imports case by case to keep the quality high.',
  },
  {
    category: 'Training & support',
    question: 'Do I need training to use it?',
    answer:
      'Most teams are comfortable within a day. The interface is designed to be obvious. During the pilot we provide hands-on onboarding and are reachable for questions.',
  },
  {
    category: 'Training & support',
    question: 'What support is available?',
    answer:
      'Pilot participants get direct support from the team via email and WhatsApp. We aim to respond quickly because we are learning from you. Public support channels will expand as we grow.',
  },
  {
    category: 'Roadmap',
    question: 'What is on the future roadmap?',
    answer:
      'Near-term, we are focused on OTA sync, a direct booking experience, stronger offline support, and the reports that matter most to small properties. We share progress with pilot participants and prioritise based on real use.',
  },
  {
    category: 'Roadmap',
    question: 'Can I suggest features?',
    answer:
      'Please do. During the pilot, your feedback directly shapes what we build. The easiest way is to contact us with what would save you time.',
  },
]
