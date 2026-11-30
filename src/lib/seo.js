export const SITE_CONFIG = {
  name: 'Aagomon',
  legalName: 'Nilachal Tech Solutions',
  tagline: 'Agent-as-a-Service (AaaS) for Hospitality Operations',
  url: (import.meta.env.VITE_SITE_URL || 'https://www.aagomon.com').replace(/\/$/, ''),
  appUrl: (import.meta.env.VITE_APP_URL || 'https://app.aagomon.com').replace(/\/$/, ''),
  description:
    'Not SaaS. AaaS. Aagomon deploys an autonomous digital workforce running trilingual WhatsApp bookings, live room locks, housekeeping/kitchen dispatch, 2-way OTA sync, and split Cash/UPI billing.',
  city: 'Guwahati',
  region: 'Assam',
  country: 'IN',
};

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.description,
    parentOrganization: {
      '@type': 'Organization',
      name: SITE_CONFIG.legalName,
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE_CONFIG.city,
      addressRegion: SITE_CONFIG.region,
      addressCountry: SITE_CONFIG.country,
    },
  };
}

export function webSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    inLanguage: 'en',
  };
}

export function softwareApplicationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Aagomon AaaS (Agent-as-a-Service for Hospitality)',
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Agent-as-a-Service Hospitality Operations Platform',
    operatingSystem: 'Web',
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.description,
    featureList: [
      'Trilingual Assamese, Hindi, and English WhatsApp Booking & Service Concierge',
      'Event-Driven Agent Ticket Service with SLA housekeeping & maintenance dispatch',
      'Integer-Paise Multi-Room Billing, Proportional/Equal Cash & UPI Splits, and Optional 2026 Hotel GST',
      '2-Way Tokenized OTA iCal Sync and Embeddable Website Booking Connector',
      'Salted-HMAC 6-Digit Arrival PINs, UIDAI-Masked KYC, and Typer Operator CLI',
    ],
    offers: {
      '@type': 'Offer',
      price: '1499',
      priceCurrency: 'INR',
      description: 'Indicative Starter deployment (up to 15 rooms) during pilot onboarding, excluding GST',
    },
    author: {
      '@type': 'Organization',
      name: SITE_CONFIG.legalName,
    },
  };
}

export function faqPageJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function breadcrumbJsonLd(trail) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: `${SITE_CONFIG.url}${crumb.path}`,
    })),
  };
}

export function webPageJsonLd({ type = 'WebPage', name, description, path }) {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    name,
    description,
    url: `${SITE_CONFIG.url}${path}`,
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
  };
}
