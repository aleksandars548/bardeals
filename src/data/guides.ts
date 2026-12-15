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
      'charlie-ps',
      'four-bells-irish-pub',
      'johnnys-pub-vienna',
      'shebeen-vienna',
      'the-short-hall',
      'the-long-hall',
      'flanagans-vienna',
      'dublin-irish-pub',
    ],
    comparisonTable: {
      en: {
        title: 'Vienna Weekly Pub Quiz Calendar (Book Early!)',
        headers: ['Day', 'Pub & District', 'Start Time', 'Highlight / Special'],
        rows: [
          ['Monday', 'Four Bells (1040 · Schleifmühlgasse 2)', '19:00', 'Classic Irish pub quiz + bookable party cellar'],
          ['Tuesday', "Johnny's Pub (1040 · Schleifmühlgasse 11)", '19:00', 'Popular Tuesday trivia + huge beer list'],
          ['Thursday', 'Shebeen (1070 · Lerchenfelder Str. 45)', '19:00', 'Neubau trivia night + craft beers & burgers'],
          ['Sunday', "Charlie P's (1090 · Währinger Str. 3)", '19:30', 'Famous Sunday Jackpot Quiz in the cellar bar'],
        ],
      },
      de: {
        title: 'Wiener Pub-Quiz Wochenkalender (Früh reservieren!)',
        headers: ['Wochentag', 'Pub & Bezirk', 'Startzeit', 'Highlight / Special'],
        rows: [
          ['Montag', 'Four Bells (1040 · Schleifmühlgasse 2)', '19:00 Uhr', 'Klassisches Irish Pub Quiz + Partykeller'],
          ['Dienstag', "Johnny's Pub (1040 · Schleifmühlgasse 11)", '19:00 Uhr', 'Beliebtes Dienstags-Quiz + große Bierkarte'],
          ['Donnerstag', 'Shebeen (1070 · Lerchenfelder Str. 45)', '19:00 Uhr', 'Neubau-Quiz + Craft Beer & Burger'],
          ['Sonntag', "Charlie P's (1090 · Währinger Str. 3)", '19:30 Uhr', 'Legendäres Sunday Jackpot Quiz im Keller'],
        ],
      },
    },
    internalLinks: {
      en: [
        { label: "Charlie P's Vienna", href: '/bars/charlie-ps/' },
        { label: 'The Short Hall (Monday Stelze)', href: '/bars/the-short-hall/' },
        { label: 'Best Sports Bars Vienna', href: '/vienna/sports-bars/' },
      ],
      de: [
        { label: "Charlie P's Wien", href: '/de/bars/charlie-ps/' },
        { label: 'The Short Hall (Montags-Stelze)', href: '/de/bars/the-short-hall/' },
        { label: 'Beste Sportsbars Wien', href: '/de/wien/sportsbars/' },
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
    updatedAt: '2026-12-15',
    image: '/assets/img/bars/admiral-arena.webp',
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
      'champions-sports-bar',
      'charlie-ps',
      'belushis',
      'the-long-hall',
      'the-short-hall',
      'chelsea-vienna',
    ],
    sections: {
      en: [
        {
          heading: 'Book Early for Champions League & Major Tournaments',
          body: 'Top sports bars like Charlie P’s, MEINZ Sportsbar, Champions and The Long Hall fill up 60–90 minutes before big European or Premier League kick-offs. For groups of 8+, use our free Group Booking Concierge at least 48 hours ahead.',
        },
        {
          heading: 'Best Match-Day Drink & Food Combos',
          body: 'Belushi’s Vienna pairs daily 17:00–21:00 happy hours with €10 Monday burgers and €0.50 Wednesday wings — perfect for midweek Champions League fixtures. In Neubau, The Short Hall combines live sport with Monday Stelze + Kozel pint for €25.',
        },
      ],
      de: [
        {
          heading: 'Für Champions League & Top-Spiele rechtzeitig reservieren',
          body: 'Bei großen Champions-League-, Bundesliga- oder NFL-Abenden sind Charlie P’s, MEINZ Sportsbar, Champions und The Long Hall oft schon eine Stunde vor Anpfiff voll. Für Gruppen ab 8 Personen lohnt sich eine frühzeitige Anfrage über unsere Gruppenbuchung.',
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
          a: 'ADMIRAL Arena Prater (1020) has the largest LED screens and capacity in Vienna, while MEINZ Sportsbar (1010), Champions (1010) and Charlie P’s (1090) are the top central choices.',
        },
      ],
      de: [
        {
          q: 'Welche Sportsbar in Wien hat die größten Screens?',
          a: 'Die ADMIRAL Arena Prater (1020) bietet die größten LED-Wände und den meisten Platz; im Zentrum sind MEINZ Sportsbar (1010), Champions (1010) und Charlie P’s (1090) die Top-Adressen.',
        },
      ],
    },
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
