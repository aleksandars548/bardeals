export interface Guide {
  id: string;
  enSlug: string;
  deSlug: string;
  updatedAt: string;
  title: { en: string; de: string };
  seoTitle: { en: string; de: string };
  description: { en: string; de: string };
  kicker: { en: string; de: string };
  intro: { en: string; de: string };
  venueSlugs: string[];
  sections: {
    en: { heading: string; body: string }[];
    de: { heading: string; body: string }[];
  };
  faqs: {
    en: { q: string; a: string }[];
    de: { q: string; a: string }[];
  };
}

export const guides: Guide[] = [
  {
    id: 'best-happy-hours',
    enSlug: 'best-happy-hours-vienna',
    deSlug: 'beste-happy-hours-wien',
    updatedAt: '2026-12-15',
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
          body: 'For proper cocktails at fair prices, Cocktailbar Meeru in 1070 Neubau (€6.50 all cocktails Tue–Fri 20:00–23:00), Mabel’s No90 near Hauptbahnhof (€4 off every cocktail daily 18:00–20:00), and Santos Wieden (€9.90 Happy Hora 16:00–20:00 & 23:00–00:00) consistently deliver the strongest value.',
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
          body: 'Für richtig gute Cocktails zu fairen Preisen empfehlen wir die Cocktailbar Meeru in 1070 Neubau (alle Cocktails €6,50, Di–Fr 20:00–23:00), Mabel’s No90 beim Hauptbahnhof (€4 Rabatt auf alle Cocktails, täglich 18:00–20:00) und das Santos Wieden (Happy Hora €9,90 von 16:00–20:00 & 23:00–00:00).',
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
    updatedAt: '2026-12-15',
    kicker: { en: 'Live Sports Guide', de: 'Live-Sport Guide' },
    title: {
      en: 'Best Sports Bars in Vienna for Football, Champions League & NFL',
      de: 'Die besten Sportsbars in Wien für Fußball, Champions League & NFL',
    },
    seoTitle: {
      en: 'Best Sports Bars in Vienna 2027 | Champions League, NFL & Pints',
      de: 'Beste Sportsbars in Wien 2027 | Champions League, Bundesliga & NFL',
    },
    description: {
      en: 'Where to watch live football, Champions League, Premier League, Bundesliga, rugby and NFL in Vienna — with big screens, cold pints and group booking tips.',
      de: 'Wo man Champions League, Bundesliga, Premier League, Rugby & NFL in Wien schauen kann — inklusive Deals, Bezirken und Gruppen-Tipps.',
    },
    intro: {
      en: 'Whether you want stadium-sized LED screens in the Prater or a roaring Irish pub pint near Schottentor, these are Vienna’s most reliable sports bars for big matches.',
      de: 'Egal ob riesige LED-Wände im Prater oder echte Irish-Pub-Atmosphäre beim Schottentor: In diesen Wiener Sportsbars verpasst du kein wichtiges Spiel.',
    },
    venueSlugs: [
      'admiral-arena-prater',
      'meinz-sportsbar',
      'charlie-ps',
      'belushis',
      'the-long-hall',
      'the-short-hall',
      'flanagans-vienna',
      'crossfields-australian-pub',
    ],
    sections: {
      en: [
        {
          heading: 'Book Early for Champions League & Major Tournaments',
          body: 'Top sports bars like Charlie P’s, MEINZ Sportsbar and The Long Hall fill up 60–90 minutes before big European or Premier League kick-offs. For groups of 8+, use our free Group Booking Concierge at least 48 hours ahead.',
        },
        {
          heading: 'Best Match-Day Drink & Food Combos',
          body: 'Belushi’s Vienna pairs daily 17:00–21:00 happy hours with €10 Monday burgers and €0.50 Wednesday wings — perfect for midweek Champions League fixtures. In Neubau, The Short Hall combines live sport with Monday Stelze + Kozel pint for €25.',
        },
      ],
      de: [
        {
          heading: 'Für Champions League & Top-Spiele rechtzeitig reservieren',
          body: 'Bei großen Champions-League-, Bundesliga- oder NFL-Abenden sind Charlie P’s, MEINZ Sportsbar und The Long Hall oft schon eine Stunde vor Anpfiff voll. Für Gruppen ab 8 Personen lohnt sich eine frühzeitige Anfrage über unsere Gruppenbuchung.',
        },
        {
          heading: 'Starke Match-Day-Deals',
          body: 'Im Belushi’s Vienna treffen Champions-League-Abende unter der Woche perfekt auf €10 Burger (Montag), €0,50 Wings (Mittwoch) und tägliche 1+1 Drinks. In Neubau kombiniert The Short Hall Live-Sport mit der Montags-Stelze inkl. Pint um €25.',
        },
      ],
    },
    faqs: {
      en: [
        {
          q: 'Which Vienna sports bar has the biggest screens?',
          a: 'ADMIRAL Arena Prater (1020) has the largest LED screens and capacity in Vienna, while MEINZ Sportsbar (1010) and Charlie P’s (1090) are the top central choices.',
        },
      ],
      de: [
        {
          q: 'Welche Sportsbar in Wien hat die größten Screens?',
          a: 'Die ADMIRAL Arena Prater (1020) bietet die größten LED-Wände und den meisten Platz; im Zentrum sind MEINZ Sportsbar (1010) und Charlie P’s (1090) die Top-Adressen.',
        },
      ],
    },
  },
  {
    id: 'group-party-bars',
    enSlug: 'birthday-group-bars-vienna',
    deSlug: 'geburtstagsfeier-bars-wien',
    updatedAt: '2026-12-15',
    kicker: { en: 'Groups & Events', de: 'Gruppen & Feiern' },
    title: {
      en: 'Best Bars in Vienna for Birthdays, After-Work & Group Bookings',
      de: 'Beste Bars in Wien für Geburtstagsfeiern, Afterwork & Gruppen',
    },
    seoTitle: {
      en: 'Best Bars for Birthdays & Group Bookings in Vienna | BarDeals',
      de: 'Bar mieten & Geburtstagsfeier Bars in Wien | BarDeals',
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
