import { SITE_URL, venuePath, type Lang } from './i18n';
import type { Venue } from '../data/venues';

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'BarDeals Austria',
    url: SITE_URL,
    logo: `${SITE_URL}/android-chrome-512x512.png`,
    email: 'hello@bardeals.at',
  };
}

export function buildWebSiteSchema(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: lang === 'de' ? 'BarDeals Wien' : 'BarDeals Vienna',
    url: lang === 'de' ? `${SITE_URL}/de/` : `${SITE_URL}/`,
    inLanguage: lang === 'de' ? 'de-AT' : 'en',
  };
}

export function buildBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE_URL}${item.url}`,
    })),
  };
}

export function buildVenueSchema(venue: Venue, lang: Lang) {
  const pageUrl = `${SITE_URL}${venuePath(venue.slug, lang)}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'BarOrPub',
    '@id': `${pageUrl}#venue`,
    name: venue.name,
    description: venue.description[lang],
    url: pageUrl,
    image: venue.image ? `${SITE_URL}${venue.image}` : undefined,
    telephone: venue.phone || undefined,
    priceRange: venue.priceRange || '€€',
    address: {
      '@type': 'PostalAddress',
      streetAddress: venue.street,
      postalCode: venue.zip,
      addressLocality: 'Vienna',
      addressCountry: 'AT',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: venue.lat,
      longitude: venue.lng,
    },
    openingHours: venue.openingHours?.length ? venue.openingHours : undefined,
    sameAs: [venue.website, venue.instagram].filter(Boolean),
    makesOffer: venue.deals.map((deal) => ({
      '@type': 'Offer',
      name: deal.label[lang],
      description: deal.text[lang],
      priceCurrency: 'EUR',
      price: deal.priceEur ?? undefined,
      availability: 'https://schema.org/InStoreOnly',
      url: pageUrl,
    })),
  };
}

export function buildItemListSchema(name: string, venues: Venue[], lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: venues.length,
    itemListElement: venues.map((v, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: v.name,
      url: `${SITE_URL}${venuePath(v.slug, lang)}`,
    })),
  };
}

export function buildFaqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  };
}
