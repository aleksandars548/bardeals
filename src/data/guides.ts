export interface GuideTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface Guide {
  id: string;
  enSlug: string;
  deSlug: string;
  updatedAt: string;
  image: string;
  title: { en: string; de: string };
  seoTitle: { en: string; de: string };
  description: { en: string; de: string };
  kicker: { en: string; de: string };
  intro: { en: string; de: string };
  venueSlugs: string[];
  comparisonTable?: {
    en: GuideTable;
    de: GuideTable;
  };
  internalLinks?: {
    en: { label: string; href: string }[];
    de: { label: string; href: string }[];
  };
  sections: {
    en: { heading: string; body: string }[];
    de: { heading: string; body: string }[];
  };
  faqs: {
    en: { q: string; a: string }[];
    de: { q: string; a: string }[];
  };
  sources?: string[];
}

export const guides: Guide[] = [
  // TRAFFIC PAGE 1: Vienna Gürtel Bars Guide (U6 Arches)
  {
    id: 'guertel-bars-vienna',
    enSlug: 'guertel-bars-vienna',
    deSlug: 'guertel-bars-wien',
    updatedAt: '2026-12-17',
    image: '/assets/img/bars/Travel-Shack-Vienna.webp',
    kicker: { en: 'Gürtel Nightlife · U6 Arches', de: 'Gürtel Lokale · U6 Bögen' },
    title: {
      en: 'Vienna Gürtel Bars Guide (2027): Best U6 Arch Bars, Live Music & Cheap Drinks',
      de: 'Gürtel Bars & Lokale in Wien (2027): Beste U6-Bögen, Live-Musik & günstige Drinks',
    },
    seoTitle: {
      en: 'Best Gürtel Bars in Vienna (U6 Arches) 2027 | Chelsea, Loop, Loco & Travelshack',
      de: 'Gürtel Bars Wien 2027 | Beste U6-Bögen (Chelsea, Loop, Loco, B72 & Rhiz)',
    },
    description: {
      en: 'Explore Vienna’s famous Gürtel nightlife under the historic U6 Stadtbahnbögen: Chelsea, Loop (19–21h happy hour), Loco Bar, Travelshack, B72, Rhiz & Weberknecht.',
      de: 'Die besten Gürtel-Lokale unter den Wiener U6-Stadtbahnbögen: Chelsea, Loop (19–21h Happy Hour), Loco Bar, Travelshack, B72, Rhiz & Weberknecht — inkl. Zeiten & Deals.',
    },
    intro: {
      en: 'Running beneath Otto Wagner’s historic brick U6 arches from Mariahilfer Gürtel up to Währinger Gürtel, Vienna’s "Gürtel Mile" is the city’s rawest, cheapest and longest-running nightlife strip — packed with indie clubs, student bars, cocktail lounges and 04:00–06:00 closings.',
      de: 'Entlang der historischen Otto-Wagner-Stadtbahnbögen der U6 zwischen Mariahilfer und Währinger Gürtel liegt Wiens kultigste Ausgehmeile — mit günstigen Studentenbars, Indie-Clubs, Cocktail-Lounges und Öffnungszeiten bis 04:00 oder 06:00 Uhr.',
    },
    venueSlugs: ['loop-vienna', 'chelsea-vienna', 'loco-bar-vienna', 'travelshack', 'cafe-saadi'],
    comparisonTable: {
      en: {
        title: 'Best Vienna Gürtel Bars Under the U6 Arches',
        headers: ['Bar / Club', 'Arch / Address & U6 Stop', 'Typical Hours', 'Vibe & Drink Highlight'],
        rows: [
          ['Loop (LOOP)', 'Lerchenfelder Gürtel, Bögen 26–27 (Thaliastraße)', 'Daily 19:00–02:00', 'Cocktail lounge & Schanigarten · Happy Hour 19–21h'],
          ['Chelsea', 'Lerchenfelder Gürtel, Bögen 29–30 (Thaliastraße)', 'Daily 18:00–04:00', 'Iconic indie/rock pub, British ales & live football'],
          ['Rhiz', 'Lerchenfelder Gürtel, Bögen 37–38 (Josefstädter Str.)', 'Wed–Thu 19:30–01/03 · Fr–Sa –06:00', 'Avant-garde electronic bar & late-night club'],
          ['Weberknecht', 'Lerchenfelder Gürtel 47–49 (Josefstädter Str.)', 'Lounge to 06:00 club nights', 'Multi-floor brick cellar · rock, indie & electronic'],
          ['B72', 'Hernalser Gürtel, Bogen 72 (Alser Straße)', 'Event nights & Fr–Sa 20:00–04:00', 'Split-level indie concert club & summer back garden'],
          ['Loco Bar', 'Währinger Gürtel, Bögen 172–174 (Nussdorfer Str.)', 'Mo–Sa 19:00–04:00', 'Hourly staggered student prices from 19:00 & karaoke'],
          ['Travelshack', 'Mariahilfer Gürtel 21 (Westbahnhof / Gumpendorfer)', 'Su–Mo –02:00 · Tu–Sa 17:00–04:00', '€2.50 early beers (17–19h) + 1+1 long drinks'],
        ],
      },
      de: {
        title: 'Die besten Gürtel-Bars unter den Wiener U6-Bögen',
        headers: ['Bar / Club', 'Bogen / Adresse & U6-Station', 'Öffnungszeiten', 'Vibe & Deal-Highlight'],
        rows: [
          ['Loop (LOOP)', 'Lerchenfelder Gürtel, Bögen 26–27 (Thaliastraße)', 'Täglich 19:00–02:00', 'Cocktail-Lounge & Schanigarten · Happy Hour 19–21h'],
          ['Chelsea', 'Lerchenfelder Gürtel, Bögen 29–30 (Thaliastraße)', 'Täglich 18:00–04:00', 'Kult-Indie-Pub, britische Biere & Live-Fußball'],
          ['Rhiz', 'Lerchenfelder Gürtel, Bögen 37–38 (Josefstädter Str.)', 'Mi–Do bis 01/03 · Fr–Sa bis 06:00', 'Elektronische Kult-Bar unter den Gleisen'],
          ['Weberknecht', 'Lerchenfelder Gürtel 47–49 (Josefstädter Str.)', 'Abend-Lounge bis 06:00 Club', 'Gewölbekeller · Rock, Alternative & Clubbing'],
          ['B72', 'Hernalser Gürtel, Bogen 72 (Alser Straße)', 'Konzertabende & Fr–Sa 20–04:00', 'Zweistöckiger Indie-Konzertclub + Garten'],
          ['Loco Bar', 'Währinger Gürtel, Bögen 172–174 (Nussdorfer Str.)', 'Mo–Sa 19:00–04:00', 'Stundenpreise ab 19:00 Uhr & Mittwochs-Karaoke'],
          ['Travelshack', 'Mariahilfer Gürtel 21 (Westbahnhof)', 'So–Mo –02:00 · Di–Sa 17–04:00', '€2,50 Bier (17–19h) + 1+1 Longdrinks'],
        ],
      },
    },
    internalLinks: {
      en: [
        { label: 'Late-Night Bars Open Past 02:00', href: '/blog/late-night-bars-vienna/' },
        { label: 'Best Student Bars Vienna', href: '/blog/best-student-bars-vienna/' },
        { label: '1080 Josefstadt Bars', href: '/vienna/district/1080-josefstadt/' },
        { label: '1090 Alsergrund Bars', href: '/vienna/district/1090-alsergrund/' },
      ],
      de: [
        { label: 'Late-Night Bars nach 02:00', href: '/de/blog/late-night-bars-wien/' },
        { label: 'Beste Studentenbars Wien', href: '/de/blog/beste-studentenbars-wien/' },
        { label: 'Bars in 1080 Josefstadt', href: '/de/wien/bezirk/1080-josefstadt/' },
        { label: 'Bars in 1090 Alsergrund', href: '/de/wien/bezirk/1090-alsergrund/' },
      ],
    },
    sections: {
      en: [
        {
          heading: 'How to Hop the Gürtel Like a Local (U6 Route)',
          body: 'The magic of the Gürtel is that every stop sits straight along the U6 metro line (which runs all night on Fridays and Saturdays). Start early at 19:00 with Loop’s cocktail happy hour (Bögen 26–27) or Loco’s staggered student prices at Währinger Gürtel, grab a live football match or British pint at Chelsea (Bögen 29–30), and finish after 02:00 at Rhiz, Weberknecht or B72.',
        },
        {
          heading: 'Why Gürtel Prices Beat the 1st District',
          body: 'Because the Gürtel caters primarily to Vienna locals, musicians and students rather than Ringstraße tourists, drink prices stay noticeably lower than in 1010 — with €2.50 early beers at Travelshack, €0.90–€2.90 early hourly rounds at Loco, and fair pints all night along Lerchenfelder Gürtel.',
        },
      ],
      de: [
        {
          heading: 'Perfekte Gürtel-Route entlang der U6',
          body: 'Alle Kult-Bögen liegen wie auf einer Perlenkette direkt an der U6 (am Wochenende fährt die Nacht-U-Bahn durchgehend). Starte um 19:00 Uhr bei der Happy Hour im Loop (Bögen 26–27) oder den Stundenpreisen im Loco am Währinger Gürtel, wechsle ins Chelsea auf ein britisches Pint und zieh nach 02:00 Uhr weiter ins Rhiz, B72 oder Weberknecht.',
        },
        {
          heading: 'Deutlich günstiger als im 1. Bezirk',
          body: 'Am Gürtel feiert vor allem das echte Wiener Stammpublikum aus Studierenden, Musikern und Nachtschwärmern — entsprechend bleiben die Getränkepreise spürbar unter dem Innenstadt-Niveau.',
        },
      ],
    },
    faqs: {
      en: [
        {
          q: 'Which U-Bahn stop is best for Vienna Gürtel bars?',
          a: 'Thaliastraße (U6) and Josefstädter Straße (U6) put you right beside Loop, Chelsea, Rhiz and Weberknecht. Nussdorfer Straße / Währinger Straße (U6) is closest to Loco Bar.',
        },
        {
          q: 'Which Gürtel bar has the best early happy hour?',
          a: 'Loop (19:00–21:00 cocktail happy hour), Travelshack (17:00–19:00 €2.50 beer & spritzer) and Loco Bar (hourly staggered prices from 19:00) are the best value starters.',
        },
      ],
      de: [
        {
          q: 'Welche U6-Station ist am besten für die Wiener Gürtel-Lokale?',
          a: 'U6 Thaliastraße und Josefstädter Straße liegen direkt bei Loop, Chelsea, Rhiz und Weberknecht; für das Loco nimmst du U6 Nussdorfer Straße oder Währinger Straße.',
        },
        {
          q: 'Welche Gürtel-Bar hat die beste Happy Hour?',
          a: 'Loop (19:00–21:00 Cocktail Happy Hour), Travelshack (17:00–19:00 €2,50 Bier & Spritzer) und Loco Bar (Stundenpreise ab 19:00 Uhr).',
        },
      ],
    },
    sources: [
      'Official venue websites: chelsea.co.at, loop.co.at, locobar.at, weberknecht.at, wien.info',
    ],
  },

  // TRAFFIC PAGE 2: Best Bars Near Vienna Hauptbahnhof (1100)
  {
    id: 'bars-near-vienna-hauptbahnhof',
    enSlug: 'bars-near-vienna-hauptbahnhof',
    deSlug: 'bars-hauptbahnhof-wien',
    updatedAt: '2026-12-17',
    image: '/assets/img/bars/belushis.jpg',
    kicker: { en: 'Transit & Hotel Hub · 1100', de: 'Grätzl-Guide · Hauptbahnhof' },
    title: {
      en: 'Best Bars Near Vienna Hauptbahnhof (2027): Rooftops, Sports Bars & Happy Hours',
      de: 'Beste Bars am Wiener Hauptbahnhof (2027): Rooftop, Sportsbar & Happy Hours',
    },
    seoTitle: {
      en: 'Best Bars Near Vienna Hauptbahnhof (1100) 2027 | Aurora, Belushi’s & Mabel’s',
      de: 'Bars Hauptbahnhof Wien 2027 | Aurora Rooftop, Belushi’s & Mabel’s No90',
    },
    description: {
      en: 'Staying near Vienna Central Station (Hauptbahnhof / Sonnwendviertel)? Discover the best bars within 5–10 minutes walk: Aurora Rooftop, Belushi’s (2-for-1 happy hour), Mabel’s No90 & MOOONS.',
      de: 'Übernachtest du am Wiener Hauptbahnhof oder im Sonnwendviertel? Die besten Bars in 5–10 Gehminuten: Aurora Rooftop, Belushi’s (1+1 Happy Hour), Mabel’s No90 & MOOONS.',
    },
    intro: {
      en: 'If you are staying in one of the new hotels around Vienna Hauptbahnhof or waiting for an evening train, you do not need to commute to the 1st district for a great drink. Within 5–10 minutes on foot, 1100 Favoriten and Sonnwendviertel offer everything from 16th-floor Nordic skyline cocktails to 2-for-1 sports-bar happy hours.',
      de: 'Rund um den Wiener Hauptbahnhof und das moderne Sonnwendviertel hat sich eine überraschend vielseitige Bar-Szene entwickelt — vom spektakulären Rooftop im 16. Stock bis zur internationalen Sportsbar mit täglicher 1+1 Happy Hour.',
    },
    venueSlugs: ['belushis', 'mabels-no90', 'salm-braeu-vienna'],
    comparisonTable: {
      en: {
        title: 'Top 5 Bars Within 10 Minutes of Vienna Hauptbahnhof',
        headers: ['Bar / Venue', 'Address & Walk from Hbf', 'Vibe & Highlight', 'Deal / Price Level'],
        rows: [
          ['Aurora Rooftop Bar (Andaz)', 'Arsenalstraße 10 (5 min walk)', '16th-floor Nordic skyline bar & fireplace overlooking Belvedere', 'Upscale craft cocktails (€€€)'],
          ["Belushi's Vienna", 'Columbusgasse 16 (8–10 min walk / U1 Keplerplatz)', 'Lively international sports bar, beer pong & live football', 'Daily 17–21h Happy Hour: 2-for-1 spirits (€7), €10 Mon Burgers, €0.50 Wed Wings'],
          ["Mabel's No90", 'Laxenburger Straße 90 (short tram/walk)', 'British-style neighbourhood pub, 10+ burgers & huge cocktail menu', 'Daily 18:00–20:00 Cocktail Happy Hour'],
          ['MOOONS Vienna Bar', 'Wiedner Gürtel 16 (2 min walk)', 'Sleek design-hotel bar directly across from Hauptbahnhof', 'European wines, classic long drinks & snacks'],
          ['Salm Bräu', 'Rennweg 8 (10–12 min walk past Belvedere)', 'Historic monastery brewery with unpasteurized house beers', 'Fresh brewery taps & Austrian classics'],
        ],
      },
      de: {
        title: 'Die 5 besten Bars rund um den Wiener Hauptbahnhof',
        headers: ['Bar / Lokal', 'Adresse & Fußweg ab Hbf', 'Vibe & Highlight', 'Deal / Preisniveau'],
        rows: [
          ['Aurora Rooftop Bar (Andaz)', 'Arsenalstraße 10 (5 Min. zu Fuß)', '16. Stock mit Kamin & Panoramablick über Belvedere', 'Gehobene Signature-Cocktails (€€€)'],
          ["Belushi's Vienna", 'Columbusgasse 16 (8–10 Min. / U1 Keplerplatz)', 'Internationale Sportsbar, Live-Fußball & Beer Pong', 'Täglich 17–21h: 1+1 Longdrinks (€7), €10 Mo-Burger, €0,50 Mi-Wings'],
          ["Mabel's No90", 'Laxenburger Straße 90 (kurze Fahrt/Fußweg)', 'Britisches Pub, über 10 Burger & riesige Cocktailkarte', 'Täglich 18:00–20:00 Cocktail Happy Hour'],
          ['MOOONS Vienna Bar', 'Wiedner Gürtel 16 (2 Min. zu Fuß)', 'Stylische Design-Hotelbar direkt gegenüber vom Bahnhof', 'Weine, Longdrinks & Bar-Snacks'],
          ['Salm Bräu', 'Rennweg 8 (10–12 Min. beim Belvedere)', 'Historische Klosterbrauerei mit naturtrübem Hausbier', 'Frisches Brauereibier & Wiener Klassiker'],
        ],
      },
    },
    internalLinks: {
      en: [
        { label: '1100 Favoriten Bar Deals', href: '/vienna/district/1100-favoriten/' },
        { label: "Belushi's Vienna Deals", href: '/bars/belushis/' },
        { label: 'Best Rooftop Bars Vienna', href: '/blog/best-rooftop-bars-vienna/' },
        { label: 'Bars Near Westbahnhof', href: '/blog/bars-near-vienna-westbahnhof/' },
      ],
      de: [
        { label: 'Bar-Deals in 1100 Favoriten', href: '/de/wien/bezirk/1100-favoriten/' },
        { label: "Belushi's Wien Deals", href: '/de/bars/belushis/' },
        { label: 'Beste Rooftop-Bars Wien', href: '/de/blog/beste-rooftop-bars-wien/' },
        { label: 'Bars beim Westbahnhof', href: '/de/blog/bars-westbahnhof-wien/' },
      ],
    },
    sections: {
      en: [
        {
          heading: 'Best Happy Hour Near Hauptbahnhof: Belushi’s & Mabel’s No90',
          body: 'Hotel guests looking to save money skip mini-bar prices and walk 8 minutes to Belushi’s Vienna (Columbusgasse 16), where daily 17:00–21:00 Happy Hour pours 2-for-1 house spirits (€7 pair) and 1.5L beer jugs (€10–€12) alongside live Premier League, NFL and Champions League. For a cosier neighbourhood British pub, Mabel’s No90 runs a daily 18:00–20:00 cocktail happy hour with generous burgers and fish & chips.',
        },
        {
          heading: 'Best Skyline Sunset View by the Station: Aurora Rooftop & MOOONS',
          body: 'Literally five minutes from the main platforms inside the Andaz Vienna am Belvedere (Arsenalstraße 10), Aurora Rooftop Bar sits on the 16th floor with panoramic views over Belvedere Palace and a cozy indoor fireplace for winter evenings. Right across Wiedner Gürtel, MOOONS Vienna offers sleek hotel-bar drinks just 2 minutes from your train.',
        },
      ],
      de: [
        {
          heading: 'Beste Happy Hours beim Hauptbahnhof: Belushi’s & Mabel’s No90',
          body: 'Nur 8 Gehminuten Richtung Keplerplatz serviert das Belushi’s Vienna (Columbusgasse 16) täglich von 17:00–21:00 Uhr 1+1 Longdrinks (€7) und Bierkrüge ab €10 — perfekt kombiniert mit Live-Sport. Wer ein gemütliches Pub mit über 10 Burgern und täglicher 18:00–20:00 Cocktail-Happy-Hour sucht, ist im Mabel’s No90 bestens aufgehoben.',
        },
        {
          heading: 'Skyline-Cocktails direkt am Bahnhof: Aurora Rooftop & MOOONS',
          body: 'Im 16. Stock des Andaz Vienna (Arsenalstraße 10, 5 Gehminuten vom Bahnsteig) bietet die Aurora Rooftop Bar einen der schönsten Ausblicke Wiens über das Schloss Belvedere. Direkt gegenüber am Wiedner Gürtel lädt die MOOONS Bar auf einen entspannten Drink vor der Zugfahrt.',
        },
      ],
    },
    faqs: {
      en: [
        {
          q: 'Is there a good rooftop bar near Vienna Hauptbahnhof?',
          a: 'Yes — Aurora Rooftop Bar on the 16th floor of Andaz Vienna am Belvedere (Arsenalstraße 10) is a 5-minute walk from Hauptbahnhof and open year-round.',
        },
        {
          q: 'Where can I get cheap drinks or watch football near Vienna Central Station?',
          a: 'Belushi’s Vienna (Columbusgasse 16) is an 8–10 minute walk (or 1 U1 stop to Keplerplatz) and runs daily 17:00–21:00 2-for-1 happy hours plus live sports.',
        },
      ],
      de: [
        {
          q: 'Gibt es eine Rooftop-Bar direkt beim Wiener Hauptbahnhof?',
          a: 'Ja — die Aurora Rooftop Bar im 16. Stock des Andaz Vienna am Belvedere (Arsenalstraße 10) ist nur ca. 5 Gehminuten vom Hauptbahnhof entfernt.',
        },
        {
          q: 'Wo gibt es günstige Drinks & Live-Fußball beim Hauptbahnhof?',
          a: 'Im Belushi’s Vienna (Columbusgasse 16, 1 U1-Station oder 8–10 Min. zu Fuß) mit täglicher 17–21h Happy Hour.',
        },
      ],
    },
    sources: [
      'Official venue sites: bar-aurora.at, belushis.com, mabels.at, mooons.com, salmbraeu.com',
    ],
  },

  // TRAFFIC PAGE 3: Best Bars Near Vienna Westbahnhof (1150)
  {
    id: 'bars-near-vienna-westbahnhof',
    enSlug: 'bars-near-vienna-westbahnhof',
    deSlug: 'bars-westbahnhof-wien',
    updatedAt: '2026-12-17',
    image: '/assets/img/bars/jojoe-vienna-restaurant-bar.webp',
    kicker: { en: 'Transit & Hostel Hub · 1150', de: 'Grätzl-Guide · Westbahnhof' },
    title: {
      en: 'Best Bars Near Vienna Westbahnhof (2027): Rooftop Beer Wall, €2.50 Beers & Craft Pubs',
      de: 'Beste Bars am Wiener Westbahnhof (2027): Rooftop, €2,50 Bier & Craft Beer',
    },
    seoTitle: {
      en: 'Best Bars Near Vienna Westbahnhof (1150) 2027 | JO&JOE, Travelshack & Hawidere',
      de: 'Bars Westbahnhof Wien 2027 | JO&JOE Rooftop, Travelshack & Hawidere',
    },
    description: {
      en: 'Looking for drinks near Vienna Westbahnhof (U3/U6)? Compare JO&JOE’s 1,800 m² green rooftop & beer wall, Travelshack (€2.50 beers + 1+1 long drinks), Hawidere craft beer & Weberknecht.',
      de: 'Wo trinkst du am besten rund um den Wiener Westbahnhof (U3/U6)? JO&JOE Rooftop-Terrasse, Travelshack (€2,50 Bier & 1+1 Longdrinks), Hawidere Craft Beer & Weberknecht.',
    },
    intro: {
      en: 'Connected to both the U3 and U6 lines plus Mariahilfer Straße, Vienna Westbahnhof (1150) is one of the city’s best budget nightlife hubs — combining a 1,800 m² green rooftop terrace, Vienna’s #1 Erasmus party bar, and a cult 15-tap craft beer burger pub.',
      de: 'Direkt an U3, U6 und Mariahilfer Straße gelegen ist der Westbahnhof ein unterschätzter Hotspot für entspannte Abende — mit 1.800 m² begrünter Rooftop-Terrasse, Wiens legendärster Budget-Partybar und kultigen Craft-Beer-Pubs.',
    },
    venueSlugs: ['jo-and-joe-vienna', 'travelshack', 'dublin-irish-pub', 'ammutson-craft-beer'],
    comparisonTable: {
      en: {
        title: 'Best Bars Around Vienna Westbahnhof (1150 & Adjacent 1060)',
        headers: ['Bar / Venue', 'Address & Distance', 'Specialty / Vibe', 'Price / Deal Highlight'],
        rows: [
          ['JO&JOE Vienna Rooftop', 'Europaplatz 1/6 (directly at Westbahnhof)', '1,800 m² green IKEA rooftop, self-pour beer wall & DJs', 'Casual rooftop prices · daily 07:00–01:30'],
          ['Travelshack Vienna', 'Mariahilfer Gürtel 21 (3 min walk)', 'Backpacker & Erasmus legend open until 04:00', '€2.50 beer/spritzer (17–19h) + 1+1 long drinks (19–23h)'],
          ['Hawidere (Burger & Bier)', 'Ullmannstraße 31 (1 U6 stop / 10 min walk)', 'Cozy "Vienna living room" · ~15 rotating craft taps', 'Gourmet organic/vegan burgers & top craft beer'],
          ['Dublin Irish Pub', 'Gumpendorfer Str. 93 (8 min walk into 1060)', 'Relaxed Mariahilf Irish pub', 'Sun–Tue 0.5L draft beer €3.90 & spritzer €4.90'],
          ['Weberknecht', 'Lerchenfelder Gürtel 47–49 (2 U6 stops)', 'Multi-floor vaulted cellar bar & late club', 'Alternative/rock nights running until 06:00'],
        ],
      },
      de: {
        title: 'Die besten Bars rund um den Wiener Westbahnhof (1150 & 1060)',
        headers: ['Bar / Lokal', 'Adresse & Distanz', 'Besonderheit / Vibe', 'Preis- & Deal-Highlight'],
        rows: [
          ['JO&JOE Vienna Rooftop', 'Europaplatz 1/6 (direkt am Westbahnhof)', '1.800 m² IKEA-Dachterrasse, Beer Wall & DJs', 'Lässige Rooftop-Preise · täglich 07:00–01:30'],
          ['Travelshack Vienna', 'Mariahilfer Gürtel 21 (3 Min. zu Fuß)', 'Legendäre Studenten- & Erasmus-Bar bis 04:00', '€2,50 Bier/Spritzer (17–19h) + 1+1 Longdrinks (19–23h)'],
          ['Hawidere (Burger & Bier)', 'Ullmannstraße 31 (1 U6-Station / 10 Min.)', 'Gemütliches Kult-Lokal · ca. 15 Craft-Zapfhähne', 'Bio- & vegane Burger plus starke Craft-Bier-Karte'],
          ['Dublin Irish Pub', 'Gumpendorfer Str. 93 (8 Min. in 1060)', 'Entspanntes Irish Pub in Mariahilf', 'So–Di 0,5L Bier €3,90 & Spritzer €4,90'],
          ['Weberknecht', 'Lerchenfelder Gürtel 47–49 (2 U6-Stationen)', 'Mehrstöckiger Gewölbekeller & Club', 'Rock-, Indie- & Clubnächte bis 06:00 Uhr'],
        ],
      },
    },
    internalLinks: {
      en: [
        { label: '1150 Westbahnhof Bar Deals', href: '/vienna/district/1150-westbahnhof/' },
        { label: 'JO&JOE Vienna Profile', href: '/bars/jo-and-joe-vienna/' },
        { label: 'Travelshack Deals', href: '/bars/travelshack/' },
        { label: 'Best Craft Beer Bars Vienna', href: '/blog/best-craft-beer-bars-vienna/' },
      ],
      de: [
        { label: 'Bar-Deals in 1150 Westbahnhof', href: '/de/wien/bezirk/1150-westbahnhof/' },
        { label: 'JO&JOE Wien Profil', href: '/de/bars/jo-and-joe-vienna/' },
        { label: 'Travelshack Deals', href: '/de/bars/travelshack/' },
        { label: 'Beste Craft Beer Bars Wien', href: '/de/blog/beste-craft-beer-bars-wien/' },
      ],
    },
    sections: {
      en: [
        {
          heading: 'Sunset Drinks Above IKEA + Budget Night Out 3 Minutes Away',
          body: 'You can build an entire effortless evening without leaving Westbahnhof: kick off with sunset views and a self-poured beer on JO&JOE’s 1,800 m² planted rooftop terrace (Europaplatz 1/6), then stroll three minutes down Mariahilfer Gürtel to Travelshack for 1+1 free long drinks (19:00–23:00), pool tables and karaoke until 04:00.',
        },
        {
          heading: 'Prefer Craft Beer Over Party Chaos? Walk to Hawidere or 1060',
          body: 'If you want great conversation, organic burgers and ~15 rotating craft beer taps instead of table-dancing, head 10 minutes south to Hawidere (Ullmannstraße 31) or walk up Mariahilfer Straße into 1060 for Ammutsøn Craft Beer Dive and Dublin Irish Pub’s €3.90 Sun–Tue beers.',
        },
      ],
      de: [
        {
          heading: 'Sunset über dem IKEA + Party-Deals 3 Minuten entfernt',
          body: 'Rund um den Westbahnhof lässt sich der ganze Abend perfekt ohne U-Bahn planen: Starte zum Sonnenuntergang auf der 1.800 m² großen JO&JOE Dachterrasse (Europaplatz 1/6) an der Self-Pour Beer Wall und spaziere danach in 3 Minuten ins Travelshack für 1+1 Longdrinks (19–23 Uhr) und Billard bis 04:00 Uhr.',
        },
        {
          heading: 'Lieber Craft Beer & Burger? Ab ins Hawidere oder nach 1060',
          body: 'Für entspannte Gespräche bei rund 15 Craft-Beer-Zapfhähnen und Top-Burgern liegt das Hawidere (Ullmannstraße 31) nur eine U6-Station entfernt — oder du schlenderst Richtung 1060 ins Ammutsøn bzw. ins Dublin Irish Pub (€3,90 Bier So–Di).',
        },
      ],
    },
    faqs: {
      en: [
        {
          q: 'Is the JO&JOE rooftop bar at Westbahnhof open to non-guests?',
          a: 'Yes! Anyone can take the elevator up to JO&JOE Vienna’s bar and 1,800 m² rooftop terrace above the green IKEA at Europaplatz 1/6 — no hostel stay required.',
        },
        {
          q: 'Which bar near Westbahnhof is open past 02:00?',
          a: 'Travelshack (Mariahilfer Gürtel 21) stays open until 04:00 Tue–Sat, and Weberknecht two U6 stops north stays open as late as 06:00 on club nights.',
        },
      ],
      de: [
        {
          q: 'Darf man ins JO&JOE Rooftop am Westbahnhof auch ohne Hotelzimmer?',
          a: 'Ja! Die Bar und die 1.800 m² Dachterrasse über dem IKEA am Europaplatz 1/6 sind täglich für alle Besucher frei zugänglich.',
        },
        {
          q: 'Welche Bar beim Westbahnhof hat nach 02:00 Uhr offen?',
          a: 'Das Travelshack (Mariahilfer Gürtel 21) hat Di–Sa bis 04:00 Uhr geöffnet, das Weberknecht zwei U6-Stationen weiter teils bis 06:00 Uhr.',
        },
      ],
    },
    sources: [
      'Official venue sites: joandjoe.com, travelshack.at, hawidere.at, weberknecht.at',
    ],
  },

  // TRAFFIC PAGE 4: Best Bar Deals in Vienna Every Day of the Week (Mon–Sun)
  {
    id: 'vienna-bar-deals-by-day',
    enSlug: 'vienna-bar-deals-by-day',
    deSlug: 'bar-deals-wien-nach-wochentag',
    updatedAt: '2026-12-17',
    image: '/assets/img/bars/santos-wieden.webp',
    kicker: { en: 'Mon–Sun Deal Calendar', de: 'Wochenkalender · Mo–So' },
    title: {
      en: 'Best Bar Deals in Vienna Every Day of the Week (Monday to Sunday Calendar)',
      de: 'Fortgehen in Wien von Montag bis Sonntag: Die besten Bar-Deals für jeden Wochentag',
    },
    seoTitle: {
      en: 'Best Vienna Bar Deals Mon–Sun (2027) | Monday Burgers, Tue Cocktails & Sun Quiz',
      de: 'Montag bis Sonntag Fortgehen Wien (2027) | Beste Bar-Deals pro Wochentag',
    },
    description: {
      en: 'Where to drink cheap in Vienna tonight? Day-by-day Monday to Sunday guide: €10 Burger Monday, Medical Tuesday, €0.50 Wing Wednesday, Prosecco Friday & Sunday Happy Hours.',
      de: 'Wo lohnt sich das Fortgehen heute in Wien? Unser Montag-bis-Sonntag Deal-Kalender: €10 Burger-Montag, Medical Tuesday, €0,50 Wing-Mittwoch, Prosecco Friday & Sonntags-Deals.',
    },
    intro: {
      en: 'Going out in Vienna on a Monday, Tuesday or Sunday can actually be twice as cheap — and half as crowded — as Saturday night. Here is your day-by-day Vienna bar-deal cheat sheet verified across our 69-bar database.',
      de: 'Montag, Dienstag oder Sonntag fortgehen in Wien spart oft 40–60% gegenüber dem Wochenende — ganz ohne Gedränge. Hier ist dein geprüfter Wochentags-Kalender mit den stärksten Aktionen von Montag bis Sonntag.',
    },
    venueSlugs: [
      'belushis',
      'the-short-hall',
      'downstairs-vienna',
      'ramien-bar-vienna',
      'vapiano-wien-mitte',
      'ganz-wien-neubau',
      'gravity-bar',
      'heartbeat-cocktail-bar',
    ],
    comparisonTable: {
      en: {
        title: 'Vienna Night-by-Night Best Bar Deals (Mon–Sun)',
        headers: ['Day', 'Top Verified Deals in Vienna', 'Best District'],
        rows: [
          ['Monday', 'Belushi’s €10 Burgers · The Short Hall €25 Stelze + Kozel Pint · Downstairs Happy Days (~€5.40 cocktails) · Miranda Champagne Monday · Four Bells Pub Quiz (19:00)', '1040, 1060, 1070, 1100'],
          ['Tuesday', 'Charlie P’s Medical Tuesday · ra’mien half-price cocktail night · Dublin Irish Pub €3.90 beer · Johnny’s Pub Quiz (19:00) · Cocktailbar Meeru €6.50 cocktails', '1040, 1060, 1070, 1090'],
          ['Wednesday', 'Belushi’s €0.50 Chicken Wings · Loco Bar Karaoke & hourly drinks · Downstairs Happy Days (~€5.40) · Vapiano Wien Mitte 1+1 Spritz (16–19h)', '1030, 1060, 1090, 1100'],
          ['Thursday', 'Shebeen Pub Quiz (19:00) · Vapiano 1+1 Spritz · Bar Pani Happy Hour (17–19h) · Cascade Bar After-Work Happy Hour (17–19h)', '1010, 1030, 1070, 1090'],
          ['Friday', 'Ganz Wien Prosecco Friday 2-for-1 (18–21h) · Heartbeat €5.50 cocktails (18–23h) · Gravity Bar €6.50 cocktails · Cocktailbar Meeru €6.50', '1010, 1040, 1070'],
          ['Saturday', 'Gravity Bar €6.50 weekend cocktails · Café Saadi €5.90 cocktails (19–24h) · Travelshack €2.50 early beer (17–19h) · Bukowski late 2-for-1 (23–00h)', '1040, 1070, 1150, 1160'],
          ['Sunday', 'Charlie P’s Sunday Jackpot Quiz (19:30) · Hard Rock Cafe 50% off Happy Hour · Dublin Irish Pub €3.90 beer · Heartbeat €5.50 cocktails (18–23h)', '1010, 1060, 1090'],
        ],
      },
      de: {
        title: 'Wiener Bar-Deals von Montag bis Sonntag im Überblick',
        headers: ['Wochentag', 'Stärkste geprüfte Deals in Wien', 'Top-Bezirke'],
        rows: [
          ['Montag', 'Belushi’s €10 Burger · The Short Hall €25 Stelze + Pint · Downstairs Happy Days (ca. €5,40) · Miranda Champagne Monday · Four Bells Pub Quiz (19h)', '1040, 1060, 1070, 1100'],
          ['Dienstag', 'Charlie P’s Medical Tuesday · ra’mien -50% Cocktails · Dublin Irish Pub €3,90 Bier · Johnny’s Pub Quiz (19h) · Meeru €6,50 Cocktails', '1040, 1060, 1070, 1090'],
          ['Mittwoch', 'Belushi’s €0,50 Chicken Wings · Loco Karaoke & Stundenpreise · Downstairs Happy Days (ca. €5,40) · Vapiano Wien Mitte 1+1 Spritz (16–19h)', '1030, 1060, 1090, 1100'],
          ['Donnerstag', 'Shebeen Pub Quiz (19h) · Vapiano 1+1 Spritz · Bar Pani Happy Hour (17–19h) · Cascade Bar Afterwork Happy Hour (17–19h)', '1010, 1030, 1070, 1090'],
          ['Freitag', 'Ganz Wien Prosecco Friday 2-für-1 (18–21h) · Heartbeat €5,50 Cocktails (18–23h) · Gravity Bar €6,50 · Cocktailbar Meeru €6,50', '1010, 1040, 1070'],
          ['Samstag', 'Gravity Bar €6,50 Wochenend-Cocktails · Café Saadi €5,90 (19–24h) · Travelshack €2,50 Bier (17–19h) · Bukowski 2-für-1 (23–00h)', '1040, 1070, 1150, 1160'],
          ['Sonntag', 'Charlie P’s Sunday Jackpot Quiz (19:30) · Hard Rock Cafe 50% Happy Hour · Dublin Irish Pub €3,90 Bier · Heartbeat €5,50 Cocktails (18–23h)', '1010, 1060, 1090'],
        ],
      },
    },
    internalLinks: {
      en: [
        { label: 'See Deals Active Right Now', href: '/' },
        { label: 'Cheap Cocktails Under €7', href: '/blog/cheap-cocktails-vienna/' },
        { label: 'Weekly Pub Quiz Calendar', href: '/blog/best-irish-pubs-pub-quiz-vienna/' },
        { label: '2-for-1 Drinks in Vienna', href: '/vienna/two-for-one-drinks/' },
      ],
      de: [
        { label: 'Jetzt aktive Deals anzeigen', href: '/de/' },
        { label: 'Günstige Cocktails unter €7', href: '/de/blog/guenstige-cocktails-wien/' },
        { label: 'Pub-Quiz Wochenkalender', href: '/de/blog/beste-irish-pubs-pub-quiz-wien/' },
        { label: '1+1 Gratis Drinks Wien', href: '/de/wien/1-plus-1-drinks/' },
      ],
    },
    sections: {
      en: [
        {
          heading: 'Monday to Wednesday: Vienna’s Secret Value Sweet Spot',
          body: 'Hospitality venues in Vienna actively discount quiet Mon–Wed nights to fill tables — which is why Monday (Downstairs ~€5.40 cocktails, Belushi’s €10 burgers, The Short Hall €25 Stelze + pint) and Wednesday (Belushi’s €0.50 wings, Vapiano 1+1 Spritz, Loco karaoke) consistently offer the steepest savings of the week.',
        },
        {
          heading: 'Weekend & Sunday Strategy (When Standard Happy Hours Pause)',
          body: 'Many corporate bars drop happy hours on Saturday and Sunday. Beat that trap by targeting all-week champions: Travelshack (€2.50 early beers daily), Café Saadi (€5.90 cocktails 7 nights a week), Bricks (~€5 cocktails 20:00–22:00 daily), Gravity Bar (€6.50 Fri–Sat), and Hard Rock Cafe Vienna + Heartbeat Cocktail Bar on Sundays.',
        },
      ],
      de: [
        {
          heading: 'Montag bis Mittwoch: Die größten Rabatte der ganzen Woche',
          body: 'Um ruhige Wochenanfänge zu füllen, geben Wiener Bars von Montag bis Mittwoch die stärksten Deals: Montags im Downstairs (~€5,40 Cocktails), im Belushi’s (€10 Burger) und The Short Hall (€25 Stelze + Pint); mittwochs bei €0,50 Wings im Belushi’s, 1+1 Spritz bei Vapiano Wien Mitte und Loco-Karaoke.',
        },
        {
          heading: 'Wochenende & Sonntag: Wo die Happy Hour trotzdem läuft',
          body: 'Auch wenn viele Business-Bars am Samstag pausieren, bleiben echte Dauerbrenner aktiv: Travelshack (€2,50 Bier täglich 17–19h), Café Saadi (€5,90 Cocktails täglich 19–24h), Gravity Bar (€6,50 Fr & Sa) sowie Hard Rock Cafe und Heartbeat am Sonntag.',
        },
      ],
    },
    faqs: {
      en: [
        {
          q: 'Which day of the week is cheapest to go out in Vienna?',
          a: 'Monday and Wednesday offer the highest concentration of steep food + drink specials (e.g. Downstairs ~€5.40 cocktails, Belushi’s €10 burgers / €0.50 wings, Vapiano 1+1 Spritz).',
        },
        {
          q: 'Are there good Sunday happy hours in Vienna?',
          a: 'Yes! Hard Rock Cafe Vienna (50% off selected drinks Sun–Fri), Heartbeat Cocktail Bar (€5.50 cocktails 18–23h), Dublin Irish Pub (€3.90 draft beer) and Charlie P’s Sunday Jackpot Quiz all run on Sundays.',
        },
      ],
      de: [
        {
          q: 'An welchem Wochentag ist Fortgehen in Wien am günstigsten?',
          a: 'Montag und Mittwoch bieten die dichtesten Rabatte — unter anderem Downstairs Happy Days (~€5,40), Belushi’s €10 Burger bzw. €0,50 Wings und Vapiano 1+1 Spritz.',
        },
        {
          q: 'Wo gibt es am Sonntag gute Happy Hours in Wien?',
          a: 'Im Hard Rock Cafe Wien (50% auf ausgewählte Drinks So–Fr), in der Heartbeat Cocktail Bar (ab €5,50), im Dublin Irish Pub (€3,90 Bier) sowie beim Sonntags-Quiz im Charlie P’s.',
        },
      ],
    },
    sources: [
      'Verified recurring weekly schedules across 69 Vienna bars listed on BarDeals.at',
    ],
  },

  // TRAFFIC PAGE 5: Late-Night Bars in Vienna Open Past 02:00 & 04:00
  {
    id: 'late-night-bars-vienna',
    enSlug: 'late-night-bars-vienna',
    deSlug: 'late-night-bars-wien',
    updatedAt: '2026-12-17',
    image: '/assets/img/bars/DAIQUIRISHOTOTHEK.png',
    kicker: { en: 'Open Past 02:00 · Night Owls', de: 'Late-Night Guide · Bis 06:00' },
    title: {
      en: 'Late-Night Bars in Vienna Open Past 02:00, 04:00 & 06:00 (2027 Guide)',
      de: 'Late-Night Bars in Wien: Wo du nach 02:00, 04:00 & bis 06:00 Uhr noch trinkst',
    },
    seoTitle: {
      en: 'Late-Night Bars in Vienna Open Until 04:00 & 06:00 (2027) | Bukowski, Kaktus & Loco',
      de: 'Bars lange offen Wien 2027 | Late-Night Lokale bis 04:00 & 06:00 Uhr',
    },
    description: {
      en: 'Still awake after 02:00 in Vienna? Verified late-night bars & pubs open until 04:00–06:00: Bukowski (06:00 daily), Café Europa (hot food until 04:00), Travelshack, Kaktus, Bricks, Loco & Chelsea.',
      de: 'Nach 02:00 Uhr noch unterwegs in Wien? Geprüfte Late-Night-Bars bis 04:00 & 06:00 Uhr: Bukowski (täglich 06:00), Café Europa (Küche bis 04:00), Travelshack, Kaktus, Bricks & Chelsea.',
    },
    intro: {
      en: 'Most cafés and upscale hotel bars in Vienna call last orders by 00:00 or 01:00. When you are still out at 02:30 looking for one more pint, cocktail or even hot food, these verified Vienna late-night bars keep pouring until 04:00 or 06:00 AM.',
      de: 'Wenn die meisten Lokale um Mitternacht schließen, laufen Wiens echte Nachtschwärmer-Bars erst richtig warm. Hier findest du geprüfte Bars mit Öffnungszeiten bis 04:00 oder 06:00 Uhr — inklusive warmer Küche bis 04:00 Uhr.',
    },
    venueSlugs: [
      'bukowski-the-pub',
      'travelshack',
      'kaktus-bar-vienna',
      'bricks-vienna',
      'loco-bar-vienna',
      'chelsea-vienna',
      'casablanca-vienna',
      'daiquiri-shotothek',
    ],
    comparisonTable: {
      en: {
        title: 'Vienna Late-Night Bars Sorted by Closing Time',
        headers: ['Bar & District', 'Closing Time', 'Late-Night Highlight', 'Nearest Night Transit'],
        rows: [
          ['Bukowski The Pub (1070 · Siebensterngasse 8)', 'Daily until 06:00', 'Grungy dive pub + late 23:00–00:00 2-for-1 Happy Hour', 'U3 Volkstheater / Night Bus N46'],
          ['Rhiz & Weberknecht (1080/1160 · Gürtel)', 'Fri–Sat until 06:00', 'Gürtel electronic & rock arch institutions', 'U6 Josefstädter Straße (24h wknd)'],
          ['Café Europa (1070 · Zollergasse 8)', 'Thu–Sat 04:00 · Sun–Wed 02:00', 'Legendary Neubau hotspot with hot kitchen until 04:00!', 'U3 Neubaugasse (24h wknd)'],
          ['Kaktus Bar (1010 · Seitenstettengasse 5)', 'Daily until 04:00', 'High-energy Bermudadreieck party bar & shots', 'U1/U4 Schwedenplatz (24h wknd)'],
          ['Travelshack (1150 · Mariahilfer Gürtel 21)', 'Tue–Sat 04:00 · Sun–Mon 02:00', 'International party bar, pool & budget shots', 'U3/U6 Westbahnhof (24h wknd)'],
          ['Bricks (1020 · Taborstraße 38)', 'Thu–Sat until 04:00', 'Vaulted cellar dancebar + 20–22h cocktail happy hour', 'U2 Taborstraße / Tram 2'],
          ['Loco Bar (1090 · Währinger Gürtel)', 'Mon–Sat until 04:00', 'Student arches dancefloor & budget drinks', 'U6 Nussdorfer / Währinger Str.'],
          ['Chelsea (1080 · Lerchenfelder Gürtel)', 'Daily until 04:00', 'Indie/rock arches & British pints all night', 'U6 Thaliastraße (24h wknd)'],
        ],
      },
      de: {
        title: 'Wiener Late-Night-Bars sortiert nach Sperrstunde',
        headers: ['Bar & Bezirk', 'Geöffnet bis', 'Late-Night Highlight', 'Nacht-Öffis'],
        rows: [
          ['Bukowski The Pub (1070 · Siebensterngasse 8)', 'Täglich bis 06:00', 'Kult-Pub in Neubau + 23–00h 2-für-1 Happy Hour', 'U3 Volkstheater / Nachtbus N46'],
          ['Rhiz & Weberknecht (1080/1160 · Gürtel)', 'Fr–Sa bis 06:00', 'Gürtel-Kultclubs für Elektronik & Alternative', 'U6 Josefstädter Str. (24h WE)'],
          ['Café Europa (1070 · Zollergasse 8)', 'Do–Sa 04:00 · So–Mi 02:00', 'Neubau-Institution mit warmer Küche bis 04:00 Uhr!', 'U3 Neubaugasse (24h WE)'],
          ['Kaktus Bar (1010 · Seitenstettengasse 5)', 'Täglich bis 04:00', 'Bermudadreieck Party-Bar & Shots bis in die Früh', 'U1/U4 Schwedenplatz (24h WE)'],
          ['Travelshack (1150 · Mariahilfer Gürtel 21)', 'Di–Sa 04:00 · So–Mo 02:00', 'Internationale Partybar, Billard & günstige Shots', 'U3/U6 Westbahnhof (24h WE)'],
          ['Bricks (1020 · Taborstraße 38)', 'Do–Sa bis 04:00', 'Gewölbekeller-Dancebar + 20–22h Happy Hour', 'U2 Taborstraße / Bim 2'],
          ['Loco Bar (1090 · Währinger Gürtel)', 'Mo–Sa bis 04:00', 'Studenten-Party unter den U6-Bögen', 'U6 Währinger / Nussdorfer Str.'],
          ['Chelsea (1080 · Lerchenfelder Gürtel)', 'Täglich bis 04:00', 'Indie-Rock & britische Biere die ganze Nacht', 'U6 Thaliastraße (24h WE)'],
        ],
      },
    },
    internalLinks: {
      en: [
        { label: 'Late-Night Deals Filter', href: '/vienna/late-night-happy-hour/' },
        { label: 'Vienna Gürtel Bars Guide', href: '/blog/guertel-bars-vienna/' },
        { label: 'Bermudadreieck Bar Guide', href: '/blog/bermudadreieck-vienna-bar-guide/' },
        { label: 'Bukowski The Pub (06:00)', href: '/bars/bukowski-the-pub/' },
      ],
      de: [
        { label: 'Late-Night Bars Filter', href: '/de/wien/late-night-bars/' },
        { label: 'Gürtel Bars Guide Wien', href: '/de/blog/guertel-bars-wien/' },
        { label: 'Bermudadreieck Guide', href: '/de/blog/bermudadreieck-wien-bars-guide/' },
        { label: 'Bukowski The Pub (06:00)', href: '/de/bars/bukowski-the-pub/' },
      ],
    },
    sections: {
      en: [
        {
          heading: 'Where to Drink Until 06:00 AM (Plus Hot Food at 03:30)',
          body: 'In Neubau (1070), Bukowski The Pub on Siebensterngasse 8 is Vienna’s undisputed 06:00 AM dive-bar legend — seven nights a week, no dress code, and a 23:00–00:00 2-for-1 warm-up. Just around the corner on Zollergasse 8, Café Europa serves full hot kitchen food until 04:00 AM on Thu–Sat, saving countless Vienna nights from ending at a kebab stand.',
        },
        {
          heading: 'Getting Home Safe: Vienna’s 24-Hour Weekend U-Bahn',
          body: 'On Friday nights, Saturday nights and nights before Austrian public holidays, all five Vienna U-Bahn lines (U1–U6) run every 15 minutes right through the night. Sunday through Thursday, Vienna’s NightLine buses (N-lines) run every 30 minutes across every district.',
        },
      ],
      de: [
        {
          heading: 'Bis 06:00 Uhr trinken — und um 03:30 noch warm essen',
          body: 'In Neubau (1070) ist das Bukowski in der Siebensterngasse 8 sieben Tage die Woche bis 06:00 Uhr morgens geöffnet (inklusive 2-für-1 Happy Hour von 23–00 Uhr). Gleich ums Eck in der Zollergasse 8 serviert das legendäre Café Europa von Donnerstag bis Samstag sogar bis 04:00 Uhr warme Küche.',
        },
        {
          heading: 'Sicher heimkommen: Nacht-U-Bahn & NightLine',
          body: 'In den Nächten auf Samstag, Sonntag und Feiertage fahren alle Wiener U-Bahn-Linien im 15-Minuten-Takt die ganze Nacht durch. Unter der Woche bringen dich die NightLine-Busse im 30-Minuten-Takt nach Hause.',
        },
      ],
    },
    faqs: {
      en: [
        {
          q: 'Which bar in Vienna stays open until 06:00 AM every day?',
          a: 'Bukowski The Pub (Siebensterngasse 8, 1070 Neubau) stays open daily from 16:00 until 06:00 AM.',
        },
        {
          q: 'Where can I get drinks AND hot food at 03:00 AM in Vienna?',
          a: 'Café Europa on Zollergasse 8 (1070 Neubau) keeps its kitchen open until 04:00 AM on Thursday, Friday and Saturday nights.',
        },
      ],
      de: [
        {
          q: 'Welche Bar in Wien hat jeden Tag bis 06:00 Uhr offen?',
          a: 'Das Bukowski The Pub in der Siebensterngasse 8 (1070 Neubau) hat täglich von 16:00 bis 06:00 Uhr geöffnet.',
        },
        {
          q: 'Wo gibt es um 03:00 Uhr nachts in Wien noch Drinks UND warmes Essen?',
          a: 'Im Café Europa in der Zollergasse 8 (1070 Neubau) ist die Küche von Donnerstag bis Samstag bis 04:00 Uhr morgens geöffnet.',
        },
      ],
    },
    sources: [
      'Official venue sites: bukowskithepub.at, kaktusbar.at, bricks.co.at, chelsea.co.at, locobar.at, wien.info',
    ],
  },

  // CLUSTER SPOKE 1: Best Bars to Watch Champions League in Vienna
  {
    id: 'watch-champions-league-vienna',
    enSlug: 'best-bars-watch-champions-league-vienna',
    deSlug: 'champions-league-schauen-wien',
    updatedAt: '2026-12-16',
    image: '/assets/img/bars/meinz-bar.webp',
    kicker: { en: 'Champions League · Vienna', de: 'Champions League Wien' },
    title: {
      en: 'Best Bars to Watch Champions League in Vienna (2027): Sky, Canal+ & Midweek Deals',
      de: 'Champions League schauen in Wien (2027): Die besten Bars mit Sky, Canal+ & Deals',
    },
    seoTitle: {
      en: 'Best Bars to Watch Champions League in Vienna 2027 | Sky & Canal+ Pubs',
      de: 'Champions League schauen Wien 2027 | Beste Sportsbars & Pubs (Sky & Canal+)',
    },
    description: {
      en: 'Where to watch Tuesday & Wednesday UEFA Champions League 18:45 and 21:00 kick-offs in Vienna — Sky Austria & Canal+ split explained, top bars & midweek food deals.',
      de: 'Wo du Dienstag & Mittwoch UEFA Champions League (18:45 & 21:00 Uhr) in Wien schaust: Sky & Canal+ Rechte-Überblick, Top-Bars & Wings/Burger-Deals.',
    },
    intro: {
      en: 'Watching UEFA Champions League football in Vienna on Tuesday and Wednesday nights takes a bit of local know-how: Austria splits TV rights across Sky Sport Austria and Canal+ on Wednesdays (before DAZN takes over the bulk of matches from summer 2027). Here are the most reliable Vienna bars for 18:45 and 21:00 European nights — paired with midweek pint and wing deals.',
      de: 'Dienstag und Mittwoch um 18:45 und 21:00 Uhr fiebert Wien mit der Königsklasse mit. Wichtig: Bis Sommer 2027 zeigt Sky Sport Austria alle Dienstags- und fast alle Mittwochsspiele, während Canal+ ein exklusives Top-Mittwochsspiel hält (ab Sommer 2027 übernimmt DAZN den Großteil). Hier sind die zuverlässigsten Bars in Wien.',
    },
    venueSlugs: [
      'meinz-sportsbar',
      'belushis',
      'admiral-arena-prater',
      'charlie-ps',
      'munchy-urban-kitchen-sports',
      'the-long-hall',
      'pointers-vienna',
      'chelsea-vienna',
    ],
    comparisonTable: {
      en: {
        title: 'Best Vienna Bars for Midweek UEFA Champions League (18:45 & 21:00 CET)',
        headers: ['Venue & District', 'Broadcast / Setup', 'Midweek Deal Highlight', 'Booking Tip'],
        rows: [
          ['MEINZ Sportsbar (1010 · Seitenstettengasse 5)', 'Sky & DAZN · Central Bermudadreieck', 'Cocktails, burgers & group tables', 'Book 48h ahead for 21:00 knockout ties'],
          ["Belushi's Vienna (1100 · Columbusgasse 16)", 'Multi-screen international sports bar', 'Daily 17–21h Happy Hour + Wed €0.50 Wings', 'Great walk-in capacity for 18:45 games'],
          ['ADMIRAL Arena Prater (1020 · Perspektivstr. 141)', '42 m² & 15 m² giant LED walls', 'Stadium atmosphere + big group tables', 'Best for Simulcast (Konferenz) & knockouts'],
          ["Charlie P's (1090 · Währinger Str. 3)", '8 big TVs · English & international crowd', 'Cellar Bar Happy Hour + Medical Tuesday', 'Arrive 45–60 min before kick-off'],
          ['Munchy (1010 · Franz-Josefs-Kai 57)', 'HD screens with sound + 60-seat fan room', 'Handmade Austrian beef smashburgers until 22:00', 'Reserve private fan room for supporter groups'],
          ['Chelsea (1080 · Lerchenfelder Gürtel)', 'Cult football arches · 1080/U6', 'Fair Gürtel pint prices & passionate fans', 'Iconic for Austrian & English club fans'],
        ],
      },
      de: {
        title: 'Die besten Bars für Champions League Dienstag & Mittwoch in Wien',
        headers: ['Lokal & Bezirk', 'Übertragung / Setup', 'Wochentags-Deal', 'Reservierungs-Tipp'],
        rows: [
          ['MEINZ Sportsbar (1010 · Seitenstettengasse 5)', 'Sky & DAZN mitten im Bermudadreieck', 'Cocktails, Burger & Gruppentische', 'Für K.o.-Spiele 48h vorher reservieren'],
          ["Belushi's Vienna (1100 · Columbusgasse 16)", 'Internationale Multi-Screen Sportsbar', 'Täglich 17–21h Happy Hour + Mi €0,50 Wings', 'Ideal schon für den 18:45-Anpfiff'],
          ['ADMIRAL Arena Prater (1020 · Perspektivstr. 141)', '42 m² & 15 m² riesige LED-Wände', 'Stadion-Feeling & große Gruppentische', 'Perfekt für die Konferenz & Finals'],
          ["Charlie P's (1090 · Währinger Str. 3)", '8 große TVs · Internationales Publikum', 'Cellar Bar Happy Hour + Medical Tuesday', '45–60 Min. vor Anpfiff da sein'],
          ['Munchy (1010 · Franz-Josefs-Kai 57)', 'HD-Screens mit Ton + 60er Fan-Raum', 'Frische Smashburger bis 22:00 Uhr', 'Clubraum für Fangruppen buchbar'],
          ['Chelsea (1080 · Lerchenfelder Gürtel)', 'Kult-Fußball-Lokal in den U6-Bögen', 'Faire Gürtel-Bierpreise & echte Fans', 'Top-Stimmung bei Topspielen'],
        ],
      },
    },
    internalLinks: {
      en: [
        { label: 'Best Sports Bars in Vienna (Hub)', href: '/blog/best-sports-bars-vienna/' },
        { label: 'Premier League Bars Vienna', href: '/blog/best-bars-watch-premier-league-vienna/' },
        { label: 'Bars with Big Screens Vienna', href: '/blog/best-bars-big-screens-vienna/' },
        { label: 'MEINZ Sportsbar (1010)', href: '/bars/meinz-sportsbar/' },
      ],
      de: [
        { label: 'Beste Sportsbars in Wien (Hub)', href: '/de/blog/beste-sportsbars-wien/' },
        { label: 'Premier League schauen Wien', href: '/de/blog/premier-league-schauen-wien/' },
        { label: 'Bars mit Großbildschirm Wien', href: '/de/blog/bars-mit-grossbildschirm-wien/' },
        { label: 'MEINZ Sportsbar (1010)', href: '/de/bars/meinz-sportsbar/' },
      ],
    },
    sections: {
      en: [
        {
          heading: 'Austria Champions League TV Rights Explained (Sky, Canal+ & 2027/28 DAZN Shift)',
          body: 'Through the end of the 2026/27 season, Sky Sport Austria carries every Tuesday Champions League match plus 8 of 9 Wednesday fixtures and the Final, while Canal+ Austria holds one exclusive first-pick Wednesday match each round. Always check Wednesday listings ahead of time if you are chasing a specific Wednesday blockbuster — bars with multi-provider setups like ADMIRAL Arena Prater, MEINZ Sportsbar and Belushi’s are your safest bets.\n\nFrom the 2027/28 season (summer 2027), DAZN becomes Austria’s main Champions League broadcaster (186 matches), Sky retains the exclusive Tuesday top pick, and Puls 4 / Joyn carries the free-TV Final.',
        },
        {
          heading: 'Best 18:45 Early Kick-Off + Happy Hour Strategy',
          body: 'Because the early Champions League slot kicks off at 18:45 CET — right in the middle of Vienna’s best after-work happy hours — you can save heavily on your first two rounds. Belushi’s Vienna runs its daily 17:00–21:00 Happy Hour (2-for-1 spirits, €10–€12 beer jugs) right through the early match plus €0.50 Wing Wednesdays. In the 1st district, grab an early pint at Pickwick’s or MEINZ before the 21:00 headline match begins.',
        },
      ],
      de: [
        {
          heading: 'Champions League TV-Rechte in Österreich: Sky, Canal+ & ab Sommer 2027 DAZN',
          body: 'Bis Ende der Saison 2026/27 zeigt Sky Sport Austria alle Dienstags-Spiele, 8 von 9 Mittwochs-Spielen sowie die Konferenz, während Canal+ jede Spielwoche ein exklusives Mittwochs-Topspiel überträgt. Gerade am Mittwoch lohnt daher ein kurzer Blick aufs Lokal-Programm — große Sportsbars wie ADMIRAL Arena Prater, MEINZ und Belushi’s bieten die beste Abdeckung.\n\nAb der Saison 2027/28 (Sommer 2027) übernimmt DAZN den Großteil der Königsklasse (186 Spiele), Sky behält das exklusive Dienstags-Topspiel und das Finale läuft im Free-TV auf Puls 4 / Joyn.',
        },
        {
          heading: 'Perfekt getimt: 18:45-Anpfiff mitten in der Happy Hour',
          body: 'Die frühen Champions-League-Partien um 18:45 Uhr fallen direkt in die besten Wiener Happy Hours: Im Belushi’s beim Hauptbahnhof läuft täglich von 17:00–21:00 Uhr die Happy Hour (1+1 Drinks, Bierkrüge) und am Mittwoch gibt es zusätzlich €0,50 Chicken Wings — perfekt für den kompletten Fußballabend bis 23:00 Uhr.',
        },
      ],
    },
    faqs: {
      en: [
        {
          q: 'Where can I watch Wednesday Canal+ Champions League games in Vienna?',
          a: 'Call or message dedicated multi-provider sports bars like ADMIRAL Arena Prater (1020), MEINZ Sportsbar (1010), Hendricks (1020) or Belushi’s (1100) on matchday morning to confirm the exclusive Wednesday Canal+ fixture.',
        },
        {
          q: 'Do Vienna sports bars show both the 18:45 and 21:00 Champions League kick-offs?',
          a: 'Yes — all major Vienna sports bars show both the 18:45 early games and the 21:00 main matches, often showing the Sky Konferenz (simulcast) on secondary screens.',
        },
      ],
      de: [
        {
          q: 'Wo kann man in Wien das exklusive Canal+ Mittwochsspiel schauen?',
          a: 'Große Sportsbars wie die ADMIRAL Arena Prater (1020), MEINZ Sportsbar (1010), Hendricks (1020) oder Belushi’s (1100) decken Top-Spiele ab — am Spieltag kurz anrufen oder reservieren lohnt sich immer.',
        },
        {
          q: 'Zeigen Wiener Sportsbars sowohl 18:45 als auch 21:00 Uhr Spiele?',
          a: 'Ja, alle großen Sportsbars starten rechtzeitig zum 18:45-Anpfiff und zeigen danach das 21:00-Hauptspiel sowie die Konferenz.',
        },
      ],
    },
    sources: [
      'Sky Sport Austria, Canal+ Austria & Joyn 2025–2027 UEFA Champions League Rights Announcements',
      'Official venue sites: admiralarenaprater.at, meinz.at, urbankitchen.at, belushis.com, charlieps.at',
    ],
  },

  // CLUSTER SPOKE 2: Best Bars to Watch Premier League in Vienna
  {
    id: 'watch-premier-league-vienna',
    enSlug: 'best-bars-watch-premier-league-vienna',
    deSlug: 'premier-league-schauen-wien',
    updatedAt: '2026-12-16',
    image: '/assets/img/bars/The-Long-Hall-Bar-Vienna.webp',
    kicker: { en: 'Premier League · Weekend Football', de: 'Premier League Wien' },
    title: {
      en: 'Best Bars to Watch Premier League in Vienna (2027): English Commentary, Brunch & Fan Clubs',
      de: 'Premier League schauen in Wien (2027): Die besten Pubs mit englischem Ton & Brunch',
    },
    seoTitle: {
      en: 'Best Bars to Watch Premier League in Vienna 2027 | Arsenal, Liverpool & Sky Pubs',
      de: 'Premier League schauen Wien 2027 | Beste Irish Pubs & Sportsbars',
    },
    description: {
      en: 'Where to watch weekend English Premier League football in Vienna: Saturday 13:30 CET brunch + pints, English commentary & supporter pubs (The Long Hall, Charlie P’s, Molly Darcy’s, Belushi’s & Pointers).',
      de: 'Wo du am Wochenende englische Premier League in Wien schaust: 13:30-Anpfiff mit Brunch & Pint, englischer Kommentar & Fan-Pubs (Long Hall, Charlie P’s, Molly Darcy’s, Belushi’s & Pointers).',
    },
    intro: {
      en: 'Saturday 13:30 CET early kick-offs, packed 16:00 fixtures and Super Sunday derbies feel right at home in Vienna’s Irish pubs and international sports bars — many pairing live Sky Sport Premier League feeds with full English breakfasts, pints of Guinness and lively supporter crowds.',
      de: 'Samstags ab 13:30 Uhr und am Super Sunday verwandeln sich Wiens Irish Pubs und Sportsbars in kleine englische Stadien — inklusive Full Irish Breakfast, frischem Guinness und oft auch englischem Live-Kommentar.',
    },
    venueSlugs: [
      'the-long-hall',
      'charlie-ps',
      'molly-darcys-vienna',
      'belushis',
      'pointers-vienna',
      'the-short-hall',
      'flanagans-vienna',
      'shebeen-vienna',
    ],
    comparisonTable: {
      en: {
        title: 'Best Vienna Pubs for Weekend Premier League Football',
        headers: ['Pub / Bar & District', 'Premier League Highlight', 'Weekend Food & Drink', 'Best For'],
        rows: [
          ['The Long Hall (1080 · Florianigasse 2)', '8 indoor screens + outdoor screen · Supporter favorite', 'Weekend brunch, Irish breakfast & pints', 'Arsenal / Celtic fans & Saturday 13:30 brunch'],
          ["Charlie P's (1090 · Währinger Str. 3)", 'Premier League + English commentary on 8 big TVs', 'Famous burgers, Guinness & Cellar Bar Happy Hour', 'Expats, students & Super Sunday crowds'],
          ["Molly Darcy's (1010 · Teinfaltstraße 6)", 'Big-screen Premier League near Rathaus/Schottentor', 'Classic pub grub & Guinness on tap', 'Central 1010 historic pub atmosphere'],
          ["Belushi's Vienna (1100 · Columbusgasse 16)", 'International sports bar by Hauptbahnhof', 'Daily 17–21h Happy Hour & beer jugs', 'Travelers & late Saturday 18:30 games'],
          ['Pointers (1040 · Resselgasse 5)', 'Sky Sport partner · 3 flat-screens + 3 big screens', 'Gourmet burgers & large Karlsplatz patio', 'TU Wien / 1040 groups & sunny Sundays'],
          ["Flanagan's (1010 · Schwarzenbergstr. 1–3)", 'Irish-owned classic · English & Scottish football', 'Traditional Irish stew, fish & chips & pints', 'Tourists & 1st-district derby atmosphere'],
        ],
      },
      de: {
        title: 'Die besten Pubs für Premier League am Wochenende in Wien',
        headers: ['Pub / Bar & Bezirk', 'Premier-League-Vorteil', 'Essen & Drinks', 'Ideal für'],
        rows: [
          ['The Long Hall (1080 · Florianigasse 2)', '8 Indoor-Screens + Outdoor-Screen', 'Wochenend-Brunch, Irish Breakfast & Pints', 'Samstag 13:30 Anpfiff & Fan-Atmosphäre'],
          ["Charlie P's (1090 · Währinger Str. 3)", 'Premier League inkl. englischem Kommentar (8 TVs)', 'Top Burger, Guinness & Cellar Happy Hour', 'Expats, Studierende & Super Sunday'],
          ["Molly Darcy's (1010 · Teinfaltstraße 6)", 'Große Leinwand beim Rathaus/Schottentor', 'Klassisches Pub-Food & frisches Guinness', 'Zentrales 1010 Pub-Flair'],
          ["Belushi's Vienna (1100 · Columbusgasse 16)", 'Internationale Sportsbar am Hauptbahnhof', 'Täglich 17–21h Happy Hour & Bierkrüge', 'Reisende & späte Samstagsspiele (18:30)'],
          ['Pointers (1040 · Resselgasse 5)', 'Sky Sport Partner · 3 Flat- + 3 Großbildschirme', 'Burger & großer Schanigarten am Karlsplatz', 'Gruppen in 1040 & sonnige Sonntage'],
          ["Flanagan's (1010 · Schwarzenbergstr. 1–3)", 'Irisch geführter Klassiker in 1010', 'Irish Stew, Fish & Chips & Guinness', 'Derbys im 1. Bezirk'],
        ],
      },
    },
    internalLinks: {
      en: [
        { label: 'Best Irish Pubs in Vienna', href: '/blog/best-irish-pubs-pub-quiz-vienna/' },
        { label: 'Champions League Bars Vienna', href: '/blog/best-bars-watch-champions-league-vienna/' },
        { label: 'Best Sports Bars in Vienna (Hub)', href: '/blog/best-sports-bars-vienna/' },
        { label: 'The Long Hall (1080)', href: '/bars/the-long-hall/' },
      ],
      de: [
        { label: 'Beste Irish Pubs in Wien', href: '/de/blog/beste-irish-pubs-pub-quiz-wien/' },
        { label: 'Champions League schauen Wien', href: '/de/blog/champions-league-schauen-wien/' },
        { label: 'Beste Sportsbars in Wien (Hub)', href: '/de/blog/beste-sportsbars-wien/' },
        { label: 'The Long Hall (1080)', href: '/de/bars/the-long-hall/' },
      ],
    },
    sections: {
      en: [
        {
          heading: 'Saturday 13:30 CET Early Kick-Offs: Brunch + First Pint',
          body: 'Not every Vienna bar opens in time for the 13:30 CET Saturday Premier League kick-off. Your most reliable early-opening options are The Long Hall (1080, famous for its weekend brunch), Charlie P’s (1090), Molly Darcy’s (1010), Flanagan’s (1010) and Pointers (1040). Booking a booth ahead of big six clashes (North London Derby, Liverpool vs. Man City) guarantees a direct sightline.',
        },
        {
          heading: 'Finding English Commentary & Multiple Matches at 16:00',
          body: 'Because Sky Sport Austria broadcasts Premier League fixtures with dual audio tracks, Irish pubs like Charlie P’s, The Long Hall, The Short Hall and Shebeen frequently run English commentary for headline clashes — and split different rooms or TV banks so you can catch simultaneous 16:00 kick-offs.',
        },
      ],
      de: [
        {
          heading: 'Samstag 13:30 Uhr Anpfiff: Brunch & erstes Pint',
          body: 'Viele normale Bars öffnen erst am späten Nachmittag — für das frühe 13:30-Premier-League-Spiel am Samstag sind The Long Hall (1080, inkl. Wochenend-Brunch), Charlie P’s (1090), Molly Darcy’s (1010), Flanagan’s (1010) und Pointers (1040) die sichersten Adressen.',
        },
        {
          heading: 'Englischer Kommentar & 16:00-Parallelspiele',
          body: 'Gerade bei Top-Derbys (Arsenal, Liverpool, Man United, Chelsea) schalten viele Wiener Irish Pubs wie Charlie P’s, The Long Hall und Shebeen auf englischen Originalton — und verteilen zeitgleiche 16:00-Uhr-Spiele auf verschiedene Screen-Zonen.',
        },
      ],
    },
    faqs: {
      en: [
        {
          q: 'Which bars in Vienna show Premier League with English commentary?',
          a: 'Charlie P’s (1090), The Long Hall (1080), Molly Darcy’s (1010), Flanagan’s (1010) and Belushi’s (1100) regularly show major Premier League matches with English audio.',
        },
        {
          q: 'Which Vienna pub opens early enough for the 13:30 Saturday Premier League match?',
          a: 'The Long Hall (1080), Molly Darcy’s (1010), Flanagan’s (1010), Pointers (1040) and Charlie P’s (1090) are all open well ahead of 13:30 CET kick-offs.',
        },
      ],
      de: [
        {
          q: 'Welche Wiener Bars zeigen Premier League mit englischem Kommentar?',
          a: 'Charlie P’s (1090), The Long Hall (1080), Molly Darcy’s (1010), Flanagan’s (1010) und Belushi’s (1100) zeigen Top-Spiele regelmäßig mit englischem Ton.',
        },
        {
          q: 'Welche Pubs öffnen am Samstag früh genug für den 13:30-Anpfiff?',
          a: 'The Long Hall (1080), Molly Darcy’s (1010), Flanagan’s (1010), Pointers (1040) und Charlie P’s (1090) sind rechtzeitig vor 13:30 Uhr geöffnet.',
        },
      ],
    },
    sources: [
      'Official pub schedules: thelonghall.at, charlieps.at, mollydarcys.at, pointers.at, belushis.com, flanagans.at',
    ],
  },

  // CLUSTER SPOKE 4: Best Bars to Watch Formula 1 in Vienna
  {
    id: 'watch-formula-1-vienna',
    enSlug: 'best-bars-watch-formula-1-vienna',
    deSlug: 'formel-1-schauen-wien',
    updatedAt: '2026-12-16',
    image: '/assets/img/bars/Champions_Bar.webp',
    kicker: { en: 'Formula 1 · Motorsport Sunday', de: 'Formel 1 Wien' },
    title: {
      en: 'Where to Watch Formula 1 in Vienna (2027): Best Bars with Live Sound & Commentary',
      de: 'Formel 1 schauen in Wien (2027): Die besten Bars mit Live-Ton & Kommentar',
    },
    seoTitle: {
      en: 'Where to Watch Formula 1 in Vienna 2027 | Live Sound, Sky & Race Sundays',
      de: 'Formel 1 schauen Wien 2027 | Beste Bars & Sportsbars mit Live-Ton',
    },
    description: {
      en: 'Best bars in Vienna showing Formula 1 Grand Prix races live with commentary: Munchy (1010), Hendricks (1020), MEINZ Sportsbar, Pointers, Belushi’s & Golden Harp Meidling.',
      de: 'Die besten Bars zum Formel-1-Schauen in Wien mit Ton & Kommentar: Munchy (1010), Hendricks Praterstern (1020), MEINZ, Pointers, Belushi’s & Golden Harp Meidling.',
    },
    intro: {
      en: 'Formula 1 without engine audio and live commentary is only half a race. Whether it is a classic European 15:00 CET Sunday lights-out or a late-evening Austin, Vegas or Mexico Grand Prix, these verified Vienna sports bars actually turn the sound up for F1.',
      de: 'Formel 1 ohne Sound und Live-Kommentar macht nur halb so viel Spaß. Ob klassischer europäischer Sonntag-Start um 15:00 Uhr oder Abendrennen aus Austin und Mexiko — diese geprüften Wiener Sportsbars zeigen die Königsklasse des Motorsports live.',
    },
    venueSlugs: [
      'munchy-urban-kitchen-sports',
      'hendricks-sportsbar-vienna',
      'meinz-sportsbar',
      'pointers-vienna',
      'belushis',
      'golden-harp-meidling',
      'the-long-hall',
      'shebeen-vienna',
    ],
    comparisonTable: {
      en: {
        title: 'Best Vienna Sports Bars for Formula 1 Race Sundays',
        headers: ['Venue & District', 'F1 Setup & Broadcast', 'Food & Drink Pairing', 'Hours / Overseas GP Tip'],
        rows: [
          ['Munchy (1010 · Franz-Josefs-Kai 57)', 'HD screens with sound + 60-seat fan room', 'Fresh Austrian-beef smashburgers & wings until 22:00', 'Daily 12:00–00:00 (great for 15:00 & 20:00 GPs)'],
          ['Hendricks (1020 · Bahnhof Praterstern)', 'Dedicated F1 & MotoGP via Sky & DAZN', 'Coffee, cold pints & sports-bar snacks', 'Sa–Su 10:00–02:00 (ideal for early/late GPs!)'],
          ['MEINZ Sportsbar (1010 · Seitenstettengasse 5)', 'F1 on Sky/DAZN in Bermudadreieck', 'Burgers, cocktails & draft beer', 'Reserve if race clashes with big football'],
          ['Pointers (1040 · Resselgasse 5)', 'Sky Sport across 3 flat- + 3 big screens', 'Burgers & Karlsplatz terrace', 'Call ahead when football overlaps'],
          ["Belushi's Vienna (1100 · Columbusgasse 16)", 'Multi-zone screens · International F1 fans', 'Daily 17–21h Happy Hour for evening GPs', 'Top pick for Americas night races'],
          ['The Golden Harp (1120 · Meidlinger Hauptstr. 82)', 'Big-screen F1 + neighbourhood pub vibe', 'Guinness & hearty pub food', 'Opens 10:00 daily for early Asian/Aussie GPs'],
        ],
      },
      de: {
        title: 'Die besten Bars zum Formel-1-Schauen in Wien',
        headers: ['Lokal & Bezirk', 'F1-Setup & Sender', 'Essen & Drinks', 'Öffnungszeiten / Übersee-Rennen'],
        rows: [
          ['Munchy (1010 · Franz-Josefs-Kai 57)', 'HD-Screens mit Ton + 60er Fan-Club-Raum', 'Frische Smashburger & Wings bis 22:00 Uhr', 'Täglich 12:00–00:00 (ideal für 15h & 20h GPs)'],
          ['Hendricks (1020 · Bahnhof Praterstern)', 'Fokus auf F1 & MotoGP via Sky & DAZN', 'Kaffee, Bier & Snacks direkt am Praterstern', 'Sa–So 10:00–02:00 (auch für frühe/späte GPs!)'],
          ['MEINZ Sportsbar (1010 · Seitenstettengasse 5)', 'Formel 1 über Sky/DAZN im Bermudadreieck', 'Burger, Cocktails & Fassbier', 'Bei Fußball-Überschneidung kurz reservieren'],
          ['Pointers (1040 · Resselgasse 5)', 'Sky Sport auf 3 Flat- + 3 Großbildschirmen', 'Burger & Schanigarten beim Karlsplatz', 'Kurz anrufen bei parallelen Spielen'],
          ["Belushi's Vienna (1100 · Columbusgasse 16)", 'Multi-Zone Screens · Internationale F1-Fans', 'Täglich 17–21h Happy Hour für Abendrennen', 'Top für USA-/Mexiko-Abendrennen'],
          ['The Golden Harp (1120 · Meidlinger Hauptstr. 82)', 'Großbild-F1 & gemütliches Pub-Flair', 'Guinness & Pub-Küche', 'Ab 10:00 geöffnet (ideal für frühe Rennen)'],
        ],
      },
    },
    internalLinks: {
      en: [
        { label: 'Bars with Big Screens Vienna', href: '/blog/best-bars-big-screens-vienna/' },
        { label: 'Best Sports Bars in Vienna (Hub)', href: '/blog/best-sports-bars-vienna/' },
        { label: 'Munchy Sports Bar (1010)', href: '/bars/munchy-urban-kitchen-sports/' },
        { label: 'Hendricks Praterstern (1020)', href: '/bars/hendricks-sportsbar-vienna/' },
        { label: 'MEINZ Sportsbar (1010)', href: '/bars/meinz-sportsbar/' },
      ],
      de: [
        { label: 'Bars mit Großbildschirm Wien', href: '/de/blog/bars-mit-grossbildschirm-wien/' },
        { label: 'Beste Sportsbars in Wien (Hub)', href: '/de/blog/beste-sportsbars-wien/' },
        { label: 'Munchy Sportsbar (1010)', href: '/de/bars/munchy-urban-kitchen-sports/' },
        { label: 'Hendricks Praterstern (1020)', href: '/de/bars/hendricks-sportsbar-vienna/' },
        { label: 'MEINZ Sportsbar (1010)', href: '/de/bars/meinz-sportsbar/' },
      ],
    },
    sections: {
      en: [
        {
          heading: 'Why Sound & Screen Priority Matter on F1 Sundays',
          body: 'When a 15:00 CET European Grand Prix overlaps with a Premier League or Austrian Bundesliga fixture, standard pubs often mute Formula 1 on a side TV. Dedicated motorsport-friendly spots like Munchy (1010, Franz-Josefs-Kai 57) and Hendricks Café & Sportsbar at Praterstern (1020) are much better choices — Hendricks even opens at 10:00 on Sundays and runs until 02:00, making it ideal for both morning Asian races and late American Grands Prix.',
        },
        {
          heading: 'Watching Austrian GP (Spielberg) & Evening Races with Groups',
          body: 'During the Austrian Grand Prix weekend in late June and title-deciding autumn races (Austin, Mexico City, São Paulo, Abu Dhabi), tables fill fast. Munchy offers a bookable 60-person fan room right by U2/U4 Schottenring, while Belushi’s Vienna pairs late 20:00/21:00 Americas races directly with its 17:00–21:00 daily Happy Hour.',
        },
      ],
      de: [
        {
          heading: 'Warum Ton-Priorität am Formel-1-Sonntag entscheidend ist',
          body: 'Wenn ein europäischer Grand Prix um 15:00 Uhr zeitgleich mit Fußball läuft, drehen klassische Pubs die Formel 1 oft leise. Motorsport-freundliche Sportsbars wie das Munchy (1010, Franz-Josefs-Kai 57) und das Hendricks am Praterstern (1020, Sa–So schon ab 10:00 bis 02:00 Uhr geöffnet!) sind hier klar im Vorteil — sowohl für frühe Übersee-Rennen als auch für späte Abend-GPs.',
        },
        {
          heading: 'Österreich-GP & Abendrennen in Gruppen genießen',
          body: 'Beim Heim-Grand-Prix in Spielberg oder bei späten Herbstrennen (Austin, Mexiko, Brasilien) lohnt frühes Reservieren: Im Munchy beim Schottenring gibt es sogar einen eigenen Fan-Raum für bis zu 60 Personen, und im Belushi’s laufen Abendrennen direkt nach der täglichen 17:00–21:00 Happy Hour.',
        },
      ],
    },
    faqs: {
      en: [
        {
          q: 'Which bar in Vienna shows Formula 1 with full sound?',
          a: 'Munchy (1010, Franz-Josefs-Kai 57) and Hendricks Café & Sportsbar (1020, Praterstern) are Vienna’s most reliable venues for live Formula 1 with commentary. Message or call ahead on big football Sundays to lock in an audio zone.',
        },
        {
          q: 'Where can I watch late-night F1 races (USA / Mexico / Las Vegas) in Vienna?',
          a: 'Hendricks (open until 02:00 daily) and Belushi’s Vienna (1100, open late with daily 17:00–21:00 Happy Hour) are top choices for evening Americas Grand Prix broadcasts.',
        },
      ],
      de: [
        {
          q: 'Welche Bar in Wien zeigt Formel 1 garantiert mit Ton?',
          a: 'Das Munchy (1010, Franz-Josefs-Kai 57) und das Hendricks (1020, Praterstern) zählen zu den zuverlässigsten Formel-1-Adressen mit Live-Ton. Bei parallelen Top-Fußballspielen kurz per Telefon/WhatsApp reservieren.',
        },
        {
          q: 'Wo laufen späte Formel-1-Rennen (USA, Mexiko, Brasilien) in Wien?',
          a: 'Das Hendricks am Praterstern (bis 02:00 Uhr geöffnet) und das Belushi’s am Hauptbahnhof sind ideal für späte Abendrennen.',
        },
      ],
    },
    sources: [
      'Official venue websites: urbankitchen.at, hendricks.at, meinz.at, pointers.at, goldenharp1120.at, belushis.com',
    ],
  },

  // CLUSTER SPOKE 5: Best Bars with Big Screens in Vienna
  {
    id: 'bars-big-screens-vienna',
    enSlug: 'best-bars-big-screens-vienna',
    deSlug: 'bars-mit-grossbildschirm-wien',
    updatedAt: '2026-12-16',
    image: '/assets/img/bars/admiral-arena.webp',
    kicker: { en: 'LED Walls & Group Viewing', de: 'Großbildschirme & LED-Wände' },
    title: {
      en: 'Best Bars with Big Screens in Vienna (2027): Giant LED Walls, Projectors & Outdoor Viewing',
      de: 'Beste Bars mit Großbildschirm in Wien (2027): LED-Wände, Leinwände & Gastgarten',
    },
    seoTitle: {
      en: 'Bars with Big Screens in Vienna 2027 | 42m² LED Walls & Group Sightlines',
      de: 'Bars mit Großbildschirm Wien 2027 | LED-Wände, Beamer & Public Viewing',
    },
    description: {
      en: 'Compare Vienna’s biggest bar screens for football, NFL & F1: ADMIRAL Arena Prater (42 m² LED wall), Pointers, The Long Hall (outdoor screen), Munchy, Gasthaus Napoleon & Champions.',
      de: 'Die größten Screens & Leinwände in Wiener Bars im Vergleich: ADMIRAL Arena Prater (42 m² LED-Wand), Pointers, The Long Hall (Outdoor), Munchy, Gasthaus Napoleon & Champions.',
    },
    intro: {
      en: 'Nothing ruins a knockout match or Super Bowl faster than squinting at a tiny TV from across a crowded bar. This guide ranks Vienna’s best viewing setups purely on screen hardware, giant LED walls, outdoor garden viewing and clear group sightlines.',
      de: 'Nichts verdirbt ein Finale schneller als ein winziger Fernseher in der Ecke. Hier vergleichen wir Wiens beste Lokale gezielt nach Screen-Größe, riesigen LED-Wänden, Outdoor-Leinwänden und Sichtlinien für Gruppen.',
    },
    venueSlugs: [
      'admiral-arena-prater',
      'pointers-vienna',
      'the-long-hall',
      'munchy-urban-kitchen-sports',
      'gasthaus-napoleon-vienna',
      'charlie-ps',
      'champions-sports-bar',
    ],
    comparisonTable: {
      en: {
        title: 'Vienna Big-Screen Hardware & Viewing Comparison',
        headers: ['Venue & District', 'Screen Hardware / Size', 'Outdoor Screen?', 'Group Capacity'],
        rows: [
          ['ADMIRAL Arena Prater (1020)', '42 m² main LED wall + 15 m² secondary LED wall', 'Indoor stadium hall', 'Up to 150+ guests'],
          ['Pointers (1040 · Karlsplatz)', '3 flat-screens + 3 large projection screens', 'Huge Schanigarten', '10–80 guests'],
          ['The Long Hall (1080 · Josefstadt)', '8 indoor screens + dedicated outdoor screen', 'Yes — outdoor viewing', '10–100 guests'],
          ['Munchy (1010 · Schottenring)', 'Multi-HD screen banks with full room sound', 'Indoor + 60-seat fan room', '10–60 guests'],
          ['Gasthaus Napoleon (1220 · Kagran)', '3 very large tournament screens + extra audio', 'Sprawling beer garden', '10–150 guests'],
          ["Charlie P's (1090 · Schottentor)", '8 large TVs across pub & cellar zones', 'Indoor multi-zone', '10–100 guests'],
          ['Champions Sports Bar (1010 · Parkring)', 'Multiple big screens & surround audio booths', 'Indoor Marriott venue', '10–80 guests'],
        ],
      },
      de: {
        title: 'Wiener Großbildschirm- & LED-Wand-Vergleich',
        headers: ['Lokal & Bezirk', 'Screen-Hardware / Größe', 'Outdoor-Screen?', 'Gruppengröße'],
        rows: [
          ['ADMIRAL Arena Prater (1020)', '42 m² Haupt-LED-Wand + 15 m² zweite LED-Wand', 'Indoor Arena-Halle', 'Bis 150+ Gäste'],
          ['Pointers (1040 · Karlsplatz)', '3 Flat-Screens + 3 Großbild-Leinwände', 'Großer Schanigarten', '10–80 Gäste'],
          ['The Long Hall (1080 · Josefstadt)', '8 Indoor-Screens + eigener Outdoor-Screen', 'Ja — Outdoor-Bereich', '10–100 Gäste'],
          ['Munchy (1010 · Schottenring)', 'Mehrere HD-Screens mit vollem Raumton', 'Indoor + 60er Fan-Raum', '10–60 Gäste'],
          ['Gasthaus Napoleon (1220 · Kagran)', '3 sehr große Turnier-Screens + Zusatz-Boxen', 'Riesiger Gastgarten', '10–150 Gäste'],
          ["Charlie P's (1090 · Schottentor)", '8 große TVs über Pub & Kellerbar', 'Indoor Multi-Zone', '10–100 Gäste'],
          ['Champions Sports Bar (1010 · Parkring)', 'Mehrere Groß-Screens & Sound-Boxen', 'Indoor (Marriott)', '10–80 Gäste'],
        ],
      },
    },
    internalLinks: {
      en: [
        { label: 'Best Sports Bars in Vienna (Hub)', href: '/blog/best-sports-bars-vienna/' },
        { label: 'Formula 1 Bars Vienna', href: '/blog/best-bars-watch-formula-1-vienna/' },
        { label: 'Champions League Bars Vienna', href: '/blog/best-bars-watch-champions-league-vienna/' },
        { label: 'Group Bookings (10–150 Guests)', href: '/vienna/group-bookings/' },
      ],
      de: [
        { label: 'Beste Sportsbars in Wien (Hub)', href: '/de/blog/beste-sportsbars-wien/' },
        { label: 'Formel 1 schauen Wien', href: '/de/blog/formel-1-schauen-wien/' },
        { label: 'Champions League schauen Wien', href: '/de/blog/champions-league-schauen-wien/' },
        { label: 'Gruppenbuchung (10–150 Personen)', href: '/de/wien/gruppenbuchung/' },
      ],
    },
    sections: {
      en: [
        {
          heading: 'Biggest Screen in Vienna: ADMIRAL Arena Prater (42 m² LED Wall)',
          body: 'Nothing in Vienna comes close to the sheer scale of ADMIRAL Arena Prater (1020): its 42 m² main LED wall and 15 m² second LED wall deliver crystal-clear stadium visibility from every seat in the house, making it the #1 choice for Champions League finals, World Cup/Euro knockouts and big corporate groups.',
        },
        {
          heading: 'Best Central & Outdoor Big-Screen Setups',
          body: 'Inside the Ring and inner districts, Pointers (1040, 3 flat-screens + 3 big screens) and The Long Hall (1080, 8 indoor screens + outdoor viewing screen) give groups clean angles without leaving the center. For warm summer tournaments across the Danube in 1220, Gasthaus Napoleon combines a sprawling beer garden with large tournament screens and classic Austrian food.',
        },
      ],
      de: [
        {
          heading: 'Größter Screen Wiens: ADMIRAL Arena Prater (42 m² LED-Wand)',
          body: 'Bei der reinen Größe ist die ADMIRAL Arena Prater (1020) konkurrenzlos: Mit einer 42 m² Haupt-LED-Wand und einer zusätzlichen 15 m² LED-Wand hast du von jedem Tisch aus perfektes Stadion-Feeling — ideal für Finals, große Turniere und Firmengruppen.',
        },
        {
          heading: 'Beste zentrale & Outdoor-Screens in Wien',
          body: 'Zentral in der Stadt überzeugen Pointers beim Karlsplatz (3 Flat- + 3 Großbildschirme) und The Long Hall in der Josefstadt (8 Indoor-Screens + Outdoor-Screen). Für Sommer-Turniere im 22. Bezirk punktet das Gasthaus Napoleon am Kagraner Platz mit riesigem Gastgarten und Großbildschirmen.',
        },
      ],
    },
    faqs: {
      en: [
        {
          q: 'Which bar has the single largest screen in Vienna?',
          a: 'ADMIRAL Arena Prater (1020, Perspektivstraße 141) features a massive 42 m² LED wall plus a 15 m² secondary LED wall — the largest indoor sports-bar screen in Vienna.',
        },
        {
          q: 'Which Vienna bars have outdoor big screens for summer football?',
          a: 'The Long Hall (1080, dedicated outdoor screen) and Gasthaus Napoleon (1220, large beer garden tournament screens) are top summer choices.',
        },
      ],
      de: [
        {
          q: 'Welche Bar hat den größten Bildschirm in Wien?',
          a: 'Die ADMIRAL Arena Prater (1020) besitzt mit einer 42 m² LED-Wand plus 15 m² Zusatz-LED-Wand die größte Indoor-Sportsbar-Fläche Wiens.',
        },
        {
          q: 'Wo gibt es in Wien Outdoor-Screens für Sommer-Turniere?',
          a: 'The Long Hall (1080, eigener Outdoor-Screen) und das Gasthaus Napoleon (1220, großer Gastgarten bei Großereignissen) sind beliebte Sommer-Adressen.',
        },
      ],
    },
    sources: [
      'Official venue sites: admiralarenaprater.at, pointers.at, thelonghall.at, urbankitchen.at, napoleon.wien, charlieps.at',
    ],
  },

  // 6. BATCH 2: Best Student Bars in Vienna (Uni Wien, TU & WU Campus Guide)
  {
    id: 'best-student-bars-vienna',
    enSlug: 'best-student-bars-vienna',
    deSlug: 'beste-studentenbars-wien',
    updatedAt: '2026-12-15',
    image: '/assets/img/bars/pointers.webp',
    kicker: { en: 'Student Nightlife · Vienna', de: 'Studentenbars Wien' },
    title: {
      en: 'Best Student Bars in Vienna (2027): Uni Wien, TU & WU Budget Nightlife Guide',
      de: 'Die besten Studentenbars in Wien (2027): Uni Wien, TU & WU Budget-Guide',
    },
    seoTitle: {
      en: 'Best Student Bars in Vienna 2027 | Cheap Drinks Near Uni Wien, TU & WU',
      de: 'Beste Studentenbars Wien 2027 | Günstig trinken bei Uni Wien, TU & WU',
    },
    description: {
      en: 'Top student and Erasmus bars in Vienna near Uni Wien, TU Wien and WU: hourly drink deals at Loco, €2.50 Travelshack beers, Charlie P’s, Pointers & Das Sägewerk.',
      de: 'Die besten Studenten- & Erasmus-Bars in Wien rund um Uni Wien, TU und WU: Loco-Stundenpreise, €2,50 Bier im Travelshack, Charlie P’s, Pointers & Sägewerk.',
    },
    intro: {
      en: 'With nearly 200,000 university students across Uni Wien, TU Wien, BOKU and WU, Vienna has an unbeatable budget nightlife scene — if you know which campus hubs still pour €2.50 beers, €0.90–€2.90 early drinks and student meal combos.',
      de: 'Mit fast 200.000 Studierenden an Uni Wien, TU, BOKU und WU hat Wien eine legendäre Studenten-Beisl- und Bar-Szene. Hier findest du die besten Lokale pro Campus mit echten Budget-Deals, Karaoke-Nächten und günstigen Pints.',
    },
    venueSlugs: [
      'loco-bar-vienna',
      'travelshack',
      'charlie-ps',
      'pointers-vienna',
      'das-saegewerk',
      'belushis',
      'downstairs-vienna',
      'look-bar-vienna',
    ],
    comparisonTable: {
      en: {
        title: 'Best Vienna Student Bars by University & Deal',
        headers: ['Bar & District', 'Closest Campus', 'Headline Student Deal', 'Best Night / Vibe'],
        rows: [
          ['Loco Bar (1090 · Währinger Gürtel)', 'Uni Wien / BOKU / U6', 'Staggered hourly prices from 19:00 (~€0.90–€2.90 early)', 'Wed Karaoke & Erasmus party'],
          ['Travelshack (1150 · Mariahilfer Gürtel)', 'All campuses (U3/U6)', '€2.50 beer & spritzer (17–19h) + 1+1 long drinks', 'International & Erasmus hub'],
          ["Charlie P's (1090 · Währinger Str. 3)", 'Uni Wien (2 min walk)', 'Cellar Bar Happy Hour + Medical Tuesday nights', 'Tue student night & Sun Quiz'],
          ['Pointers (1040 · Resselgasse 5)', 'TU Wien / Karlsplatz', 'Mon–Fri 16:00–18:00 Beer & Sprizz Happy Hour', 'After-lecture patio & burgers'],
          ['Das Sägewerk (1090 · Währinger Str. 21)', 'Uni Wien / Altes AKH', 'Build-your-own pizzas & burgers (~€7–€12) + fair pints', 'Classic campus hangout'],
          ['Downstairs (1060 · Theobaldgasse 15)', 'TU / Academy / Mariahilf', 'Mon & Wed Happy Days cocktails (~€5.40–€6.50)', 'Cosy cellar & billiards'],
        ],
      },
      de: {
        title: 'Die besten Wiener Studentenbars nach Campus & Deal',
        headers: ['Bar & Bezirk', 'Nächster Campus', 'Studenten-Deal', 'Bester Abend / Vibe'],
        rows: [
          ['Loco Bar (1090 · Währinger Gürtel)', 'Uni Wien / BOKU / U6', 'Stundenpreise ab 19:00 Uhr (früh ab ca. €0,90–€2,90)', 'Mi Karaoke & Erasmus-Party'],
          ['Travelshack (1150 · Mariahilfer Gürtel)', 'Alle Unis (U3/U6)', '€2,50 Bier & Spritzer (17–19h) + 1+1 Longdrinks', 'International & Erasmus-Treff'],
          ["Charlie P's (1090 · Währinger Str. 3)", 'Uni Wien (2 Min. zu Fuß)', 'Cellar Bar Happy Hour + Medical Tuesday', 'Dienstag & Sonntags-Quiz'],
          ['Pointers (1040 · Resselgasse 5)', 'TU Wien / Karlsplatz', 'Mo–Fr 16:00–18:00 Bier & Sprizz Happy Hour', 'Schanigarten & Burger nach VO'],
          ['Das Sägewerk (1090 · Währinger Str. 21)', 'Uni Wien / Altes AKH', 'Ankreuz-Pizza & Burger (ca. €7–€12) + faire Drinks', 'Kult-Lokal direkt bei der Uni'],
          ['Downstairs (1060 · Theobaldgasse 15)', 'TU / Mariahilf', 'Mo & Mi Happy Days Cocktails (ca. €5,40–€6,50)', 'Gemütlicher Keller & Billard'],
        ],
      },
    },
    internalLinks: {
      en: [
        { label: 'All Vienna Student Bars', href: '/vienna/student-bars/' },
        { label: 'Cheap Drinks Under €4', href: '/vienna/cheap-drinks/' },
        { label: '1090 Alsergrund Bars', href: '/vienna/district/1090-alsergrund/' },
        { label: 'Vienna Drink Prices 2027', href: '/blog/beer-and-drink-prices-vienna/' },
      ],
      de: [
        { label: 'Alle Studentenbars Wien', href: '/de/wien/studentenbars/' },
        { label: 'Günstig trinken Wien', href: '/de/wien/guenstig-trinken/' },
        { label: 'Bars in 1090 Alsergrund', href: '/de/wien/bezirk/1090-alsergrund/' },
        { label: 'Bier- & Getränkepreise Wien', href: '/de/blog/bier-und-getraenkepreise-wien/' },
      ],
    },
    sections: {
      en: [
        {
          heading: 'Uni Wien (9th District / Schottentor): The Classic Student Corridor',
          body: 'Walk five minutes up Währinger Straße from the main University of Vienna building and you hit the city’s densest student strip. Start with a build-your-own pizza and budget spritzer at Das Sägewerk (Währinger Straße 21), move down the street to Charlie P’s for the cellar bar happy hour or Medical Tuesday, and finish under the U6 arches at Loco Bar — Vienna’s rite-of-passage student bar famous for hourly staggered prices starting at 19:00.',
        },
        {
          heading: 'TU Wien (Karlsplatz / 4th District): Pubs & Patio Beers',
          body: 'TU Wien students practically own Resselgasse and Schleifmühlgasse after lectures. Pointers Vienna (Resselgasse 5) runs a weekday 16:00–18:00 Beer & Sprizz Happy Hour with a big Schanigarten right next to Karlsplatz. Two blocks further into Wieden, Four Bells and Johnny’s Pub host packed Monday and Tuesday pub quizzes, while Downstairs in nearby 1060 pours Monday & Wednesday Happy Days cocktails from around €5.40.',
        },
        {
          heading: 'WU Wien & International / Erasmus Crowd',
          body: 'WU students in the 2nd district often kick off warm evenings around Praterstern and the Donaukanal, then ride the U-Bahn straight to Vienna’s two big Erasmus magnets: Travelshack (1150, Mariahilfer Gürtel) for €2.50 early beers and 1+1 free long drinks, or Belushi’s at Hauptbahnhof (1100) for daily 2-for-1 spirits, beer pong and €10 Burger Mondays.',
        },
      ],
      de: [
        {
          heading: 'Uni Wien (9. Bezirk / Schottentor): Die klassische Studenten-Meile',
          body: 'Nur wenige Gehminuten vom Hauptgebäude der Uni Wien entfernt liegen echte Institutionen: Im Sägewerk (Währinger Straße 21) kreuzt du deine Pizza oder deinen Burger selbst am Bestellzettel an, im Charlie P’s gleich ums Eck warten Cellar-Bar Happy Hour und Medical Tuesday, und für die späte Runde geht es unter die U6-Bögen ins Loco — berühmt für gestaffelte Stundenpreise ab 19:00 Uhr.',
        },
        {
          heading: 'TU Wien (Karlsplatz / 4. Bezirk): Schanigarten & Pub-Abende',
          body: 'Rund um Karlsplatz und Freihausviertel starten viele TU-Studierende direkt im Pointers (Resselgasse 5) bei der Mo–Fr Bier- & Sprizz-Happy-Hour (16:00–18:00 Uhr). Gleich ums Eck in der Schleifmühlgasse locken Four Bells und Johnny’s Pub mit wöchentlichen Pub-Quizzes, und im nahen Downstairs (1060) gibt es montags und mittwochs Happy-Days-Cocktails ab ca. €5,40.',
        },
        {
          heading: 'WU Wien & Erasmus-Szene: Wo ganz Wien zusammenkommt',
          body: 'Vom Campus WU im 2. Bezirk bist du schnell am Donaukanal oder per U-Bahn in Wiens größten internationalen Studententreffs: im Travelshack am Mariahilfer Gürtel (€2,50 Bier & Spritzer von 17–19 Uhr, danach 1+1 Longdrinks) oder im Belushi’s am Hauptbahnhof (1+1 Longdrinks, Beer Pong und €10 Burger-Montag).',
        },
      ],
    },
    faqs: {
      en: [
        {
          q: 'Which bar in Vienna has the cheapest drinks for students?',
          a: 'Loco Bar (1090, hourly staggered prices starting at 19:00) and Travelshack (1150, €2.50 beers & spritzers from 17:00–19:00 followed by 1+1 long drinks) are widely considered the best-value student bars in Vienna.',
        },
        {
          q: 'Where do Erasmus students go out in Vienna?',
          a: 'Travelshack (1150), Loco Bar (1090), Charlie P’s (1090, especially Tuesdays & Sunday Quiz), and Belushi’s (1100) are Vienna’s top English-friendly Erasmus hubs.',
        },
      ],
      de: [
        {
          q: 'Wo sind die Drinks für Studenten in Wien am günstigsten?',
          a: 'Die Loco Bar am Währinger Gürtel (gestaffelte Stundenpreise ab 19:00 Uhr) und das Travelshack am Mariahilfer Gürtel (€2,50 Bier & Spritzer 17–19 Uhr + 1+1 Longdrinks) gehören zu den günstigsten Studentenbars Wiens.',
        },
        {
          q: 'Wo gehen Erasmus-Studierende in Wien am liebsten fort?',
          a: 'Travelshack (1150), Loco Bar (1090), Charlie P’s (1090) und Belushi’s (1100) sind die bekanntesten internationalen Studenten-Treffpunkte in Wien.',
        },
      ],
    },
    sources: [
      'Official websites & schedules: locobar.at, travelshack.at, charlieps.at, pointers.at, dassaegewerk.at',
      'Vienna University Student Nightlife Guides (home4students.at, wienuncovered.com)',
    ],
  },

  // 7. BATCH 2: Donaukanal Bars & Beach Clubs Guide
  {
    id: 'donaukanal-bars-vienna',
    enSlug: 'donaukanal-bars-vienna',
    deSlug: 'donaukanal-bars-wien',
    updatedAt: '2026-12-15',
    image: '/assets/img/bars/jojoe-vienna-restaurant-bar.webp',
    kicker: { en: 'Waterfront Guide · Donaukanal', de: 'Sommer-Guide · Donaukanal' },
    title: {
      en: 'Donaukanal Bars & Beach Clubs in Vienna: Strandbar Herrmann, Badeschiff, Tel Aviv Beach & More',
      de: 'Donaukanal Bars & Beach Clubs in Wien: Strandbar Herrmann, Badeschiff, Tel Aviv Beach & Co.',
    },
    seoTitle: {
      en: 'Best Donaukanal Bars in Vienna (2027): Hours, Addresses & Budget Tips',
      de: 'Donaukanal Bars Wien (2027) | Strandbar Herrmann, Badeschiff & Blumenwiese',
    },
    description: {
      en: 'Complete guide to Vienna’s Donaukanal waterfront bars: Strandbar Herrmann, Badeschiff, Tel Aviv Beach (NENI) & Die Blumenwiese — addresses, hours, U-Bahn stops & nearby happy hours.',
      de: 'Die besten Bars am Wiener Donaukanal: Strandbar Herrmann, Badeschiff, Tel Aviv Beach (NENI) & Die Blumenwiese — mit Adressen, Öffnungszeiten, U-Bahn & Happy-Hour-Tipps.',
    },
    intro: {
      en: 'From April through September, Vienna’s Donaukanal transforms into an urban beachfront lined with sand, deck chairs, street art and sunset Spritzers. Here is how the four iconic canal bars compare — plus nearby indoor happy hours when the weather turns.',
      de: 'Zwischen April und September verwandelt sich der Wiener Donaukanal in Wiens längste Freiluft-Bar mit Sand, Liegestühlen, Street Art und Sunset-Spritzern. Hier findest du die 4 wichtigsten Locations im Vergleich — plus nahe Happy Hours für den perfekten Start.',
    },
    venueSlugs: ['das-loft-vienna', 'pickwicks-pub', 'casablanca-vienna', 'heartbeat-cocktail-bar'],
    comparisonTable: {
      en: {
        title: 'Top 4 Vienna Donaukanal Bars Compared',
        headers: ['Venue', 'Location & U-Bahn', 'Typical Hours (Season)', 'Vibe & Highlight'],
        rows: [
          ['Strandbar Herrmann', 'Herrmannpark, 1030 · U1/U4 Schwedenplatz / Tram 1,2', 'Mo–Fr 14–02 · Sa–Su 10–02 (Apr–Sep)', 'Real sand, deck chairs, DJs & Sunday yoga'],
          ['Badeschiff Wien', 'Franz-Josefs-Kai 4, 1010 · U1/U4 Schwedenplatz', 'Mo–Fr 16–01 · Sa–Su 12–01 (Year-round ship)', 'Floating ship, outdoor pool deck & winter curling'],
          ['Tel Aviv Beach (NENI)', 'Obere Donaustr. 65, 1020 · U2/U4 Schottenring', 'Mo–Th 16–24 · Fr–Su 12–24 (Apr–Sep)', 'Levantine street food (NENI), sand & sunset cocktails'],
          ['Die Blumenwiese', 'Höhe Obere Donaustr. 100, 1020 · U1 Nestroyplatz', 'Mo–Th 16–23 · Fr 16–00 · Sa 14–00 · Su 14–22', 'Trendy beach club, lounge sofas & DJ after-work'],
        ],
      },
      de: {
        title: 'Die 4 beliebtesten Bars am Donaukanal im Vergleich',
        headers: ['Lokal', 'Adresse & U-Bahn', 'Öffnungszeiten (Saison)', 'Vibe & Highlight'],
        rows: [
          ['Strandbar Herrmann', 'Herrmannpark, 1030 · U1/U4 Schwedenplatz / Tram 1,2', 'Mo–Fr 14–02 · Sa–So 10–02 (Apr–Sep)', 'Sandstrand, Liegestühle, DJs & Sonntags-Yoga'],
          ['Badeschiff Wien', 'Franz-Josefs-Kai 4, 1010 · U1/U4 Schwedenplatz', 'Mo–Fr 16–01 · Sa–So 12–01 (Ganzjährig)', 'Schwimmendes Schiff, Pool-Deck & Winter-Eisstock'],
          ['Tel Aviv Beach (NENI)', 'Obere Donaustr. 65, 1020 · U2/U4 Schottenring', 'Mo–Do 16–24 · Fr–So 12–24 (Apr–Sep)', 'NENI-Küche (Hummus, Falafel), Sand & Cocktails'],
          ['Die Blumenwiese', 'Höhe Obere Donaustr. 100, 1020 · U1 Nestroyplatz', 'Mo–Do 16–23 · Fr 16–00 · Sa 14–00 · So 14–22', 'Trendiger Beach Club, Lounges & Afterwork-DJs'],
        ],
      },
    },
    internalLinks: {
      en: [
        { label: '1010 Innere Stadt Bars', href: '/vienna/district/1010-innere-stadt/' },
        { label: '1020 Leopoldstadt Bars', href: '/vienna/district/1020-leopoldstadt/' },
        { label: 'Bermudadreieck Bar Guide', href: '/blog/bermudadreieck-vienna-bar-guide/' },
        { label: 'Best Rooftop Bars Vienna', href: '/blog/best-rooftop-bars-vienna/' },
      ],
      de: [
        { label: 'Bars in 1010 Innere Stadt', href: '/de/wien/bezirk/1010-innere-stadt/' },
        { label: 'Bars in 1020 Leopoldstadt', href: '/de/wien/bezirk/1020-leopoldstadt/' },
        { label: 'Bermudadreieck Guide', href: '/de/blog/bermudadreieck-wien-bars-guide/' },
        { label: 'Beste Rooftop-Bars Wien', href: '/de/blog/beste-rooftop-bars-wien/' },
      ],
    },
    sections: {
      en: [
        {
          heading: 'How the Donaukanal Season Works (Weather & Timing Tips)',
          body: 'Three of Vienna’s four headline canal beach clubs — Strandbar Herrmann, Tel Aviv Beach and Die Blumenwiese — are strictly seasonal (typically April through September/October) and close or reduce hours during heavy rain. Badeschiff Wien, moored right below Schwedenplatz, is the reliable year-round exception with indoor decks and winter curling.\n\nOn sunny Thursdays and Fridays, deck chairs fill up fast after 17:30. Arrive before 17:00 or walk a few hundred meters north toward Schottenring for extra space.',
        },
        {
          heading: 'Smart Budget Trick: Combine Canal Sunset + Bermudadreieck Happy Hour',
          body: 'Donaukanal beach bars rarely offer formal happy-hour discounts, so cocktails and Spritzers sit at standard central Vienna prices. Many locals pair a sunset drink along the water with a 3-minute stroll across Franz-Josefs-Kai into the Bermudadreieck (1010): Heartbeat Cocktail Bar runs a 5-hour happy hour (cocktails from €5.50), Pickwick’s offers a 18:00–19:00 and 23:00–00:00 Beer Happy Hour, and Casablanca pours 0.5L Zwickl beer for €4.10 from 21:00–01:00.',
        },
        {
          heading: 'Getting Between Bars Easily on Foot',
          body: 'The entire stretch from Strandbar Herrmann (Urania) past Badeschiff (Schwedenplatz) and Die Blumenwiese up to Tel Aviv Beach (Schottenring) is a flat, scenic 18–20 minute waterside promenade packed with graffiti murals — making it one of Europe’s easiest summer bar-hopping walks.',
        },
      ],
      de: [
        {
          heading: 'Saison, Wetter & beste Uhrzeit am Donaukanal',
          body: 'Strandbar Herrmann, Tel Aviv Beach und Die Blumenwiese sind klassische Schönwetter-Lokale von April bis September/Oktober — bei Regen bleiben Außenbereiche oft geschlossen. Das Badeschiff beim Schwedenplatz hingegen läuft ganzjährig mit Indoor-Bars und Winterprogramm.\n\nAn sonnigen Donnerstagen und Freitagen sind die Liegestühle ab 17:30 Uhr schnell voll: Wer vor 17:00 Uhr kommt, ergattert die besten Plätze direkt am Wasser.',
        },
        {
          heading: 'Spar-Tipp: Sunset am Kanal + Happy Hour im Bermudadreieck',
          body: 'Die Beach Clubs am Kanal bieten kaum klassische Happy Hours. Ein beliebter Wiener Ablauf: Den Sonnenuntergang beim Spritzer am Wasser genießen und danach in 3 Minuten über den Franz-Josefs-Kai ins Bermudadreieck (1010) wechseln — etwa für Cocktails ab €5,50 in der Heartbeat Cocktail Bar, Bier-Happy-Hour im Pickwick’s oder €4,10 Zwickl-Bier ab 21:00 Uhr im Casablanca.',
        },
        {
          heading: 'Perfekt zu Fuß kombinierbar',
          body: 'Vom Herrmannpark bei der Urania über Badeschiff und Blumenwiese bis zum Tel Aviv Beach beim Schottenring spazierst du gemütlich in rund 20 Minuten direkt entlang der Street-Art-Promenade — ideal für spontanes Bar-Hopping im Sommer.',
        },
      ],
    },
    faqs: {
      en: [
        {
          q: 'When do the Donaukanal beach bars open in Vienna?',
          a: 'Seasonal beach bars like Strandbar Herrmann, Tel Aviv Beach and Die Blumenwiese typically open in April and stay open through September (weather permitting). Badeschiff Wien operates year-round.',
        },
        {
          q: 'Which U-Bahn stop is best for Donaukanal bars?',
          a: 'Schwedenplatz (U1/U4) puts you within 2–5 minutes of Badeschiff, Strandbar Herrmann and Die Blumenwiese. Schottenring (U2/U4) is closest to Tel Aviv Beach.',
        },
      ],
      de: [
        {
          q: 'Wann öffnen die Strandbars am Donaukanal in Wien?',
          a: 'Strandbar Herrmann, Tel Aviv Beach und Die Blumenwiese öffnen wetterabhängig meist im April und bleiben bis September/Oktober offen. Das Badeschiff ist ganzjährig geöffnet.',
        },
        {
          q: 'Welche U-Bahn-Station ist am besten für den Donaukanal?',
          a: 'Schwedenplatz (U1/U4) liegt ideal für Badeschiff, Strandbar Herrmann und Blumenwiese; Schottenring (U2/U4) liegt direkt beim Tel Aviv Beach.',
        },
      ],
    },
    sources: [
      'Official websites: strandbarherrmann.at, badeschiff.at, dieblumenwiese.at',
      'Vienna Würstelstand & Stadtbekannt Donaukanal Seasonal Guides',
    ],
  },

  // 8. BATCH 2: Best Craft Beer Bars & Microbreweries in Vienna
  {
    id: 'best-craft-beer-bars-vienna',
    enSlug: 'best-craft-beer-bars-vienna',
    deSlug: 'beste-craft-beer-bars-wien',
    updatedAt: '2026-12-15',
    image: '/assets/img/bars/the-short-hall.webp',
    kicker: { en: 'Craft Beer & Brewpubs', de: 'Craft Beer & Brauhäuser' },
    title: {
      en: 'Best Craft Beer Bars & Microbreweries in Vienna (2027): Taprooms, IPAs & Brewpubs',
      de: 'Die besten Craft-Beer-Bars & Mikrobrauereien in Wien (2027): Taprooms & Brauhäuser',
    },
    seoTitle: {
      en: 'Best Craft Beer Bars & Breweries in Vienna 2027 | 1516, Ammutsøn & Beaver',
      de: 'Beste Craft Beer Bars & Brauereien in Wien 2027 | 1516, Ammutsøn & Hawidere',
    },
    description: {
      en: 'Explore Vienna’s best craft beer bars and brewpubs: 1516 Brewing Company, Ammutsøn Craft Beer Dive, Beaver Brewing Company, Hawidere & Salm Bräu — addresses, taps & food.',
      de: 'Die Top Craft-Beer-Bars und Mikrobrauereien in Wien: 1516 Brewing Company, Ammutsøn, Beaver Brewing, Hawidere & Salm Bräu — Adressen, Biersorten & Food-Tipps.',
    },
    intro: {
      en: 'Vienna’s beer scene goes far beyond standard Märzen lagers. From central in-house microbreweries pouring hoppy IPAs to 12-tap European craft dives and monastery brewpubs next to Belvedere Palace, here are the five Vienna craft beer stops every beer lover should know.',
      de: 'Wiens Bierszene bietet weit mehr als klassisches Märzen: Von modernen Mikrobrauereien im 1. und 9. Bezirk über 12-Hahn-Taprooms in Mariahilf bis zum historischen Brauhaus neben dem Belvedere — das sind die 5 besten Craft-Beer-Adressen in Wien.',
    },
    venueSlugs: ['1516-brewing-company', 'the-short-hall', 'shebeen-vienna', 'johnnys-pub-vienna'],
    comparisonTable: {
      en: {
        title: 'Top 5 Craft Beer Bars & Brewpubs in Vienna',
        headers: ['Venue', 'District & Address', 'Specialty / Taps', 'Food Pairing'],
        rows: [
          ['1516 Brewing Company', '1010 · Schwarzenbergstraße 2', 'In-house Vienna microbrewery (IPAs, lagers, seasonal stouts)', 'Ribs, wings, burgers & weekday lunch deals'],
          ['Ammutsøn Craft Beer Dive', '1060 · Barnabitengasse 10', '~12 rotating draft-only taps from European microbreweries', 'Pure craft taproom (bar snacks)'],
          ['Beaver Brewing Company', '1090 · Liechtensteinstraße 69', 'American-run Vienna microbrewery (pale ales, IPAs, stouts)', 'Gourmet burgers, wings & US comfort food'],
          ['Hawidere (Burger & Bier)', '1150 · Ullmannstraße 31', 'Large rotating tap & bottle craft selection', 'Organic & vegan burgers (local cult favourite)'],
          ['Salm Bräu', '1030 · Rennweg 8 (by Belvedere)', 'Historic monastery brewery (unpasteurized Märzen, Böhmisch, Bock)', 'Traditional Austrian Stelze & Schnitzel'],
        ],
      },
      de: {
        title: 'Die 5 besten Craft-Beer-Bars & Mikrobrauereien in Wien',
        headers: ['Lokal', 'Bezirk & Adresse', 'Spezialität / Zapfhähne', 'Küche / Begleitung'],
        rows: [
          ['1516 Brewing Company', '1010 · Schwarzenbergstraße 2', 'Hausbrauerei mitten in 1010 (IPA, Lager, saisonale Stouts)', 'Ribs, Wings, Burger & Mittagsmenüs'],
          ['Ammutsøn Craft Beer Dive', '1060 · Barnabitengasse 10', 'Ca. 12 wechselnde Zapfhähne (rein Fassbier, Top-Brauereien)', 'Spezialisierter Taproom'],
          ['Beaver Brewing Company', '1090 · Liechtensteinstraße 69', 'Amerikanische Mikrobrauerei in Wien (Pale Ale, IPA, Stout)', 'Burger, Wings & BBQ-Küche'],
          ['Hawidere (Burger & Bier)', '1150 · Ullmannstraße 31', 'Große wechselnde Fass- & Flaschenbier-Auswahl', 'Bio- & vegane Burger (Kult-Lokal im 15.)'],
          ['Salm Bräu', '1030 · Rennweg 8 (beim Belvedere)', 'Klosterbrauerei (naturtrübes Märzen, Weizen, Bockbier)', 'Klassische Stelze & Wiener Küche'],
        ],
      },
    },
    internalLinks: {
      en: [
        { label: '1516 Brewing Company', href: '/bars/1516-brewing-company/' },
        { label: 'Beer & Food Deals Vienna', href: '/vienna/beer-and-food-deals/' },
        { label: 'Best Irish Pubs & Quizzes', href: '/blog/best-irish-pubs-pub-quiz-vienna/' },
      ],
      de: [
        { label: '1516 Brewing Company', href: '/de/bars/1516-brewing-company/' },
        { label: 'Bier & Food Deals Wien', href: '/de/wien/bier-und-food-deals/' },
        { label: 'Beste Irish Pubs & Pub Quiz', href: '/de/blog/beste-irish-pubs-pub-quiz-wien/' },
      ],
    },
    sections: {
      en: [
        {
          heading: 'Best Central Brewpub: 1516 Brewing Company (1010)',
          body: 'Named after the Bavarian Beer Purity Law, 1516 Brewing Company on Schwarzenbergstraße 2 has been Vienna’s benchmark central brewpub for over two decades. You can drink fresh house-brewed Hop Devil IPA, Victory Hop Lager and rotating seasonal kegs right beside the copper kettles — paired with ribs, burgers and solid weekday lunch specials.',
        },
        {
          heading: 'For Hardcore Craft Geeks: Ammutsøn (1060) & Hawidere (1150)',
          body: 'Tucked just off Mariahilfer Straße at Barnabitengasse 10, Ammutsøn Craft Beer Dive skips bottles entirely and rotates roughly 12 independent European draft beers displayed on live digital tap boards with style and ABV. Further west in the 15th district, Hawidere (Ullmannstraße 31) feels like a cozy local living room combining one of Vienna’s deepest craft beer lists with famous organic and vegan burgers.',
        },
        {
          heading: 'American Microbrewery vs. Historic Monastery Brewery',
          body: 'For bold American craft styles brewed on-site in Vienna’s 9th district, head to Beaver Brewing Company (Liechtensteinstraße 69). If you prefer classic Austrian brewing heritage, Salm Bräu (Rennweg 8, right beside Lower Belvedere) brews unpasteurized Märzen, wheat beer and seasonal bocks in a sprawling former monastery — ideal alongside a traditional crispy Stelze.',
        },
      ],
      de: [
        {
          heading: 'Der Klassiker in der Innenstadt: 1516 Brewing Company (1010)',
          body: 'Nur wenige Schritte vom Schwarzenbergplatz entfernt braut die 1516 Brewing Company (Schwarzenbergstraße 2) seit Jahrzehnten eigene IPAs, Lagers und saisonale Spezialbiere direkt im Haus — mit lebhafter Pub-Atmosphäre, Spareribs, Burgern und beliebten Mittags-Specials.',
        },
        {
          heading: 'Für echte Craft-Beer-Fans: Ammutsøn (1060) & Hawidere (1150)',
          body: 'Direkt bei der Mariahilfer Straße (Barnabitengasse 10) setzt das Ammutsøn Craft Beer Dive konsequent auf rund 12 wechselnde Zapfhähne unabhängiger europäischer Brauereien inkl. digitaler Tap-Liste. Im 15. Bezirk verbindet das Kult-Lokal Hawidere (Ullmannstraße 31) entspannte Wohnzimmer-Atmosphäre mit großer Craft-Beer-Karte und legendären Bio- sowie veganen Burgern.',
        },
        {
          heading: 'US-Mikrobrauerei vs. historische Klosterbrauerei',
          body: 'In der Liechtensteinstraße 69 (1090) braut die amerikanisch geführte Beaver Brewing Company frische Pale Ales, IPAs und Stouts direkt vor Ort. Wer hingegen klassische Wiener Braukultur neben dem Belvedere sucht, landet im Salm Bräu (Rennweg 8) bei unfiltriertem Hausbier und deftiger Stelze.',
        },
      ],
    },
    faqs: {
      en: [
        {
          q: 'Where can I drink locally brewed craft beer in central Vienna?',
          a: '1516 Brewing Company (Schwarzenbergstraße 2, 1010) brews its own craft beers right in the 1st district, while Beaver Brewing Company (1090) and Salm Bräu (1030) are a short tram ride away.',
        },
        {
          q: 'Which bar in Vienna has the best rotating craft beer taps?',
          a: 'Ammutsøn Craft Beer Dive (1060, ~12 draft-only rotating taps) and Hawidere (1150) are Vienna’s top dedicated craft beer tap bars.',
        },
      ],
      de: [
        {
          q: 'Wo gibt es selbst gebrautes Craft Beer im 1. Bezirk in Wien?',
          a: 'Die 1516 Brewing Company in der Schwarzenbergstraße 2 (1010) braut ihre IPAs, Lagers und Saisonbiere direkt im Lokal in der Wiener Innenstadt.',
        },
        {
          q: 'Welche Wiener Bar hat die beste Auswahl an Fass-Craft-Beer?',
          a: 'Das Ammutsøn Craft Beer Dive (1060, ca. 12 wechselnde Zapfhähne) und das Hawidere (1150) gehören zu den ersten Adressen für wechselndes Craft Beer in Wien.',
        },
      ],
    },
    sources: [
      'Official brewery sites: 1516brewingcompany.com, beaverbrewing.at, hawidere.at, salmbraeu.com',
      'Vienna Craft Beer Guides: goodnight.at, spottedbylocals.com, viennadirect.com',
    ],
  },

  // 9. BATCH 2: Cheap Cocktails in Vienna Under €7
  {
    id: 'cheap-cocktails-vienna',
    enSlug: 'cheap-cocktails-vienna',
    deSlug: 'guenstige-cocktails-wien',
    updatedAt: '2026-12-15',
    image: '/assets/img/bars/cocktailbarmeeru.png',
    kicker: { en: 'Cocktail Deals · Under €7', de: 'Cocktail-Deals unter €7' },
    title: {
      en: 'Cheap Cocktails in Vienna Under €7 (2027): Best Verified Cocktail Happy Hours',
      de: 'Günstige Cocktails in Wien unter €7 (2027): Die besten geprüften Happy Hours',
    },
    seoTitle: {
      en: 'Cheap Cocktails in Vienna Under €7 | Verified Happy Hours (2027)',
      de: 'Günstige Cocktails Wien unter €7 | Geprüfte Cocktail Happy Hours',
    },
    description: {
      en: 'Where to find quality cocktails under €7 in Vienna: Heartbeat (€5.50), Downstairs (~€5.40), Café Saadi (€5.90), Cocktailbar Meeru (€6.50) & Gravity Bar (€6.50) — times & addresses.',
      de: 'Wo bekommst du in Wien noch gute Cocktails unter €7? Heartbeat (€5,50), Downstairs (ab €5,40), Café Saadi (€5,90), Meeru (€6,50) & Gravity Bar (€6,50) inkl. Zeiten.',
    },
    intro: {
      en: 'Regular cocktails in Vienna now average €10 to €14 — which makes finding genuine, well-mixed cocktails under €7 feel like striking gold. We verified Vienna’s best flat-rate cocktail happy hours across 1010, 1040, 1060, 1070 and 1160.',
      de: 'Reguläre Cocktails kosten in Wien inzwischen oft €10 bis €14. Wer die richtigen Happy-Hour-Zeiten kennt, trinkt aber quer durch die Stadt noch hochwertige Klassiker unter €7 — hier sind die besten geprüften Adressen.',
    },
    venueSlugs: [
      'heartbeat-cocktail-bar',
      'downstairs-vienna',
      'cafe-saadi',
      'cocktailbar-meeru',
      'gravity-bar',
      'santos-wieden',
    ],
    comparisonTable: {
      en: {
        title: 'Verified Vienna Cocktail Happy Hours Under €7 (Plus €9.90 All-Night Option)',
        headers: ['Cocktail Bar', 'District & Address', 'Happy Hour Price', 'Schedule'],
        rows: [
          ['Downstairs', '1060 · Theobaldgasse 15', '~€5.40 – €6.50', 'Mon & Wed Happy Days (all evening)'],
          ['Heartbeat Cocktail Bar', '1010 · Judengasse 7/7', 'From €5.50', 'Sun–Fri 18:00–23:00 (5 hours!)'],
          ['Café Saadi', '1160 · Ottakringer Str. 167', '€5.90 classics', 'Daily 19:00–24:00 (5 hours!)'],
          ['Cocktailbar Meeru', '1070 · Siebensterngasse 15', '€6.50 all cocktails', 'Tue–Fri Evening Happy Hour'],
          ['Gravity Bar', '1040 · Rechte Wienzeile 25–27', 'From €6.50', 'Fri & Sat Weekend Happy Hour'],
          ['Santos (Wieden & Neubau)', '1040 & 1070', '€9.90 (bonus: late slot)', 'Daily 16:00–20:00 & 23:00–00:00'],
        ],
      },
      de: {
        title: 'Geprüfte Cocktail Happy Hours in Wien unter €7',
        headers: ['Cocktailbar', 'Bezirk & Adresse', 'Happy-Hour-Preis', 'Zeiten'],
        rows: [
          ['Downstairs', '1060 · Theobaldgasse 15', 'ca. €5,40 – €6,50', 'Mo & Mi Happy Days (ganzer Abend)'],
          ['Heartbeat Cocktail Bar', '1010 · Judengasse 7/7', 'ab €5,50', 'So–Fr 18:00–23:00 (5 Stunden!)'],
          ['Café Saadi', '1160 · Ottakringer Str. 167', '€5,90 Klassiker', 'Täglich 19:00–24:00 (5 Stunden!)'],
          ['Cocktailbar Meeru', '1070 · Siebensterngasse 15', '€6,50 alle Cocktails', 'Di–Fr Abend-Happy-Hour'],
          ['Gravity Bar', '1040 · Rechte Wienzeile 25–27', 'ab €6,50', 'Fr & Sa Wochenend-Happy-Hour'],
          ['Santos (Wieden & Neubau)', '1040 & 1070', '€9,90 (Bonus: Late Slot)', 'Täglich 16:00–20:00 & 23:00–00:00'],
        ],
      },
    },
    internalLinks: {
      en: [
        { label: 'All Cocktail Happy Hours', href: '/vienna/cocktail-happy-hour/' },
        { label: 'Heartbeat Cocktail Bar', href: '/bars/heartbeat-cocktail-bar/' },
        { label: 'Cocktailbar Meeru', href: '/bars/cocktailbar-meeru/' },
        { label: 'Café Saadi (1160)', href: '/bars/cafe-saadi/' },
      ],
      de: [
        { label: 'Alle Cocktail Happy Hours', href: '/de/wien/cocktail-happy-hour/' },
        { label: 'Heartbeat Cocktail Bar', href: '/de/bars/heartbeat-cocktail-bar/' },
        { label: 'Cocktailbar Meeru', href: '/de/bars/cocktailbar-meeru/' },
        { label: 'Café Saadi (1160)', href: '/de/bars/cafe-saadi/' },
      ],
    },
    sections: {
      en: [
        {
          heading: 'Longest Cocktail Happy Hours in Vienna (5 Hours Straight)',
          body: 'Most cocktail bars squeeze their discount into a rushed 17:00–19:00 slot. Two Vienna favourites break that rule completely: in the 1st district, Heartbeat Cocktail Bar (Judengasse 7/7) runs cocktails from €5.50 for five full hours Sunday through Friday (18:00–23:00). Out in Ottakring (1160), Café Saadi serves a huge classic list — including Moscow Mule and Long Island Iced Tea — for €5.90 every single evening from 19:00 to midnight.',
        },
        {
          heading: 'Best Neighbourhood Cocktail Gems: Neubau, Mariahilf & Naschmarkt',
          body: 'If you are already around Neubau (1070), Cocktailbar Meeru on Siebensterngasse 15 keeps things transparent with flat €6.50 cocktails Tuesday through Friday. On Mondays and Wednesdays, Downstairs (Theobaldgasse 15, 1060) turns the entire evening into Happy Days (~€5.40–€6.50 cocktails plus billiards). And for Friday or Saturday nights — when most bars pause happy hours — Gravity Bar right by Naschmarkt (Rechte Wienzeile 25–27) still runs weekend cocktails from €6.50.',
        },
      ],
      de: [
        {
          heading: 'Die längsten Cocktail-Happy-Hours in Wien (5 Stunden durchgängig)',
          body: 'Statt knapper 2-Stunden-Fenster bieten zwei Wiener Geheimtipps ganze 5 Stunden Happy Hour: Mitten im 1. Bezirk serviert die Heartbeat Cocktail Bar (Judengasse 7/7) von Sonntag bis Freitag (18:00–23:00 Uhr) Cocktails ab €5,50. In Ottakring (1160) punktet das Café Saadi täglich von 19:00 bis 24:00 Uhr mit Klassikern wie Moscow Mule oder Long Island Iced Tea um €5,90.',
        },
        {
          heading: 'Beste Grätzl-Tipps in Neubau, Mariahilf & am Naschmarkt',
          body: 'In der Siebensterngasse (1070) überzeugt die Cocktailbar Meeru von Dienstag bis Freitag mit klaren €6,50-Preisen. Montags und mittwochs lockt das Downstairs in Mariahilf (Theobaldgasse 15) mit Happy Days den ganzen Abend (ca. €5,40–€6,50) inkl. Billard. Und selbst am Freitag und Samstag hält die Gravity Bar direkt am Naschmarkt (1040) Wochenend-Cocktails ab €6,50 bereit.',
        },
      ],
    },
    faqs: {
      en: [
        {
          q: 'Where can I get cheap cocktails in Vienna on Friday or Saturday night?',
          a: 'Café Saadi (1160, €5.90 daily 19:00–24:00), Gravity Bar (1040, from €6.50 Fri–Sat), Heartbeat Cocktail Bar (1010, Fridays 18:00–23:00 from €5.50), and Cocktailbar Meeru (1070, Fridays €6.50) all offer verified weekend deals under €7.',
        },
        {
          q: 'Are €5.50–€6.50 happy hour cocktails in Vienna full-sized?',
          a: 'Yes — at dedicated cocktail bars like Meeru, Heartbeat, Downstairs and Café Saadi, happy-hour cocktails are poured at standard bar size, typically with a slight selection filter on ultra-premium spirits.',
        },
      ],
      de: [
        {
          q: 'Wo gibt es in Wien auch am Freitag oder Samstag günstige Cocktails?',
          a: 'Im Café Saadi (1160, täglich €5,90), in der Gravity Bar am Naschmarkt (1040, Fr & Sa ab €6,50) sowie freitags in der Heartbeat Cocktail Bar (1010, ab €5,50) und Cocktailbar Meeru (1070, €6,50).',
        },
        {
          q: 'Wo finde ich die günstigste Cocktail Happy Hour im 1. Bezirk?',
          a: 'Die Heartbeat Cocktail Bar in der Judengasse 7/7 (Bermudadreieck) bietet von Sonntag bis Freitag (18:00–23:00 Uhr) Cocktails ab €5,50.',
        },
      ],
    },
    sources: [
      'Official venue menus & schedules verified on BarDeals.at (Heartbeat, Downstairs, Café Saadi, Meeru, Gravity Bar, Santos)',
    ],
  },

  // 10. BATCH 2: Best Happy Hours & Bars in Graz (First Expansion Outside Vienna!)
  {
    id: 'best-happy-hours-bars-graz',
    enSlug: 'best-happy-hours-bars-graz',
    deSlug: 'beste-happy-hours-bars-graz',
    updatedAt: '2026-12-15',
    image: '/assets/img/bars/belushis.jpg',
    kicker: { en: 'Austria City Guide · Graz', de: 'Österreich Guide · Graz' },
    title: {
      en: 'Best Happy Hours & Bars in Graz (2027): Bermudadreieck, Univiertel & Lendplatz Guide',
      de: 'Die besten Bars & Happy Hours in Graz (2027): Bermudadreieck, Univiertel & Lendplatz',
    },
    seoTitle: {
      en: 'Best Bars & Happy Hours in Graz 2027 | Bermudadreieck, Univiertel & Lend',
      de: 'Happy Hour & Beste Bars in Graz 2027 | Bermudadreieck, Univiertel & Lendplatz',
    },
    description: {
      en: 'Discover Graz’s best nightlife districts and drink spots: Café Mitte multi-slot Happy Hours, Cohibar in Univiertel, Flann O’Brien Irish Pub, Area 5 rooftop & Cheers craft beer at Lendplatz.',
      de: 'Wo du in Graz am besten fortgehst & sparst: Café Mitte Happy Hours, Cohibar im Univiertel, Flann O’Brien Irish Pub, Area 5 Rooftop & Cheers Craft Beer am Lendplatz.',
    },
    intro: {
      en: 'As Austria’s second-largest city and a buzzing university town with over 60,000 students, Graz packs extraordinary bar density into four walkable neighborhoods: Bermudadreieck, Univiertel, Lendviertel and Jakominiplatz. Here is our verified starter guide to drinking smart in Graz.',
      de: 'Österreichs zweitgrößte Stadt vereint mediterranes Altstadt-Flair mit über 60.000 Studierenden — und bietet im Bermudadreieck, Univiertel und Lendviertel eine erstklassige Bar-Szene. Hier ist dein kompakter BarDeals-Guide für Graz.',
    },
    venueSlugs: [],
    comparisonTable: {
      en: {
        title: 'Best Bars & Nightlife Spots in Graz by District',
        headers: ['Bar / Venue', 'Graz Area', 'Known For', 'Deal / Budget Note'],
        rows: [
          ['Café Mitte', 'Freiheitsplatz (Old Town)', 'Lively Thai-fusion bar & cocktail hub', 'Daily multi-slot Happy Hours (17–18h, 20–21h, 22–23h)'],
          ['Cohibar', 'Univiertel (Leonhardstraße)', 'Legendary Cuban-Caribbean cocktail lounge', 'Accessible student-friendly prices & fruit daiquiris'],
          ["Flann O'Brien", 'City Center (Paradeisgasse)', 'Graz’s premier Irish pub, live sports & whiskey', 'Rotating craft tap features & pub events'],
          ['Cheers', 'Lendplatz / Lendviertel', 'Craft beer specialty bar (~14 beers on tap)', 'Relaxed local neighborhood craft prices'],
          ['Billard-Cafe Immervoll', 'Lendplatz', 'Classic billiards lounge & evening hangout', 'Structured early/late billiards happy hours'],
          ['Area 5 (Steirerhof)', 'Jakominiplatz (Top Floor)', 'Panoramic Graz rooftop & Bausatzlokal checklist', 'Everyday student-friendly baseline food & drink prices'],
        ],
      },
      de: {
        title: 'Die besten Bars & Lokale in Graz nach Viertel',
        headers: ['Bar / Lokal', 'Grazer Viertel', 'Bekannt für', 'Deal- & Preis-Hinweis'],
        rows: [
          ['Café Mitte', 'Freiheitsplatz (Altstadt)', 'Kult-Bar mit Cocktails & asiatischer Küche', 'Tägliche Happy Hours (17–18h, 20–21h, 22–23h)'],
          ['Cohibar', 'Univiertel (Leonhardstraße)', 'Legendäre kubanisch-karibische Cocktailbar', 'Faire Studentenpreise & berühmte Daiquiris'],
          ["Flann O'Brien", 'Innenstadt (Paradeisgasse)', 'Authentisches Irish Pub, Live-Sport & Whiskey', 'Wechselnde Craft-Beer-Specials & Events'],
          ['Cheers', 'Lendplatz / Lendviertel', 'Craft-Beer-Spezialbar (ca. 14 Biere vom Fass)', 'Entspannte Grätzl-Preise im Kreativviertel'],
          ['Billard-Cafe Immervoll', 'Lendplatz', 'Klassisches Billard-Café für Gruppen', 'Billard-Happy-Hours (früher Abend / Late-Night)'],
          ['Area 5 (Steirerhof)', 'Jakominiplatz (Dachgeschoß)', 'Panoramablick über Graz & Bausatzlokal', 'Dauerhaft günstige Studenten-Grundpreise'],
        ],
      },
    },
    internalLinks: {
      en: [
        { label: 'Explore Vienna Happy Hours', href: '/' },
        { label: 'Vienna Drink Prices 2027', href: '/blog/beer-and-drink-prices-vienna/' },
        { label: 'List Your Graz Bar Free', href: '/for-bars/' },
      ],
      de: [
        { label: 'Alle Happy Hours in Wien', href: '/de/' },
        { label: 'Getränkepreise Wien 2027', href: '/de/blog/bier-und-getraenkepreise-wien/' },
        { label: 'Grazer Bar kostenlos eintragen', href: '/de/fuer-bars/' },
      ],
    },
    sections: {
      en: [
        {
          heading: '1. Graz Bermudadreieck & Freiheitsplatz (Old Town Cocktails)',
          body: 'Centered around Mehlplatz, Glockenspielplatz and Prokopigasse, Graz’s Bermudadreieck is the historic center’s open-air living room. While classic craft lounges like The Churchill Bar focus on full-price mixology, nearby Café Mitte on Freiheitsplatz stands out with explicit daily multi-slot Happy Hours (17:00–18:00, 20:00–21:00 and 22:00–23:00) on signature spritzes and cocktails.',
        },
        {
          heading: '2. Univiertel (Student Bars & Classic Cocktails)',
          body: 'Around Karl-Franzens-Universität (Elisabethstraße, Leonhardstraße, Zinzendorfgasse), student nights run strong from Wednesday through Saturday. Cohibar on Leonhardstraße is an institution for tropical daiquiris and warm wooden lounge seating, while surrounding Bausatzlokale (check-list eateries and bars) keep base prices consistently low — plus always check if your ESNcard unlocks midweek student discounts.',
        },
        {
          heading: '3. Lendviertel & Paradeisgasse (Craft Beer & Irish Pubs)',
          body: 'Cross the Mur river into creative Lendviertel for a more local, laid-back crowd: Cheers near Lendplatz pours around 14 rotating beers and ciders on tap, and Billard-Cafe Immervoll pairs drinks with structured billiards happy-hour discounts. Back near Hauptplatz, Flann O’Brien (Paradeisgasse) is Graz’s undisputed headquarters for Guinness, whiskey and live football or rugby.',
        },
      ],
      de: [
        {
          heading: '1. Grazer Bermudadreieck & Freiheitsplatz (Altstadt & Cocktails)',
          body: 'Rund um Mehlplatz, Prokopigasse und Glockenspielplatz pulsiert das Grazer Nachtleben unter freiem Himmel. Wer gezielt nach festen Happy-Hour-Fenstern sucht, findet gleich am Freiheitsplatz das beliebte Café Mitte mit drei täglichen Happy-Hour-Slots (17–18 Uhr, 20–21 Uhr und 22–23 Uhr). Für gehobene Barkultur lohnt zudem ein Abstecher in die Churchill Bar.',
        },
        {
          heading: '2. Univiertel & Bausatzlokale (Studenten-Hotspot)',
          body: 'Rund um die Karl-Franzens-Universität (Leonhardstraße, Elisabethstraße) ist von Mittwoch bis Samstag immer etwas los. Die Cohibar zählt seit Jahren zu den beliebtesten Cocktail-Adressen mit fairen Preisen und großem Gastgarten. Zudem halten Grazer Bausatzlokale wie die Dachterrasse Area 5 am Jakominiplatz das Grundpreisniveau dauerhaft studentenfreundlich — und mit Studentenausweis oder ESNcard lohnt sich immer die Frage nach Mittwochs-Specials.',
        },
        {
          heading: '3. Lendviertel & Innenstadt (Craft Beer & Irish Pubs)',
          body: 'Am rechten Murufer bietet das kreative Lendviertel entspannte Nachbarschafts-Bars wie das Cheers am Lendplatz (rund 14 Fassbiere & Cider) oder das Billard-Cafe Immervoll mit Billard-Happy-Hours. Zurück nahe Hauptplatz ist das Flann O’Brien in der Paradeisgasse die erste Adresse für Live-Sport, Whiskey und echtes Irish-Pub-Feeling.',
        },
      ],
    },
    faqs: {
      en: [
        {
          q: 'Which bar in Graz has daily Happy Hours?',
          a: 'Café Mitte at Freiheitsplatz runs explicit daily multi-slot Happy Hours (17:00–18:00, 20:00–21:00 and 22:00–23:00). Many other Graz venues rely on weekly rotating "Aktion der Woche" deals or student-friendly Bausatzlokal pricing.',
        },
        {
          q: 'Where is the best nightlife area in Graz?',
          a: 'The Bermudadreieck (Mehlplatz / Old Town) is best for stylish bars and outdoor terraces, Univiertel is best for student budgets and late nights, and Lendplatz is best for craft beer and relaxed local hangouts.',
        },
      ],
      de: [
        {
          q: 'Welche Bar in Graz hat tägliche Happy Hours?',
          a: 'Das Café Mitte am Freiheitsplatz bietet täglich mehrere Happy-Hour-Zeiten (17–18 Uhr, 20–21 Uhr und 22–23 Uhr). Viele weitere Grazer Lokale setzen stattdessen auf Wochen-Aktionen oder günstige Studenten-Grundpreise.',
        },
        {
          q: 'Wo geht man in Graz am besten fort?',
          a: 'Im Bermudadreieck (Mehlplatz/Altstadt) für Cocktails & Schanigärten, im Univiertel für Studentenbars & lange Nächte und rund um den Lendplatz für Craft Beer und entspannte Grätzl-Bars.',
        },
      ],
    },
    sources: [
      'Official Graz venue websites: cafemitte.at, cohibar.at, flannobrien.eu, cheers-graz.at, immervoll.at',
      'Graz Tourismus (graztourismus.at), Steiermark Tourismus & Graz Journal',
    ],
  },

  // 1. NEW ARTICLE: Beer, Spritzer & Cocktail Prices in Vienna 2027
  {
    id: 'beer-drink-prices-vienna',
    enSlug: 'beer-and-drink-prices-vienna',
    deSlug: 'bier-und-getraenkepreise-wien',
    updatedAt: '2026-12-15',
    image: '/assets/img/bars/Travel-Shack-Vienna.webp',
    kicker: { en: 'Price Comparison', de: 'Preisvergleich Wien' },
    title: {
      en: 'Beer, Spritzer & Cocktail Prices in Vienna (2027): Real Costs & How to Save 50%',
      de: 'Bier-, Spritzer- & Cocktailpreise in Wien (2027): Was Drinks wirklich kosten & wie du 50% sparst',
    },
    seoTitle: {
      en: 'Beer & Drink Prices in Vienna 2027 | Pint, Spritzer & Cocktail Costs',
      de: 'Bierpreis & Getränkepreise Wien 2027 | Krügerl, Spritzer & Cocktails',
    },
    description: {
      en: 'How much does a beer (Krügerl), white spritzer or cocktail cost in Vienna in 2026/2027? Real average bar prices compared against verified happy hours from €2.50.',
      de: 'Was kosten Krügerl Bier, weißer Spritzer und Cocktails 2026/2027 in Wien? Aktuelle Durchschnittspreise im Vergleich zu geprüften Happy Hours ab €2,50.',
    },
    intro: {
      en: 'With hospitality costs and repeated brewery price hikes pushing a standard 0.5L draft beer (Krügerl) toward €6 across central Vienna, knowing average drink prices — and where to find genuine happy hours — can easily cut your night-out bill in half.',
      de: 'Nach wiederholten Brauerei-Preiserhöhungen knackt ein normales 0,5L-Krügerl in der Wiener Innenstadt immer öfter die €6-Marke. Hier erfährst du die realistischen Durchschnittspreise in Wien — und in welchen geprüften Bars du 40–60% sparst.',
    },
    venueSlugs: [
      'travelshack',
      'loco-bar-vienna',
      'pickwicks-pub',
      'dublin-irish-pub',
      'casablanca-vienna',
      'heartbeat-cocktail-bar',
      'cafe-saadi',
      'cocktailbar-meeru',
    ],
    comparisonTable: {
      en: {
        title: 'Vienna Drink Prices at a Glance (Regular Bar vs. Happy Hour)',
        headers: ['Drink', 'Typical Vienna Bar (2026/27)', 'Upscale / 1st District', 'BarDeals Happy Hour Price'],
        rows: [
          ['0.5L Draft Beer (Krügerl)', '€5.40 – €6.10', '€6.00 – €6.80', '€2.50 – €4.10 (Travelshack, Pickwick’s, Dublin, Casablanca)'],
          ['White Spritzer (Weißer Spritzer)', '€3.50 – €4.50', '€5.50 – €6.50+', '€2.50 – €3.50 (Travelshack, Belushi’s Tuesday)'],
          ['Standard Cocktail / Aperol Spritz', '€8.50 – €11.00', '€11.50 – €15.00+', '€5.40 – €6.50 (Downstairs, Heartbeat, Café Saadi, Meeru)'],
          ['Longdrink (4cl Spirit + Mixer)', '€7.50 – €10.50', '€11.00 – €14.00', '2-for-1 / €7 pair (Belushi’s, Travelshack) or from €1.90 early (Loco)'],
          ['Shots (2cl)', '€3.50 – €4.90', '€5.00+', '2 for €3–€4 (Travelshack) or €20 group trays (Daiquiri Shotothek)'],
        ],
      },
      de: {
        title: 'Wiener Getränkepreise im Vergleich (Regulär vs. Happy Hour)',
        headers: ['Getränk', 'Typische Bar Wien (2026/27)', 'Innenstadt / Gehoben', 'BarDeals Happy-Hour-Preis'],
        rows: [
          ['0,5L Bier (Krügerl)', '€5,40 – €6,10', '€6,00 – €6,80', '€2,50 – €4,10 (Travelshack, Pickwick’s, Dublin, Casablanca)'],
          ['Weißer Spritzer', '€3,50 – €4,50', '€5,50 – €6,50+', '€2,50 – €3,50 (Travelshack, Belushi’s Dienstag)'],
          ['Cocktail / Aperol Spritz', '€8,50 – €11,00', '€11,50 – €15,00+', '€5,40 – €6,50 (Downstairs, Heartbeat, Café Saadi, Meeru)'],
          ['Longdrink (4cl Spirit + Mixer)', '€7,50 – €10,50', '€11,00 – €14,00', '1+1 gratis (Belushi’s, Travelshack) oder ab €1,90 früh (Loco)'],
          ['Shots (2cl)', '€3,50 – €4,90', '€5,00+', '2 um €3–€4 (Travelshack) oder €20 Gruppen-Trays (Shotothek)'],
        ],
      },
    },
    internalLinks: {
      en: [
        { label: 'Cheap Bars in Vienna', href: '/vienna/cheap-drinks/' },
        { label: 'Cocktail Happy Hours', href: '/vienna/cocktail-happy-hour/' },
        { label: '2-for-1 Deals', href: '/vienna/two-for-one-drinks/' },
      ],
      de: [
        { label: 'Günstige Bars Wien', href: '/de/wien/guenstig-trinken/' },
        { label: 'Cocktail Happy Hours', href: '/de/wien/cocktail-happy-hour/' },
        { label: '1+1 Gratis Drinks', href: '/de/wien/1-plus-1-drinks/' },
      ],
    },
    sections: {
      en: [
        {
          heading: 'Why Vienna Beer Prices Crossed the €6 Mark',
          body: 'Across 2025 and 2026, Austria’s largest brewery group (Brau Union, supplying Gösser, Zipfer and Schwechater) raised hospitality wholesale prices twice (around +3.2% in late 2025 and another +2.9% heading into 2027), on top of higher wages and energy costs. As a result, a regular 0.5L Krügerl in central Vienna now typically costs €5.40 to €6.10 — even Vienna’s iconic Schweizerhaus in the Prater sits at €5.90.\n\nOutside the tourist core (or during targeted happy hours), however, you can still pay €2.50 to €4.10 per large beer without sacrificing atmosphere.',
        },
        {
          heading: 'Where to Beat Inflation: Verified Happy Hours Under €6',
          body: 'If you time your first two rounds smartly, Vienna becomes remarkably affordable. Early starters at Travelshack (1150) pay €2.50 for beer and spritzers between 17:00 and 19:00 before switching to 1+1 free long drinks. In the 1st district, Pickwick’s Pub runs daily Beer Happy Hours (18:00–19:00 and 23:00–00:00), while Casablanca in the Bermudadreieck serves 0.5L Ottakringer Rotes Zwickl for €4.10 every night from 21:00 to 01:00.\n\nFor cocktails, regular menus now hover between €9.50 and €13.50. During happy hour, Heartbeat Cocktail Bar (1010, from €5.50), Downstairs (1060, Mon/Wed from ~€5.40), Café Saadi (1160, €5.90 from 19:00–24:00) and Cocktailbar Meeru (1070, €6.50 Tue–Fri) deliver 40–55% savings.',
        },
        {
          heading: 'Local Ordering Tips (Krügerl, Seidl & Tipping)',
          body: 'In Vienna, ordering a "Krügerl" gets you 0.5L of draft beer (the best value per liter), while a "Seidl" is 0.3L. A classic "Weißer Spritzer" (white wine + sparkling water) is almost always cheaper than beer and very refreshing. When paying, rounding up by 5–10% is customary in Vienna bars — simply state the total amount you want to pay as you hand over cash or tap your card.',
        },
      ],
      de: [
        {
          heading: 'Warum das Krügerl in Wien die €6-Grenze knackt',
          body: 'Nach zwei Gastro-Preiserhöhungen der Brau Union (rund +3,2% Ende 2025 und weitere +2,9% zum Jahreswechsel 2026/2027) sowie gestiegenen Personal- und Energiekosten liegt ein normales 0,5L-Krügerl in Wien meist zwischen €5,40 und €6,10. Selbst Traditionsbetriebe wie das Schweizerhaus liegen mit €5,90 knapp an der 6-Euro-Marke.\n\nWer gezielt nach Happy Hours sucht oder abseits der touristischen Kernzonen im 1. Bezirk startet, zahlt für dieselbe Qualität aber oft nur €2,50 bis €4,10.',
        },
        {
          heading: 'Wo du in Wien 2027 noch unter €6 trinkst',
          body: 'Beim Vorglühen oder frühen Afterwork ist das Sparpotenzial am größten: Im Travelshack (1150) starten Bier & Spritzer von 17:00–19:00 Uhr bei €2,50, gefolgt von 1+1 Longdrinks. Im 1. Bezirk punktet das Pickwick’s mit doppelter Bier-Happy-Hour (18–19 Uhr & 23–24 Uhr) und das Casablanca am Rabensteig mit 0,5L Ottakringer Rotes Zwickl um €4,10 täglich bis 01:00 Uhr.\n\nBei Cocktails sparst du besonders stark in der Heartbeat Cocktail Bar (1010, ab €5,50), im Downstairs (1060, Mo/Mi ab ca. €5,40), im Café Saadi (1160, €5,90 täglich 19–24 Uhr) und in der Cocktailbar Meeru in Neubau (€6,50 Di–Fr).',
        },
        {
          heading: 'Praktische Tipps für Wien (Krügerl, Spritzer & Trinkgeld)',
          body: 'Ein Krügerl (0,5L) ist pro Liter fast immer günstiger als ein Seidl (0,3L). Der weiße Spritzer bleibt meist die budgetfreundlichste Alternative abseits von Happy Hours. In Wiener Bars sind 5–10% Trinkgeld üblich — am einfachsten direkt beim Bezahlen aufrunden.',
        },
      ],
    },
    faqs: {
      en: [
        {
          q: 'How much is a pint (0.5L) of beer in Vienna in 2027?',
          a: 'In a typical Vienna pub or restaurant, a 0.5L draft beer (Krügerl) costs €5.40–€6.10. During happy hour at bars like Travelshack, Pickwick’s, Dublin Irish Pub or Casablanca, you can pay €2.50–€4.10.',
        },
        {
          q: 'Is Vienna expensive for nightlife and drinks?',
          a: 'Upscale 1st-district hotel bars charge €12–€16 per cocktail, which feels pricey. However, Vienna has a huge student and happy-hour culture where beers start at €2.50 and cocktails at €5.40–€6.50 if you know where to go.',
        },
      ],
      de: [
        {
          q: 'Was kostet ein großes Bier (Krügerl 0,5L) in Wien 2027?',
          a: 'Regulär kostet ein Krügerl in Wiener Lokalen meist €5,40 bis €6,10. In der Happy Hour (z. B. Travelshack, Pickwick’s, Dublin Irish Pub, Casablanca) gibt es 0,5L Bier bereits ab €2,50 bis €4,10.',
        },
        {
          q: 'Was kostet ein Cocktail im Durchschnitt in Wien?',
          a: 'Reguläre Cocktails und Aperol Spritz kosten meist €8,50 bis €12,00. In geprüften Wiener Cocktail-Happy-Hours zahlst du oft nur €5,40 bis €6,90.',
        },
      ],
    },
    sources: [
      'Falstaff & Kurier Austria — Brau Union 2025/2026 Gastro Price Reports',
      'Gastro.News & 1000things Vienna — 2026 Bar & Spritzer Price Surveys',
      'Official menus of Travelshack, Casablanca, Pickwick’s, Meeru, Heartbeat & Café Saadi',
    ],
  },

  // 2. NEW ARTICLE: Best Rooftop Bars in Vienna 2027
  {
    id: 'best-rooftop-bars-vienna',
    enSlug: 'best-rooftop-bars-vienna',
    deSlug: 'beste-rooftop-bars-wien',
    updatedAt: '2026-12-15',
    image: '/assets/img/bars/dasloft.jpg',
    kicker: { en: 'Rooftop Guide', de: 'Rooftop Guide Wien' },
    title: {
      en: 'Best Rooftop Bars in Vienna (2027): Views, Opening Hours & Insider Tips',
      de: 'Die besten Rooftop-Bars in Wien (2027): Ausblick, Öffnungszeiten & Tipps',
    },
    seoTitle: {
      en: 'Best Rooftop Bars in Vienna 2027 | Skyline Views, Hours & Dress Code',
      de: 'Beste Rooftop-Bars in Wien 2027 | Dachterrassen, Zeiten & Tipps',
    },
    description: {
      en: 'Compare Vienna’s top rooftop bars: Das LOFT, JO&JOE Westbahnhof, Der Dachboden (25hours), Aurora Rooftop & Lamée — addresses, hours, reservations & vibe.',
      de: 'Die schönsten Rooftop-Bars & Dachterrassen in Wien im Vergleich: Das LOFT, JO&JOE, Der Dachboden (25hours), Aurora & Lamée — inkl. Zeiten & Reservierungstipps.',
    },
    intro: {
      en: 'From 18th-floor skyline cocktails overlooking St. Stephen’s Cathedral to a casual self-pour beer wall atop Vienna Westbahnhof, Vienna’s rooftop bar scene has exploded. Here is how the city’s top 5 rooftops compare on view, budget, reservations and vibe.',
      de: 'Vom 360°-Blick auf den Stephansdom im 18. Stock bis zur entspannten Self-Pour Beer Wall am Westbahnhof: Wiens Rooftop-Szene bietet für jedes Budget den passenden Ausblick. Hier sind die 5 besten Dachterrassen-Bars im direkten Vergleich.',
    },
    venueSlugs: ['das-loft-vienna', 'jo-and-joe-vienna'],
    comparisonTable: {
      en: {
        title: 'Top 5 Vienna Rooftop Bars Compared',
        headers: ['Rooftop Bar', 'District & Address', 'Vibe & View', 'Hours (Bar)', 'Reservations'],
        rows: [
          ['Das LOFT (SO/ Vienna)', '1020 · Praterstraße 1 (18th Fl.)', 'Upscale design · St. Stephen’s & Canal', 'Mo–Th/Su 16–01 · Fr–Sa 16–02', 'Walk-in for bar; smart casual'],
          ['JO&JOE Vienna', '1150 · Europaplatz 1/6 (7th Fl.)', 'Casual hostel rooftop · Beer wall & DJs', 'Daily 07:00–01:30', 'Walk-in & groups welcome'],
          ['Der Dachboden (25hours)', '1070 · Lerchenfelder Str. 1–3', 'Hip circus-vintage · MQ & City Hall', 'Mo–Fr 15–01 · Sa–Su 12:30–01', 'No reservations (arrive early!)'],
          ['Aurora Rooftop (Andaz)', '1100 · Arsenalstraße 10 (16th Fl.)', 'Nordic fireplace chic · Belvedere Palace', 'Mo–Th 13–00 · Fr–Sa 13–02', 'Recommended on weekends'],
          ['Lamée Rooftop', '1010 · Lichtensteg 2 (9th Fl.)', 'Sunny all-year terrace · Close-up Stephansdom', 'Su–We 12–01 · Th–Sa 12–02', 'Recommended for sunset'],
        ],
      },
      de: {
        title: 'Die 5 besten Rooftop-Bars in Wien im Vergleich',
        headers: ['Rooftop-Bar', 'Bezirk & Adresse', 'Vibe & Ausblick', 'Öffnungszeiten (Bar)', 'Reservierung'],
        rows: [
          ['Das LOFT (SO/ Vienna)', '1020 · Praterstraße 1 (18. Stock)', 'Design-Ikone · Stephansdom & Donaukanal', 'Mo–Do/So 16–01 · Fr–Sa 16–02', 'Bar meist Walk-in; Smart Casual'],
          ['JO&JOE Vienna', '1150 · Europaplatz 1/6 (7. Stock)', 'Lässig & urban · Beer Wall & DJs', 'Täglich 07:00–01:30', 'Walk-in & Gruppen ideal'],
          ['Der Dachboden (25hours)', '1070 · Lerchenfelder Str. 1–3', 'Hip & Vintage · MQ & Innenstadt', 'Mo–Fr 15–01 · Sa–So 12:30–01', 'Keine Reservierung (früh kommen!)'],
          ['Aurora Rooftop (Andaz)', '1100 · Arsenalstraße 10 (16. Stock)', 'Skandinavisch mit Kamin · Schloss Belvedere', 'Mo–Do 13–00 · Fr–Sa 13–02', 'Am Wochenende empfohlen'],
          ['Lamée Rooftop', '1010 · Lichtensteg 2 (9. Stock)', 'Sonnige Ganzjahres-Terrasse · Stephansdom', 'So–Mi 12–01 · Do–Sa 12–02', 'Für Sunset empfohlen'],
        ],
      },
    },
    internalLinks: {
      en: [
        { label: 'Das LOFT Vienna', href: '/bars/das-loft-vienna/' },
        { label: 'JO&JOE Vienna', href: '/bars/jo-and-joe-vienna/' },
        { label: '1020 Leopoldstadt Bars', href: '/vienna/district/1020-leopoldstadt/' },
        { label: 'Group Bookings', href: '/vienna/group-bookings/' },
      ],
      de: [
        { label: 'Das LOFT Wien', href: '/de/bars/das-loft-vienna/' },
        { label: 'JO&JOE Wien', href: '/de/bars/jo-and-joe-vienna/' },
        { label: 'Bars in 1020 Leopoldstadt', href: '/de/wien/bezirk/1020-leopoldstadt/' },
        { label: 'Gruppenbuchung', href: '/de/wien/gruppenbuchung/' },
      ],
    },
    sections: {
      en: [
        {
          heading: 'Best Rooftop for Budget, Groups & Casual Drinks: JO&JOE Vienna',
          body: 'Most hotel rooftops in Vienna charge €14–€18 per signature cocktail and enforce smart-casual dress codes. JO&JOE Vienna (above the green IKEA at Westbahnhof) flips that formula completely: zero pretension, a huge planted terrace, a self-pour beer wall, regular DJ nights and easy space for groups of 15–100.',
        },
        {
          heading: 'Best Panoramic View in Vienna: Das LOFT & Aurora',
          body: 'For a jaw-dropping first evening in Vienna, Das LOFT on the 18th floor of SO/ Vienna frames St. Stephen’s Cathedral straight across the Danube Canal beneath Pipilotti Rist’s illuminated ceiling. Arrive around 17:00 before the dinner rush for sunset drinks. If you are staying near Hauptbahnhof or Belvedere, Aurora Rooftop Bar (16th floor of the Andaz) offers Nordic fireplace coziness in winter and wide open views in summer.',
        },
        {
          heading: 'Best After-Work Rooftop Vibe: Der Dachboden & Lamée',
          body: 'Der Dachboden at the 25hours Hotel (1070) is Vienna’s undisputed Thursday and Friday after-work magnet — because they take no reservations, arriving before 17:30 is essential for terrace seats. Right in the 1st district, Lamée Rooftop sits on the 9th floor at Lichtensteg 2 with a heated roof setup that works year-round.',
        },
      ],
      de: [
        {
          heading: 'Beste Rooftop-Bar für entspanntes Budget & Gruppen: JO&JOE Vienna',
          body: 'Während gehobene Hotel-Rooftops oft €14–€18 pro Cocktail verlangen, bleibt das JO&JOE über dem Westbahnhof-IKEA herrlich unkompliziert: riesige begrünte Terrasse, Self-Pour Beer Wall, DJ-Sets und genug Platz für Gruppen ab 15 Personen ohne Dresscode-Stress.',
        },
        {
          heading: 'Spektakulärster Panoramablick: Das LOFT & Aurora',
          body: 'Das LOFT im 18. Stock des SO/ Vienna bietet den wohl ikonischsten Blick auf den Stephansdom unter der bunten Lichtdecke von Pipilotti Rist — perfekt ab 17:00 Uhr zum Sonnenuntergang. Rund um Hauptbahnhof und Belvedere überzeugt die Aurora Rooftop Bar im 16. Stock des Andaz mit skandinavischem Design und Kamin-Atmosphäre.',
        },
        {
          heading: 'Afterwork-Klassiker: Der Dachboden & Lamée Rooftop',
          body: 'Der Dachboden im 25hours Hotel (1070) ist donnerstags und freitags einer der beliebtesten Afterwork-Treffpunkte Wiens — da keine Reservierungen angenommen werden, lohnt sich frühes Kommen vor 17:30 Uhr. Mitten im 1. Bezirk bietet das Lamée Rooftop (Lichtensteg 2) dank moderner Überdachung ganzjährigen Stephansdom-Blick.',
        },
      ],
    },
    faqs: {
      en: [
        {
          q: 'Do Vienna rooftop bars require a dress code?',
          a: 'Upscale hotel rooftops like Das LOFT and Aurora recommend smart-casual attire (avoid sportswear/flip-flops). Casual rooftops like JO&JOE Vienna and Der Dachboden have no strict dress code.',
        },
        {
          q: 'Which Vienna rooftop bars are open in winter?',
          a: 'Das LOFT, Aurora Rooftop Bar, Der Dachboden (indoor lounge + views) and Lamée Rooftop (covered terrace) all operate year-round.',
        },
      ],
      de: [
        {
          q: 'Gibt es in Wiener Rooftop-Bars einen Dresscode?',
          a: 'Im Das LOFT und Aurora ist „Smart Casual“ ratsam (keine Sportkleidung). Im JO&JOE Vienna und im Dachboden geht es deutlich lockerer zu.',
        },
        {
          q: 'Welche Rooftop-Bars in Wien sind auch im Winter geöffnet?',
          a: 'Das LOFT, die Aurora Rooftop Bar, der Dachboden (mit großer Indoor-Lounge) sowie das überdachte Lamée Rooftop sind ganzjährig geöffnet.',
        },
      ],
    },
    sources: [
      'Official websites: dasloftwien.at, bar-aurora.at, dachbodenwien.at, joandjoe.com, lameerooftop.com',
      'WienTourismus (wien.info) Rooftop & Bar Listings',
    ],
  },

  // 3. NEW ARTICLE: Best Irish Pubs & Weekly Pub Quizzes in Vienna
  {
    id: 'best-irish-pubs-pub-quiz-vienna',
    enSlug: 'best-irish-pubs-pub-quiz-vienna',
    deSlug: 'beste-irish-pubs-pub-quiz-wien',
    updatedAt: '2026-12-15',
    image: '/assets/img/bars/Charlie-Ps-Irish-Pub-Vienna.webp',
    kicker: { en: 'Irish Pubs & Quiz Calendar', de: 'Irish Pubs & Pub Quiz' },
    title: {
      en: 'Best Irish Pubs & Weekly Pub Quizzes in Vienna (Mon–Sun Calendar)',
      de: 'Die besten Irish Pubs & Pub-Quiz-Termine in Wien (Mo–So Kalender)',
    },
    seoTitle: {
      en: 'Best Irish Pubs & Pub Quizzes in Vienna (2027 Schedule & Deals)',
      de: 'Pub Quiz Wien & Beste Irish Pubs (Termine Mo–So, Deals & Karte)',
    },
    description: {
      en: 'Weekly Vienna Pub Quiz schedule (Mon Four Bells, Tue Johnny’s Pub, Thu Shebeen, Sun Charlie P’s) plus the best Irish pubs for Guinness, live sports & student deals.',
      de: 'Alle fixen Pub-Quiz-Abende in Wien (Mo Four Bells, Di Johnny’s, Do Shebeen, So Charlie P’s) plus die besten Irish Pubs mit Happy Hour & Live-Sport.',
    },
    intro: {
      en: 'Vienna has one of Continental Europe’s strongest Irish pub scenes — packed with live rugby & Premier League screens, English-language trivia nights, and student-friendly pint deals. Here is your complete Monday-to-Sunday Pub Quiz calendar and top pub guide.',
      de: 'Wien hat eine der lebendigsten Irish-Pub-Szenen Mitteleuropas — mit spannenden Pub-Quizzes auf Deutsch & Englisch, Live-Fußball, Rugby und fairen Pint-Aktionen. Hier findest du den kompletten Wochenkalender.',
    },
    venueSlugs: [
      'the-long-hall',
      'the-short-hall',
      'molly-darcys-vienna',
      'four-bells-irish-pub',
      'flanagans-vienna',
      'bockshorn-irish-pub',
      'golden-harp-meidling',
      'charlie-ps',
      'johnnys-pub-vienna',
      'dublin-irish-pub',
    ],
    comparisonTable: {
      en: {
        title: 'Best Vienna Irish Pubs — Guinness, Live Music & Weekly Pub Quiz Calendar',
        headers: ['Pub & District', 'Signature Vibe / Strength', 'Pub Quiz / Music / Deal'],
        rows: [
          ['Bockshorn Irish Pub (1010 · Naglergasse 7)', 'Vienna’s oldest & smallest Irish pub', 'Eccentric charm + fair 1010 draft pints'],
          ['The Long Hall (1080 · Florianigasse 2)', 'Weekend brunch, live music & outdoor screen', 'Authentic craic + sports & live acoustics'],
          ['The Short Hall (1070 · Spittelberg)', 'Cosy Neubau living-room pub', 'Monday Stelze + Kozel Pint €25'],
          ["Molly Darcy's (1010 · Teinfaltstraße 6)", 'Historic vaulted pub near Rathaus', 'Guinness, pub quizzes & live rugby/football'],
          ['Four Bells (1040 · Schleifmühlgasse 2)', 'Darts, whiskey & bookable party cellar', 'Mon 19:00 Pub Quiz + weekday 16–17h Happy Hour'],
          ["Flanagan's (1010 · Schwarzenbergstr. 1–3)", 'Irish-owned 1st-district classic', 'Irish stew, Guinness & central atmosphere'],
          ['The Golden Harp (1120 · Meidlinger Hauptstr. 82)', 'Irish pub meets Viennese coffeehouse', 'Praised Guinness pour + lunch menus'],
          ["Charlie P's (1090 · Währinger Str. 3)", 'Student & expat flagship near Uni Wien', 'Sun 19:30 Jackpot Quiz + Cellar Bar Happy Hour'],
        ],
      },
      de: {
        title: 'Die besten Irish Pubs in Wien — Guinness, Live-Musik & Pub-Quiz-Kalender',
        headers: ['Pub & Bezirk', 'Besonderheit / Atmosphäre', 'Pub Quiz / Musik / Deal'],
        rows: [
          ['Bockshorn Irish Pub (1010 · Naglergasse 7)', 'Wiens ältestes & kleinstes Irish Pub', 'Kult-Charme & faire Innenstadt-Bierpreise'],
          ['The Long Hall (1080 · Florianigasse 2)', 'Brunch, Live-Musik & Outdoor-Screen', 'Authentisches Flair & Akustik-Abende'],
          ['The Short Hall (1070 · Spittelberg)', 'Gemütliches Wohnzimmer-Pub in Neubau', 'Montags-Stelze inkl. Pint Kozel €25'],
          ["Molly Darcy's (1010 · Teinfaltstraße 6)", 'Gewölbe-Pub zwischen Rathaus & Schottentor', 'Guinness, Pub-Quizzes & Live-Rugby'],
          ['Four Bells (1040 · Schleifmühlgasse 2)', 'Darts, Whiskey & eigener Partykeller', 'Mo 19:00 Pub Quiz + Mo–Fr 16–17h Happy Hour'],
          ["Flanagan's (1010 · Schwarzenbergstr. 1–3)", 'Irisch geführter Innenstadt-Klassiker', 'Irish Stew, Guinness & zentrale Lage'],
          ['The Golden Harp (1120 · Meidlinger Hauptstr. 82)', 'Irish Pub trifft Wiener Kaffeehaus', 'Top gezapftes Guinness & Mittagsmenüs'],
          ["Charlie P's (1090 · Währinger Str. 3)", 'Uni-Wien-Klassiker & Expats', 'So 19:30 Jackpot Quiz + Cellar Happy Hour'],
        ],
      },
    },
    internalLinks: {
      en: [
        { label: 'Premier League Bars Vienna', href: '/blog/best-bars-watch-premier-league-vienna/' },
        { label: 'Champions League Bars Vienna', href: '/blog/best-bars-watch-champions-league-vienna/' },
        { label: 'Vienna Happy Hours Today', href: '/' },
        { label: 'Bockshorn Irish Pub (1010)', href: '/bars/bockshorn-irish-pub/' },
      ],
      de: [
        { label: 'Premier League schauen Wien', href: '/de/blog/premier-league-schauen-wien/' },
        { label: 'Champions League schauen Wien', href: '/de/blog/champions-league-schauen-wien/' },
        { label: 'Happy Hours Wien heute', href: '/de/' },
        { label: 'Bockshorn Irish Pub (1010)', href: '/de/bars/bockshorn-irish-pub/' },
      ],
    },
    sections: {
      en: [
        {
          heading: 'Why Vienna Pub Quizzes Sell Out Every Week',
          body: 'Whether you are a group of Vienna locals, expats or Erasmus students, pub quizzes are one of the best midweek nights out in town. Teams typically consist of 4 to 6 people, entry is either free or a few euros into the prize pot, and winners walk away with bar tabs or cash jackpots.\n\nAlways reserve your table at least 3–5 days ahead — especially for Charlie P’s Sunday Jackpot Quiz and Four Bells on Mondays.',
        },
        {
          heading: 'Best Irish Pubs for Deals & Food Specials',
          body: 'Not every Irish pub in Vienna costs tourist prices. Dublin Irish Pub on Gumpendorfer Straße (1060) serves 0.5L Hopfenperle draft beer for €3.90 and spritzers for €4.90 from Sunday through Tuesday. In Neubau, The Short Hall offers Monday Stelze Night (beer-roasted pork knuckle + 1 pint of Kozel for €25), while Charlie P’s pairs its Tue–Sat Cellar Bar Happy Hour with Medical Tuesday student nights.',
        },
      ],
      de: [
        {
          heading: 'Warum Wiener Pub-Quizzes jede Woche ausgebucht sind',
          body: 'Pub-Quizzes gehören zu den geselligsten Abenden unter der Woche in Wien — ideal für Freundesgruppen von 4–6 Personen, Studierende und Firmen-Teams. Meist gibt es Bar-Gutscheine oder Jackpots zu gewinnen.\n\nWichtig: Unbedingt 3 bis 5 Tage im Voraus telefonisch oder online reservieren — besonders beim Charlie P’s Sonntags-Quiz und montags im Four Bells.',
        },
        {
          heading: 'Die besten Irish Pubs für Deals & Essen',
          body: 'Im Dublin Irish Pub (1060, Gumpendorfer Straße) kosten 0,5L Bier von Sonntag bis Dienstag nur €3,90 und Spritzer €4,90. In Neubau lockt The Short Hall mit der Montags-Stelze inkl. Pint Kozel um €25, und im Charlie P’s beim Schottentor warten Cellar-Bar Happy Hour und Medical Tuesday.',
        },
      ],
    },
    faqs: {
      en: [
        {
          q: 'Are pub quizzes in Vienna held in English?',
          a: 'Yes! Charlie P’s (Sunday), Four Bells (Monday), Johnny’s Pub (Tuesday) and Shebeen (Thursday) are very popular with international crowds and run quizzes in English or bilingually.',
        },
        {
          q: 'Which Vienna Irish pub is best for big groups?',
          a: 'Charlie P’s (1090), Four Bells (1040, private party cellar), The Long Hall (1080) and Dick Mack’s (1010) all easily host groups of 15 to 100+ guests.',
        },
      ],
      de: [
        {
          q: 'Auf welcher Sprache laufen Pub-Quizzes in Wien?',
          a: 'In den großen Irish & International Pubs (Charlie P’s, Four Bells, Johnny’s Pub, Shebeen) werden die Fragen meist auf Englisch oder zweisprachig gestellt.',
        },
        {
          q: 'Welches Irish Pub in Wien eignet sich am besten für Gruppen?',
          a: 'Charlie P’s (1090), Four Bells (1040, eigener Partykeller), The Long Hall (1080) und Dick Mack’s (1010) haben viel Platz für Gruppen von 15 bis 100+ Personen.',
        },
      ],
    },
    sources: [
      'Official websites: charlieps.at, fourbells.at, johnnys-pub.at, shebeen.at, theshorthall.at',
      'Vienna Würstelstand & CrimeRunners Pub Quiz Listings',
    ],
  },

  // 4. NEW ARTICLE: Bermudadreieck Vienna Bar Guide
  {
    id: 'bermudadreieck-vienna-guide',
    enSlug: 'bermudadreieck-vienna-bar-guide',
    deSlug: 'bermudadreieck-wien-bars-guide',
    updatedAt: '2026-12-15',
    image: '/assets/img/bars/meinz-bar.webp',
    kicker: { en: 'Neighborhood Guide · 1010', de: 'Grätzl-Guide · 1010 Wien' },
    title: {
      en: 'Bermudadreieck Vienna Bar Guide: Best Happy Hours, Pubs & Bar-Hopping Route',
      de: 'Bermudadreieck Wien Guide: Die besten Bars, Happy Hours & Bar-Hopping Route',
    },
    seoTitle: {
      en: 'Bermudadreieck Vienna Nightlife Guide (1010): Best Bars & Happy Hours',
      de: 'Bermudadreieck Wien Bars & Happy Hours (1010 Schwedenplatz Guide)',
    },
    description: {
      en: 'Explore Vienna’s famous Bermudadreieck near Schwedenplatz (Rabensteig, Seitenstettengasse, Sterngasse): verified happy hours, €4.10 beers, €5.50 cocktails & sports bars.',
      de: 'Alles über das Wiener Bermudadreieck beim Schwedenplatz (Rabensteig, Seitenstettengasse, Sterngasse): geprüfte Happy Hours, €4,10 Bier, €5,50 Cocktails & Kult-Bars.',
    },
    intro: {
      en: 'Tucked just two minutes from Schwedenplatz (U1/U4) between Rabensteig, Seitenstettengasse, Judengasse and Sterngasse, the "Bermuda Triangle" is Vienna’s densest historic nightlife quarter — named because friends famously disappear into its lanes until 04:00.',
      de: 'Nur zwei Gehminuten vom Schwedenplatz (U1/U4) zwischen Rabensteig, Seitenstettengasse, Judengasse und Sterngasse liegt Wiens ältestes und dichtestes Ausgehviertel. Hier findest du die besten Happy Hours und eine perfekte Bar-Hopping-Route.',
    },
    venueSlugs: [
      'heartbeat-cocktail-bar',
      'daiquiri-shotothek',
      'casablanca-vienna',
      'meinz-sportsbar',
      'pickwicks-pub',
      'dick-macks-irish-pub',
      'kaktus-bar-vienna',
      'chill-out-lounge',
    ],
    comparisonTable: {
      en: {
        title: 'Suggested Bermudadreieck Bar-Hopping Route (All Within 4 Minutes Walk)',
        headers: ['Stop & Time', 'Venue & Street', 'Why Go Here'],
        rows: [
          ['Stop 1 · 18:00', "Pickwick's Pub (Marc-Aurel-Str. 10–12)", 'Kick off with the 18:00–19:00 Beer Happy Hour'],
          ['Stop 2 · 19:15', 'Heartbeat Cocktail Bar (Judengasse 7/7)', 'Cocktails from €5.50 during the 5-hour happy hour (18–23h)'],
          ['Stop 3 · 20:30', 'Daiquiri Shotothek (Sterngasse 2) or MEINZ (Seitenstettengasse 5)', '€20 weekend shot bundles OR live Champions League / NFL'],
          ['Stop 4 · 22:00+', 'Casablanca (Rabensteig 8) & Kaktus Bar (Seitenstettengasse 5)', '€4.10 0.5L Zwickl beer until 01:00, then party until 04:00'],
        ],
      },
      de: {
        title: 'Perfekte Bar-Hopping-Route im Bermudadreieck (alles in 4 Min. zu Fuß)',
        headers: ['Stopp & Zeit', 'Lokal & Gasse', 'Warum sich der Stopp lohnt'],
        rows: [
          ['Stopp 1 · 18:00', "Pickwick's Pub (Marc-Aurel-Str. 10–12)", 'Start mit der 18:00–19:00 Uhr Bier Happy Hour'],
          ['Stopp 2 · 19:15', 'Heartbeat Cocktail Bar (Judengasse 7/7)', 'Cocktails ab €5,50 während der 5-Stunden-Happy-Hour (18–23 Uhr)'],
          ['Stopp 3 · 20:30', 'Daiquiri Shotothek (Sterngasse 2) oder MEINZ (Seitenstettengasse 5)', '€20 Shot-Bundles am Wochenende ODER Live-Sport & Burger'],
          ['Stopp 4 · 22:00+', 'Casablanca (Rabensteig 8) & Kaktus Bar (Seitenstettengasse 5)', '€4,10 Ottakringer Zwickl bis 01:00 Uhr, danach Party bis 04:00'],
        ],
      },
    },
    internalLinks: {
      en: [
        { label: 'All 1010 Innere Stadt Deals', href: '/vienna/district/1010-innere-stadt/' },
        { label: 'Late-Night Happy Hours', href: '/vienna/late-night-happy-hour/' },
        { label: 'Bars Open Now', href: '/vienna/bars-open-now/' },
      ],
      de: [
        { label: 'Alle Deals in 1010 Wien', href: '/de/wien/bezirk/1010-innere-stadt/' },
        { label: 'Late-Night Bars Wien', href: '/de/wien/late-night-bars/' },
        { label: 'Bars jetzt geöffnet', href: '/de/wien/bars-jetzt-geoeffnet/' },
      ],
    },
    sections: {
      en: [
        {
          heading: 'Why the Bermudadreieck Works So Well Without Taxis',
          body: 'Unlike sprawling nightlife cities, every major bar in the Bermudadreieck sits within 250 meters of Schwedenplatz. Along Rabensteig and Seitenstettengasse you can pair classic Viennese institutions (like Krah Krah and Bermuda Bräu) with modern sports bars (MEINZ), hidden cocktail lounges (Chill out Lounge, Heartbeat) and late-night party staples (Kaktus Bar, Dick Mack’s).',
        },
        {
          heading: 'Best Days & Times to Visit',
          body: 'Monday to Wednesday feels relaxed and easy for after-work pints or finding seats during happy hour. Thursday through Saturday night brings peak energy across the cobblestones — in spring and summer, the outdoor Schanigärten fill up by 19:00. Because U1 and U4 run all night on Friday and Saturday nights (plus night buses N29/N31), getting home is effortless.',
        },
      ],
      de: [
        {
          heading: 'Bar-Hopping ohne Taxi mitten im 1. Bezirk',
          body: 'Der größte Vorteil des Bermudadreiecks ist seine enorme Dichte: Rund um Rabensteig, Seitenstettengasse, Sterngasse und Judengasse liegen über ein Dutzend Bars in 3 Gehminuten Entfernung. Kult-Klassiker wie Krah Krah und Bermuda Bräu treffen direkt auf moderne Sportsbars (MEINZ), Cocktailbars (Heartbeat, Chill out Lounge) und Party-Dauerbrenner (Kaktus Bar, Dick Mack’s).',
        },
        {
          heading: 'Beste Tage & Anreise',
          body: 'Von Montag bis Mittwoch genießt du entspannte Feierabend-Stimmung und sichere Plätze in der Happy Hour. Donnerstag bis Samstag herrscht Hochbetrieb bis 04:00 Uhr früh — im Sommer mit belebten Schanigärten. Anreise ideal per U1 oder U4 bis Schwedenplatz (am Wochenende mit 24h-U-Bahn).',
        },
      ],
    },
    faqs: {
      en: [
        {
          q: 'How do I get to the Bermudadreieck in Vienna?',
          a: 'Take the U1 or U4 metro to Schwedenplatz, exit toward Rotenturmstraße/Rabensteig, and walk 2 minutes into Rabensteig and Seitenstettengasse (1010 Vienna).',
        },
        {
          q: 'Are there cheap bars in the Bermudadreieck?',
          a: 'Yes — Heartbeat Cocktail Bar (cocktails from €5.50), Casablanca (€4.10 0.5L beer 21:00–01:00), Pickwick’s Pub, Look Bar and Daiquiri Shotothek all offer strong budget deals in 1010.',
        },
      ],
      de: [
        {
          q: 'Wie komme ich ins Bermudadreieck in Wien?',
          a: 'Mit der U1 oder U4 bis zur Station Schwedenplatz fahren — von dort sind Rabensteig, Seitenstettengasse und Judengasse nur 2 Gehminuten entfernt.',
        },
        {
          q: 'Kann man im Bermudadreieck günstig trinken?',
          a: 'Ja: Heartbeat Cocktail Bar (ab €5,50), Casablanca (€4,10 Krügerl von 21–01 Uhr), Pickwick’s Pub, Look Bar und die Daiquiri Shotothek bieten sehr faire Happy-Hour-Preise.',
        },
      ],
    },
    sources: [
      'WienTourismus (wien.info) & Ganz-Wien Bermudadreieck Guides',
      'Official venue pages: meinz-sportsbar.at, kaktusbar.at, casablanca.gusti.at, pickwicks.at',
    ],
  },

  // 5. NEW ARTICLE: Best After-Work Drinks & Bars in Vienna
  {
    id: 'afterwork-bars-vienna',
    enSlug: 'afterwork-drinks-vienna',
    deSlug: 'afterwork-bars-wien',
    updatedAt: '2026-12-15',
    image: '/assets/img/bars/pointers.webp',
    kicker: { en: 'Afterwork Guide · Thu & Fri', de: 'Afterwork Guide · Do & Fr' },
    title: {
      en: 'After-Work Drinks in Vienna: Best Bars by District (1010, 1020, 1040, 1070)',
      de: 'Afterwork in Wien: Die besten Bars für Donnerstag & Freitag nach Bezirk',
    },
    seoTitle: {
      en: 'Best After-Work Bars & Drinks in Vienna (2027 District Guide)',
      de: 'Afterwork Wien: Beste Bars für Donnerstag & Freitag (1010, 1020, 1040, 1070)',
    },
    description: {
      en: 'Where to go for after-work drinks in Vienna on Thursday and Friday: best bars, aperitivo terraces, happy hours (16:00–20:00) and team booking options by district.',
      de: 'Wo geht man in Wien am Donnerstag & Freitag zum Afterwork? Die besten Bars, Happy Hours (16–20 Uhr), Dachterrassen und Team-Locations in 1010, 1020, 1040 & 1070.',
    },
    intro: {
      en: 'Thursday and Friday between 16:30 and 20:00 are Vienna’s golden after-work hours. Whether your team wants a relaxed Beer & Sprizz happy hour near Karlsplatz, skyline cocktails overlooking the Danube Canal or a reserved table for 25 colleagues, here are the best Vienna after-work spots by district.',
      de: 'Donnerstag und Freitag zwischen 16:30 und 20:00 Uhr sind in Wien klassische Afterwork-Zeit. Egal ob entspannte Bier- & Sprizz-Happy-Hour beim Karlsplatz, Aperitivo am Donaukanal oder reservierter Bereich für 25 Kolleg:innen — hier sind Wiens beste Afterwork-Adressen nach Bezirk.',
    },
    venueSlugs: [
      'pointers-vienna',
      'santos-wieden',
      'krugers-american-bar',
      'das-loft-vienna',
      'mabels-no90',
      'hard-rock-cafe-vienna',
      '1516-brewing-company',
      'jo-and-joe-vienna',
    ],
    comparisonTable: {
      en: {
        title: 'Best Vienna After-Work Spots by District & Vibe',
        headers: ['District', 'Top After-Work Bars', 'Early Happy Hour / Draw', 'Best For'],
        rows: [
          ['1010 Innere Stadt', "Kruger's, 1516 Brewing, Hard Rock Cafe, Bar Campari", '16:00–20:00 happy hours & Italian aperitivo', 'Office teams near Ring & Stephansplatz'],
          ['1040 Wieden', 'Pointers Vienna, Santos Wieden', 'Pointers 16–18h Beer & Sprizz · Santos 16–20h €9.90', 'Karlsplatz / TU Wien & relaxed team dinners'],
          ['1070 Neubau', 'Der Dachboden (25hours), Santos Neubau, St. Art, Meeru', 'Sunset rooftop views & €6.50–€9.90 cocktails', 'Creative agencies & MuseumsQuartier crowd'],
          ['1020 Leopoldstadt', 'Das LOFT, Spelunke, Donaukanal bars', 'Skyline views & waterfront aperitivo', 'Client drinks & summer evenings'],
          ['1100 Hauptbahnhof', "Mabel's No90, Belushi's Vienna, Aurora Rooftop", "Mabel's €4 off cocktails 18–20h · Belushi's 17–21h", 'Quartier Belvedere / Erste Campus offices'],
        ],
      },
      de: {
        title: 'Die besten Afterwork-Bars in Wien nach Bezirk',
        headers: ['Bezirk', 'Top Afterwork-Lokale', 'Happy Hour / Highlight', 'Ideal für'],
        rows: [
          ['1010 Innere Stadt', "Kruger's, 1516 Brewing, Hard Rock Cafe, Bar Campari", '16–20 Uhr Happy Hours & Aperitivo', 'Büros rund um Ring & Innenstadt'],
          ['1040 Wieden', 'Pointers Vienna, Santos Wieden', 'Pointers 16–18 Uhr Bier & Sprizz · Santos 16–20 Uhr €9,90', 'Karlsplatz, TU Wien & lockere Team-Abende'],
          ['1070 Neubau', 'Der Dachboden (25hours), Santos Neubau, St. Art, Meeru', 'Dachterrasse & Cocktails ab €6,50', 'Agenturen & Kreativ-Szene beim MQ'],
          ['1020 Leopoldstadt', 'Das LOFT, Spelunke, Donaukanal-Bars', 'Skyline-Blick & Drinks am Wasser', 'Kunden-Drinks & Sommerabende'],
          ['1100 Hauptbahnhof', "Mabel's No90, Belushi's Vienna, Aurora Rooftop", "Mabel's €4 Rabatt (18–20 Uhr) · Belushi's 17–21 Uhr", 'Quartier Belvedere & Erste Campus'],
        ],
      },
    },
    internalLinks: {
      en: [
        { label: 'Corporate & Team Group Bookings', href: '/vienna/group-bookings/' },
        { label: '1040 Wieden Bars', href: '/vienna/district/1040-wieden/' },
        { label: '1070 Neubau Bars', href: '/vienna/district/1070-neubau/' },
      ],
      de: [
        { label: 'Team- & Firmen-Gruppenbuchung', href: '/de/wien/gruppenbuchung/' },
        { label: 'Bars in 1040 Wieden', href: '/de/wien/bezirk/1040-wieden/' },
        { label: 'Bars in 1070 Neubau', href: '/de/wien/bezirk/1070-neubau/' },
      ],
    },
    sections: {
      en: [
        {
          heading: 'Smart Timing: Beat the 17:30 Thursday Rush',
          body: 'Vienna office crowds pour out between 17:00 and 18:00 on Thursdays and Fridays. Arriving at 16:30–17:00 gives you two big advantages: you grab prime terrace/bar seating before places like Der Dachboden or Pointers fill up, and you land straight inside Vienna’s best 16:00–19:00 happy-hour windows.',
        },
        {
          heading: 'Planning an Office After-Work for 15–60 Colleagues?',
          body: 'Don’t spend an afternoon calling bars one by one. Submit a free 60-second enquiry on our Vienna Group Bookings page with your date, preferred district (e.g. 1010, 1040 or 1100 near Hauptbahnhof) and headcount — suitable partner bars respond directly with reserved areas and optional food/drink packages.',
        },
      ],
      de: [
        {
          heading: 'Timing-Tipp: Vor der 17:30-Welle da sein',
          body: 'Donnerstags und freitags strömen Wiener Bürogemeinschaften punkt 17:00–18:00 Uhr in die Bars. Wer schon um 16:30–17:00 Uhr startet, sichert sich nicht nur die besten Plätze auf Terrassen wie im Dachboden oder bei Pointers, sondern nutzt gleichzeitig die stärksten Happy-Hour-Fenster (16:00–19:00 Uhr).',
        },
        {
          heading: 'Firmen-Afterwork für 15–60 Kolleg:innen geplant?',
          body: 'Statt 10 Lokale einzeln anzurufen, nutze einfach unsere kostenlose Gruppenbuchung: Datum, Bezirk und Personenanzahl angeben — passende Wiener Partner-Bars melden sich direkt mit freien Bereichen und Getränkepaketen.',
        },
      ],
    },
    faqs: {
      en: [
        {
          q: 'What is the best evening for after-work drinks in Vienna?',
          a: 'Thursday is Vienna’s #1 corporate after-work night, followed closely by Friday from 16:00 onwards.',
        },
        {
          q: 'Where are the best after-work happy hours near Vienna Hauptbahnhof / Quartier Belvedere?',
          a: 'Mabel’s No90 (€4 off cocktails daily 18:00–20:00), Belushi’s Vienna (17:00–21:00 daily drink deals + €7 Cocktail Thursday) and Aurora Rooftop Bar are all within a 5-minute walk.',
        },
      ],
      de: [
        {
          q: 'Welcher Tag ist in Wien der beste Afterwork-Tag?',
          a: 'Donnerstag ist in Wien der klassische Afterwork-Abend schlechthin, dicht gefolgt vom Freitag ab 16:00 Uhr.',
        },
        {
          q: 'Welche Afterwork-Bars liegen beim Hauptbahnhof / Quartier Belvedere?',
          a: 'Mabel’s No90 (täglich 18–20 Uhr €4 Rabatt auf Cocktails), Belushi’s Vienna (17–21 Uhr Happy Hour & Cocktail-Donnerstag €7) sowie die Aurora Rooftop Bar im Andaz.',
        },
      ],
    },
    sources: [
      'Official venue sites: pointers.at, santos-bar.com, mabels90.at, dasloftwien.at, krugers.at',
      'Falstaff, Gastro.News & Wienerin After-Work Guides',
    ],
  },

  // === EXISTING 3 CORE PILLAR GUIDES (Upgraded with Images & Links) ===
  {
    id: 'best-happy-hours',
    enSlug: 'best-happy-hours-vienna',
    deSlug: 'beste-happy-hours-wien',
    updatedAt: '2026-12-15',
    image: '/assets/img/bars/hard-rock-cafe.webp',
    kicker: { en: 'Vienna Bar Guide', de: 'Wien Bar-Guide' },
    title: {
      en: 'Best Happy Hours in Vienna (2027 Verified Guide)',
      de: 'Die besten Happy Hours in Wien (2027 Guide)',
    },
    seoTitle: {
      en: 'Best Happy Hours in Vienna 2027 | Verified Cocktail & Beer Deals',
      de: 'Beste Happy Hours in Wien 2027 | Geprüfte Cocktail- & Bier-Deals',
    },
    description: {
      en: 'Updated guide to the best happy hours in Vienna with verified prices, exact times, districts and interactive map links.',
      de: 'Aktueller Guide für die besten Happy Hours in Wien mit geprüften Preisen, Uhrzeiten, Bezirken und Karte.',
    },
    intro: {
      en: 'Most online Vienna happy hour lists are years out of date. Below are our highest-value verified happy hours across 1010, Neubau, Wieden, Hauptbahnhof and the Gürtel — sorted by what you actually want to drink.',
      de: 'Viele Happy-Hour-Listen im Netz sind hoffnungslos veraltet. Hier findest du unsere stärksten geprüften Happy Hours in 1010, Neubau, Wieden, am Gürtel und beim Hauptbahnhof — übersichtlich nach Budget und Bezirk.',
    },
    venueSlugs: [
      'loco-bar-vienna',
      'travelshack',
      'belushis',
      'pickwicks-pub',
      'downstairs-vienna',
      'heartbeat-cocktail-bar',
      'cafe-saadi',
      'cocktailbar-meeru',
      'krugers-american-bar',
      'pointers-vienna',
      'santos-wieden',
      'loop-vienna',
    ],
    sections: {
      en: [
        {
          heading: 'Best Happy Hours Under €6 in Vienna',
          body: 'If price is your top priority, start early at Travelshack (1150, €2.50 beer & spritzer 17:00–19:00), head to Dublin Irish Pub on Sun–Tue (€3.90 beer, €4.90 spritzer), or visit Heartbeat Cocktail Bar in 1010 (cocktails from €5.50 from 18:00–23:00). For late-night beer in the city centre, Casablanca serves 0.5L Ottakringer Rotes Zwickl for €4.10 daily from 21:00–01:00.',
        },
        {
          heading: 'Best Cocktail Happy Hours (Quality + Value)',
          body: 'For proper cocktails at fair prices, Cocktailbar Meeru in 1070 Neubau (€6.50 all cocktails Tue–Fri 20:00–23:00), Café Saadi in 1160 (€5.90 daily 19:00–24:00), Mabel’s No90 near Hauptbahnhof (€4 off every cocktail daily 18:00–20:00), and Santos Wieden (€9.90 Happy Hora 16:00–20:00 & 23:00–00:00) consistently deliver the strongest value.',
        },
        {
          heading: 'Best Areas for Bar Hopping in Vienna',
          body: 'Three zones beat the rest for walking between happy hours: (1) Bermudadreieck / Schwedenplatz (1010) for dense pubs, sports bars and shot deals; (2) Siebensterngasse in Neubau (1070) for cocktails and late-night pubs; and (3) Mariahilfer & Währinger Gürtel (1080/1090/1150) for student-friendly 1+1 specials.',
        },
      ],
      de: [
        {
          heading: 'Die günstigsten Happy Hours unter €6 in Wien',
          body: 'Für das kleinste Budget starten das Travelshack am Mariahilfer Gürtel (Bier & Spritzer um €2,50 von 17:00–19:00), das Dublin Irish Pub (So–Di Bier €3,90, Spritzer €4,90) und die Heartbeat Cocktail Bar im 1. Bezirk (Cocktails ab €5,50 von 18:00–23:00). Wer spät abends im Zentrum günstig Bier trinken will, findet im Casablanca täglich 21:00–01:00 Uhr das 0,5L Zwickl um €4,10.',
        },
        {
          heading: 'Beste Cocktail Happy Hours mit Top-Preis-Leistung',
          body: 'Für richtig gute Cocktails zu fairen Preisen empfehlen wir die Cocktailbar Meeru in 1070 Neubau (alle Cocktails €6,50, Di–Fr 20:00–23:00), Café Saadi (1160, €5,90 täglich 19–24 Uhr), Mabel’s No90 beim Hauptbahnhof (€4 Rabatt auf alle Cocktails, täglich 18:00–20:00) und das Santos Wieden (Happy Hora €9,90 von 16:00–20:00 & 23:00–00:00).',
        },
        {
          heading: 'Die besten Viertel für Bar-Hopping in Wien',
          body: 'Drei Zonen eignen sich perfekt für mehrere Deals an einem Abend: das Bermudadreieck rund um den Schwedenplatz (1010), das Siebensternviertel in Neubau (1070) sowie die Gürtel-Bögen (1080, 1090, 1150).',
        },
      ],
    },
    faqs: {
      en: [
        {
          q: 'What time is happy hour in Vienna?',
          a: 'Most Vienna happy hours start between 16:00 and 18:00 and run until 20:00–21:00. Several bars (like Loop, Santos, Casablanca and Bukowski) also run late-night happy hours between 21:00 and 01:00.',
        },
        {
          q: 'Do Vienna bars offer 2-for-1 drinks?',
          a: 'Yes — Travelshack (1150) and Belushi’s Vienna (1100) both offer recurring 2-for-1 / 1+1 long drink and spirit deals, while Hard Rock Cafe Vienna offers 50% off selected drinks Sun–Fri.',
        },
      ],
      de: [
        {
          q: 'Wann ist in Wien normalerweise Happy Hour?',
          a: 'Die meisten Wiener Happy Hours starten zwischen 16:00 und 18:00 Uhr und laufen bis 20:00 oder 21:00 Uhr. Mehrere Lokale (z. B. Loop, Santos, Casablanca, Bukowski) bieten zusätzlich späte Happy Hours ab 21:00 bzw. 23:00 Uhr.',
        },
        {
          q: 'Gibt es in Wien 1+1 Gratis Drink-Deals?',
          a: 'Ja — besonders bekannt sind das Travelshack (1150) und Belushi’s Vienna (1100) mit regelmäßigen 1+1 Longdrink-Aktionen sowie das Hard Rock Cafe Wien mit 50% Rabatt auf ausgewählte Drinks.',
        },
      ],
    },
  },
  {
    id: 'best-sports-bars',
    enSlug: 'best-sports-bars-vienna',
    deSlug: 'beste-sportsbars-wien',
    updatedAt: '2026-12-16',
    image: '/assets/img/bars/admiral-arena.webp',
    kicker: { en: 'Pillar Guide · All Live Sports', de: 'Komplett-Guide · Alle Sportarten' },
    title: {
      en: 'Best Sports Bars in Vienna (2027): Football, NFL, NBA, Formula 1, Rugby & Darts',
      de: 'Die besten Sportsbars in Wien (2027): Fußball, NFL, NBA, Formel 1, Rugby & Darts',
    },
    seoTitle: {
      en: 'Best Sports Bars in Vienna 2027 | Football, NFL, F1, Rugby & Deals',
      de: 'Beste Sportsbars in Wien 2027 | Fußball, NFL, Formel 1, Rugby & Deals',
    },
    description: {
      en: 'Vienna’s complete multi-sport bar directory: ADMIRAL Arena Prater, MEINZ, Munchy, Belushi’s, Champions, Hendricks & Charlie P’s — organized by sport, district & deals.',
      de: 'Wiens großes Sportsbar-Verzeichnis für Fußball, NFL, NBA, Formel 1, Tennis & Rugby: ADMIRAL Arena Prater, MEINZ, Munchy, Belushi’s, Champions, Hendricks & Charlie P’s.',
    },
    intro: {
      en: 'From 42 m² LED stadium walls in the Prater to smashburger NFL Sundays by Schottenring and Six Nations rugby pints near Schottentor, this is your central directory to Vienna’s best multi-sport bars — linking directly to our specialist guides for Champions League, Premier League, Formula 1, Irish Pubs and Big Screens.',
      de: 'Von 42 m² großen LED-Wänden im Prater über NFL-Sonntage mit Smashburgern am Schottenring bis zu Six-Nations-Rugby beim Schottentor: Hier findest du Wiens Top-Sportsbars nach Sportart und Bezirk — inklusive aller Spezial-Guides.',
    },
    venueSlugs: [
      'admiral-arena-prater',
      'meinz-sportsbar',
      'munchy-urban-kitchen-sports',
      'belushis',
      'champions-sports-bar',
      'hendricks-sportsbar-vienna',
      'charlie-ps',
      'pointers-vienna',
    ],
    comparisonTable: {
      en: {
        title: 'Best Vienna Sports Bars by Sport & District',
        headers: ['Sports Bar & District', 'Top Sports Covered', 'Signature Food / Deal', 'Best For'],
        rows: [
          ['ADMIRAL Arena Prater (1020)', 'Football, NFL, NBA, NHL, Tennis', '42 m² & 15 m² LED walls + big tables', 'Finals, knockouts & huge groups'],
          ['MEINZ Sportsbar (1010)', 'Football (Sky/DAZN), NFL, Formula 1', 'Burgers, cocktails & Bermudadreieck vibe', 'Central 1010 after-work & European nights'],
          ['Munchy (1010 · Schottenring)', 'NFL Sundays, Formula 1, Champions League, Darts', 'Handmade smashburgers until 22:00 + 60-seat fan room', 'F1 with sound & NFL fan clubs'],
          ["Belushi's Vienna (1100)", 'Premier League, NFL, AFL, Champions League', 'Daily 17–21h Happy Hour, €10 Mon Burgers, €0.50 Wed Wings', 'Best match-day drink & food deals'],
          ['Champions Sports Bar (1010)', 'NFL, NBA, NHL, MLB, Football', 'American wings, ribs & classic sports bar booths', 'US sports & Super Bowl nights'],
          ['Hendricks (1020 · Praterstern)', 'Formula 1, MotoGP, Grand Slam Tennis, Football', 'Sky & DAZN · Open until 02:00 daily', 'Late overseas events & motorsport'],
          ["Charlie P's (1090 · Schottentor)", 'Six Nations Rugby, GAA, Premier League, NFL', 'Cellar Bar Happy Hour + Guinness & burgers', 'Expats, rugby fans & English audio'],
        ],
      },
      de: {
        title: 'Die besten Wiener Sportsbars nach Sportart & Bezirk',
        headers: ['Sportsbar & Bezirk', 'Top-Sportarten', 'Essen & Deal-Highlight', 'Ideal für'],
        rows: [
          ['ADMIRAL Arena Prater (1020)', 'Fußball, NFL, NBA, NHL, Tennis', '42 m² & 15 m² LED-Wände + Riesentische', 'Finals, Turniere & große Gruppen'],
          ['MEINZ Sportsbar (1010)', 'Fußball (Sky/DAZN), NFL, Formel 1', 'Burger, Cocktails im Bermudadreieck', 'Zentrales 1010 Afterwork & Europacup'],
          ['Munchy (1010 · Schottenring)', 'NFL Sundays, Formel 1, Champions League, Darts', 'Frische Smashburger bis 22h + 60er Fan-Raum', 'F1 mit Ton & NFL-Fangruppen'],
          ["Belushi's Vienna (1100)", 'Premier League, NFL, AFL, Champions League', 'Täglich 17–21h Happy Hour, €10 Burger, €0,50 Wings', 'Beste Match-Day-Deals in Wien'],
          ['Champions Sports Bar (1010)', 'NFL, NBA, NHL, MLB, Fußball', 'US-Wings, Ribs & klassische Sportsbar-Boxen', 'US-Sport & Super Bowl'],
          ['Hendricks (1020 · Praterstern)', 'Formel 1, MotoGP, Tennis Grand Slams, Fußball', 'Sky & DAZN · Täglich bis 02:00 Uhr offen', 'Motorsport & späte Übersee-Events'],
          ["Charlie P's (1090 · Schottentor)", 'Six Nations Rugby, GAA, Premier League, NFL', 'Cellar Bar Happy Hour, Guinness & Burger', 'Rugby, Expats & englischer Ton'],
        ],
      },
    },
    internalLinks: {
      en: [
        { label: 'Champions League Guide', href: '/blog/best-bars-watch-champions-league-vienna/' },
        { label: 'Premier League Guide', href: '/blog/best-bars-watch-premier-league-vienna/' },
        { label: 'Formula 1 Guide', href: '/blog/best-bars-watch-formula-1-vienna/' },
        { label: 'Irish Pubs & Quiz Guide', href: '/blog/best-irish-pubs-pub-quiz-vienna/' },
        { label: 'Bars with Big Screens', href: '/blog/best-bars-big-screens-vienna/' },
      ],
      de: [
        { label: 'Champions League Guide', href: '/de/blog/champions-league-schauen-wien/' },
        { label: 'Premier League Guide', href: '/de/blog/premier-league-schauen-wien/' },
        { label: 'Formel 1 Guide', href: '/de/blog/formel-1-schauen-wien/' },
        { label: 'Irish Pubs & Pub Quiz', href: '/de/blog/beste-irish-pubs-pub-quiz-wien/' },
        { label: 'Bars mit Großbildschirm', href: '/de/blog/bars-mit-grossbildschirm-wien/' },
      ],
    },
    sections: {
      en: [
        {
          heading: 'Choose by Sport: Football, NFL, F1, Rugby & Tennis',
          body: 'Different Vienna sports bars specialize in very different leagues. For American sports (NFL RedZone, NBA, NHL), head to Munchy (1010), Champions Sports Bar (1010) or Belushi’s (1100). For Formula 1, MotoGP and Grand Slam Tennis, Hendricks at Praterstern (1020) and Munchy are standout picks. For Six Nations Rugby and GAA, Charlie P’s (1090) and Molly Darcy’s (1010) deliver unmatched atmosphere.',
        },
        {
          heading: 'Book Early & Pair Kick-Off with Happy Hour',
          body: 'Top sports bars like Charlie P’s, MEINZ Sportsbar, Munchy, Champions and The Long Hall fill up 60–90 minutes before big kick-offs. For midweek value, Belushi’s Vienna pairs daily 17:00–21:00 happy hours with €10 Monday burgers and €0.50 Wednesday wings — and for groups of 10+, use our free Group Booking Concierge at least 48 hours ahead.',
        },
      ],
      de: [
        {
          heading: 'Nach Sportart wählen: Fußball, NFL, Formel 1, Rugby & Tennis',
          body: 'Für US-Sport (NFL RedZone, NBA, NHL) sind Munchy (1010), Champions Sports Bar (1010) und Belushi’s (1100) erste Wahl. Bei Formel 1, MotoGP und Tennis-Grand-Slams glänzen Hendricks am Praterstern (1020) und Munchy. Und für Six Nations Rugby oder GAA führt kein Weg an Charlie P’s (1090) und Molly Darcy’s (1010) vorbei.',
        },
        {
          heading: 'Rechtzeitig reservieren & Match-Day-Deals nutzen',
          body: 'Bei großen Spielen sind Charlie P’s, MEINZ, Munchy, Champions und The Long Hall oft eine Stunde vor Beginn voll. Für die besten Preise lohnt Belushi’s Vienna (täglich 17–21h Happy Hour + €10 Burger-Montag + €0,50 Wing-Mittwoch) — und ab 10 Personen hilft unsere kostenlose Gruppenbuchung.',
        },
      ],
    },
    faqs: {
      en: [
        {
          q: 'Which Vienna sports bar has the biggest screens?',
          a: 'ADMIRAL Arena Prater (1020) has Vienna’s largest LED walls (42 m² + 15 m²), while MEINZ (1010), Munchy (1010), Champions (1010) and Charlie P’s (1090) are the top central choices.',
        },
        {
          q: 'Where can I watch NFL Sundays in Vienna?',
          a: 'Munchy (1010, Franz-Josefs-Kai 57), Champions Sports Bar (1010), Belushi’s Vienna (1100) and Charlie P’s (1090) all show live Sunday NFL games.',
        },
      ],
      de: [
        {
          q: 'Welche Sportsbar in Wien hat die größten Screens?',
          a: 'Die ADMIRAL Arena Prater (1020) bietet mit 42 m² + 15 m² LED-Wänden die größte Fläche; im Zentrum sind MEINZ (1010), Munchy (1010), Champions (1010) und Charlie P’s (1090) top.',
        },
        {
          q: 'Wo kann man in Wien NFL Sundays schauen?',
          a: 'Im Munchy (1010), in der Champions Sports Bar (1010), im Belushi’s Vienna (1100) und im Charlie P’s (1090) laufen regelmäßig Live-NFL-Sonntage.',
        },
      ],
    },
    sources: [
      'Official venue sites: admiralarenaprater.at, meinz.at, urbankitchen.at, hendricks.at, belushis.com, charlieps.at, pointers.at',
    ],
  },
  {
    id: 'group-party-bars',
    enSlug: 'birthday-group-bars-vienna',
    deSlug: 'geburtstagsfeier-bars-wien',
    updatedAt: '2026-12-15',
    image: '/assets/img/bars/belushis1.jpg',
    kicker: { en: 'Groups & Events', de: 'Gruppen & Feiern' },
    title: {
      en: 'Best Bars in Vienna for Birthdays, After-Work & Group Bookings',
      de: 'Beste Bars in Wien für Geburtstagsfeiern, Afterwork & Gruppen',
    },
    seoTitle: {
      en: 'Best Bars for Birthdays & Group Bookings in Vienna | BarDeals',
      de: 'Bar mieten & Geburtstagsfeier Lokale in Wien (10–150 Personen) | BarDeals',
    },
    description: {
      en: 'Planning drinks for 10 to 150 people in Vienna? Discover group-friendly bars with free reserved areas, shot bundles and drink packages.',
      de: 'Geburtstag, Firmen-Afterwork oder Studentenparty in Wien geplant? Diese Bars bieten reservierte Bereiche, Drink-Pakete und Platz für 10–150 Personen.',
    },
    intro: {
      en: 'Finding a Vienna bar that happily seats 15, 30 or 80 people without demanding a huge minimum spend is tricky. These verified venues welcome birthdays, corporate after-works and student nights — and we can match your group for free.',
      de: 'Eine Bar in Wien zu finden, die unkompliziert 15, 30 oder 80 Personen ohne horrenden Mindestumsatz aufnimmt, kostet oft Stunden. Diese geprüften Lokale sind ideal für Geburtstage, Firmen-Afterworks und Studentenabende.',
    },
    venueSlugs: [
      'belushis',
      'daiquiri-shotothek',
      'charlie-ps',
      'santos-wieden',
      'jo-and-joe-vienna',
      'meinz-sportsbar',
      'the-long-hall',
      'admiral-arena-prater',
    ],
    sections: {
      en: [
        {
          heading: 'How to Save Money on a Bar Birthday in Vienna',
          body: 'Schedule arrival during the venue’s happy hour (e.g., 18:00–20:00) so guests enjoy discounted cocktails or 1+1 drinks right away, and ask for pre-booked shot trays or beer jugs (like Belushi’s or Daiquiri Shotothek) instead of open tabs.',
        },
        {
          heading: 'Let BarDeals Match Your Group in 2 Minutes',
          body: 'Instead of calling 10 venues, submit one free request on our Group Bookings page with your date, preferred district and group size. Suitable partner bars respond directly with availability and area options.',
        },
      ],
      de: [
        {
          heading: 'So sparst du bei der Geburtstagsfeier in einer Wiener Bar',
          body: 'Starte das Treffen direkt in der Happy Hour (z. B. 18:00–20:00 Uhr), damit deine Gäste sofort von reduzierten Drinks profitieren, und frage vorab nach fixen Gruppen-Bundles (z. B. Shot-Trays oder Bierkrüge statt offener Rechnung).',
        },
        {
          heading: 'Kostenlose Gruppen-Anfrage in 2 Minuten',
          body: 'Statt 10 Lokale einzeln anzurufen, sende einfach eine Anfrage über unsere Gruppenbuchungs-Seite. Passende Wiener Partner-Bars melden sich direkt mit Verfügbarkeit und Konditionen.',
        },
      ],
    },
    faqs: {
      en: [
        {
          q: 'Is it free to reserve an area in a Vienna bar?',
          a: 'Many Vienna pubs and cocktail bars reserve tables or semi-private areas for groups of 10–40 with no room hire fee, provided guests buy drinks at the bar.',
        },
      ],
      de: [
        {
          q: 'Kostet es etwas, einen Bereich in einer Wiener Bar zu reservieren?',
          a: 'Viele Wiener Pubs und Cocktailbars reservieren Bereiche für 10–40 Personen kostenlos ohne Raummiete, solange normal konsumiert wird.',
        },
      ],
    },
  },
];
