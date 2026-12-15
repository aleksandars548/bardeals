export type Lang = 'en' | 'de';

export const SITE_URL = 'https://bardeals.at';

// Configure your live endpoints here before deploying:
// 1. Replace FORM_ENDPOINT with Cloudflare Worker / Resend / Tally / Formspree / Google Apps Script
export const FORM_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbwFJ5IsijTwWeArRE1Q_BPLJPjuk-uzSTthlKDlnJaukfwzXGu4xADbCZEs3Ni4hS4e/exec';

// 2. Live GetYourGuide affiliate link & Stripe Checkout URLs
export const GYG_AFFILIATE_URL = 'https://gyg.me/JXnDt4yO';
export const STRIPE_PARTNER_49_URL = '#partner-form';
export const STRIPE_SPOTLIGHT_129_URL = '#partner-form';

export function venuePath(slug: string, lang: Lang): string {
  return lang === 'de' ? `/de/bars/${slug}/` : `/bars/${slug}/`;
}

export function districtPath(slug: string, lang: Lang): string {
  return lang === 'de' ? `/de/wien/bezirk/${slug}/` : `/vienna/district/${slug}/`;
}

export function categoryPath(enSlug: string, deSlug: string, lang: Lang): string {
  return lang === 'de' ? `/de/wien/${deSlug}/` : `/vienna/${enSlug}/`;
}

export function guidePath(enSlug: string, deSlug: string, lang: Lang): string {
  return lang === 'de' ? `/de/blog/${deSlug}/` : `/blog/${enSlug}/`;
}

export function groupBookingPath(lang: Lang): string {
  return lang === 'de' ? '/de/wien/gruppenbuchung/' : '/vienna/group-bookings/';
}

export function forBarsPath(lang: Lang): string {
  return lang === 'de' ? '/de/fuer-bars/' : '/for-bars/';
}

export function legalPaths(lang: Lang) {
  return {
    impressum: lang === 'de' ? '/de/impressum/' : '/impressum/',
    privacy: lang === 'de' ? '/de/datenschutz/' : '/privacy/',
  };
}

export const ui = {
  en: {
    siteName: 'BarDeals Vienna',
    nav: {
      deals: 'Deals',
      bars: 'All Bars',
      groups: 'Group Bookings',
      guides: 'Guides',
      forBars: 'For Bars',
    },
    openNow: 'OPEN NOW',
    todayAt: 'TODAY',
    verified: 'Verified',
    viewBar: 'View Deals',
    directions: 'Maps',
    allDistricts: 'All districts',
    allTypes: 'All deal types',
    listView: 'List',
    mapView: 'Map',
    reportDeal: 'Report / Submit Deal',
    newsletterTitle: "Get Vienna's best weekend bar deals every Thursday",
    newsletterSub: 'One short email per week. New happy hours, 1+1 cocktail nights, and student specials — zero spam.',
    newsletterPlaceholder: 'your@email.com',
    newsletterCta: 'Subscribe free',
    newsletterSuccess: 'Thanks! You are on the Thursday Vienna BarDeals list.',
    groupCtaTitle: 'Planning a birthday, after-work or Erasmus night for 10+ people?',
    groupCtaSub: 'Tell us your date, district and group size — we match you with Vienna bars offering free reserved areas & drink packages.',
    groupCtaBtn: 'Find a bar for your group →',
    forBarsTitle: 'Own or manage a bar in Vienna?',
    forBarsSub: 'Put your happy hour and group-booking packages in front of locals, students and tourists actively deciding where to drink tonight.',
    forBarsBtn: 'List or promote your bar →',
    disclaimer: 'Deals, prices and opening hours can change without notice. Always confirm with the venue before ordering.',
  },
  de: {
    siteName: 'BarDeals Wien',
    nav: {
      deals: 'Deals',
      bars: 'Alle Bars',
      groups: 'Gruppenbuchung',
      guides: 'Guides',
      forBars: 'Für Bars',
    },
    openNow: 'JETZT AKTIV',
    todayAt: 'HEUTE',
    verified: 'Geprüft',
    viewBar: 'Deals ansehen',
    directions: 'Route',
    allDistricts: 'Alle Bezirke',
    allTypes: 'Alle Deals',
    listView: 'Liste',
    mapView: 'Karte',
    reportDeal: 'Deal melden / vorschlagen',
    newsletterTitle: 'Die besten Bar-Deals in Wien jeden Donnerstag per Mail',
    newsletterSub: 'Eine kurze Mail pro Woche: neue Happy Hours, 1+1 Cocktail-Aktionen und Studenten-Specials — garantiert ohne Spam.',
    newsletterPlaceholder: 'deine@email.at',
    newsletterCta: 'Kostenlos anmelden',
    newsletterSuccess: 'Danke! Du bist auf der Wiener BarDeals-Liste für Donnerstag.',
    groupCtaTitle: 'Geburtstag, Firmen-Afterwork oder Gruppenabend ab 10 Personen?',
    groupCtaSub: 'Sag uns Datum, Bezirk und Personenanzahl — wir verbinden dich kostenlos mit passenden Wiener Bars inkl. Bereichsreservierung.',
    groupCtaBtn: 'Bar für Gruppe anfragen →',
    forBarsTitle: 'Du betreibst eine Bar oder ein Lokal in Wien?',
    forBarsSub: 'Bringe deine Happy Hour, Drink-Specials und Gruppenpakete direkt vor Gäste, die heute Abend ein Lokal suchen.',
    forBarsBtn: 'Bar eintragen oder bewerben →',
    disclaimer: 'Aktionen, Preise und Öffnungszeiten können sich kurzfristig ändern. Bitte prüfe aktuelle Konditionen direkt im Lokal.',
  },
} as const;
