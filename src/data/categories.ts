import type { DealType, Venue } from './venues';

export interface CategoryPage {
  id: string;
  enSlug: string;
  deSlug: string;
  name: { en: string; de: string };
  shortLabel: { en: string; de: string };
  seoTitle: { en: string; de: string };
  seoDescription: { en: string; de: string };
  intro: { en: string; de: string };
  filter: (v: Venue) => boolean;
  affiliateQuery: string;
  faqs: {
    en: { q: string; a: string }[];
    de: { q: string; a: string }[];
  };
}

export const categories: CategoryPage[] = [
  {
    id: 'cocktails',
    enSlug: 'cocktail-happy-hour',
    deSlug: 'cocktail-happy-hour',
    name: { en: 'Cocktail Happy Hours in Vienna', de: 'Cocktail Happy Hour in Wien' },
    shortLabel: { en: 'Cocktail Deals', de: 'Cocktail-Deals' },
    seoTitle: {
      en: 'Cocktail Happy Hour Vienna (From €5.50) | Best Deals & Map | BarDeals',
      de: 'Cocktail Happy Hour Wien (ab €5,50) | Beste Cocktailbars & Angebote',
    },
    seoDescription: {
      en: 'Find verified cocktail happy hours across Vienna from €5.50 to €9.90 — updated times, districts and interactive map.',
      de: 'Cocktail Happy Hour & günstige Cocktails in Wien ab €5,50: aktuelle Zeiten, beste Cocktailbars pro Bezirk und interaktive Karte.',
    },
    intro: {
      en: 'From €5.50 city-centre cocktails near Schwedenplatz to €6.50 Neubau favourites and Santos’ famous €9.90 Happy Hora — here are Vienna’s best verified cocktail deals.',
      de: 'Von €5,50 Cocktails im 1. Bezirk über €6,50 Klassiker in Neubau bis zur täglichen Santos Happy Hora: Hier findest du Wiens beste geprüfte Cocktail-Deals.',
    },
    filter: (v) =>
      v.category === 'Cocktail Bar' ||
      v.deals.some((d) => d.types.includes('cocktails' as DealType)),
    affiliateQuery: 'vienna cocktail bar tour',
    faqs: {
      en: [
        {
          q: 'How much are happy hour cocktails in Vienna?',
          a: 'Verified Vienna cocktail happy hours start from €5.50 at Heartbeat Cocktail Bar (1010) and €6.50 at Cocktailbar Meeru (1070) or Gravity Bar (1040), up to €8.50–€9.90 at Loop and Santos Wieden.',
        },
        {
          q: 'What time do cocktail happy hours run in Vienna?',
          a: 'Most cocktail happy hours start between 16:00 and 18:00 (such as Santos Wieden 16:00–20:00 and Mabel’s No90 18:00–20:00), while Cocktailbar Meeru (20:00–23:00) and Santos’ late window (23:00–00:00) cover later evenings.',
        },
      ],
      de: [
        {
          q: 'Was kosten Cocktails in der Happy Hour in Wien?',
          a: 'Geprüfte Cocktail-Happy-Hours in Wien starten ab €5,50 in der Heartbeat Cocktail Bar (1010) und €6,50 in der Cocktailbar Meeru (1070) oder Gravity Bar (1040) bis €8,50–€9,90 im Loop und Santos Wieden.',
        },
        {
          q: 'Wann starten Cocktail Happy Hours in Wien?',
          a: 'Die meisten Cocktail Happy Hours laufen zwischen 16:00 und 20:00 Uhr (z. B. Santos Wieden 16–20 Uhr, Mabel’s No90 18–20 Uhr). Späte Angebote gibt es u. a. in der Cocktailbar Meeru (20–23 Uhr) und bei Santos (23–00 Uhr).',
        },
      ],
    },
  },
  {
    id: 'cheap-drinks',
    enSlug: 'cheap-drinks',
    deSlug: 'guenstig-trinken',
    name: { en: 'Cheap Bars & Drinks in Vienna', de: 'Günstige & Billige Bars in Wien' },
    shortLabel: { en: 'Cheap Bars & Drinks', de: 'Günstige Bars' },
    seoTitle: {
      en: 'Cheap Bars & Drinks in Vienna (Beer €2.50, Cocktails €5.50) | BarDeals',
      de: 'Günstige & Billige Bars in Wien | Bier ab €2,50 & Happy Hours | BarDeals',
    },
    seoDescription: {
      en: 'Best cheap bars, affordable pubs & student drinks in Vienna: €2.50 beers & spritzers, 2-for-1 long drinks, €5.50 cocktails and budget happy hours near you.',
      de: 'Günstig & billig trinken in Wien: Bier & Spritzer ab €2,50, günstige Cocktails ab €5,50, 1+1 Longdrinks und die besten Studentenbars.',
    },
    intro: {
      en: 'Going out in Vienna doesn’t have to drain your wallet. These student-friendly bars, hostel pubs and neighbourhood spots offer verified beers from €2.50, spritzers from €3.50 and affordable shots.',
      de: 'Ausgehen in Wien muss nicht teuer sein: Diese Studentenbars, Pubs und Gürtel-Lokale bieten Bier ab €2,50, Spritzer ab €3,50 und faire Happy-Hour-Preise.',
    },
    filter: (v) =>
      v.priceRange === '€' ||
      v.deals.some((d) => d.types.includes('student' as DealType) || (d.priceEur !== undefined && d.priceEur <= 7)),
    affiliateQuery: 'vienna pub crawl',
    faqs: {
      en: [
        {
          q: 'Where can I find the cheapest beer and drinks in Vienna?',
          a: 'Travelshack (1150) serves €2.50 beer & spritzers (Tue–Sat 17:00–19:00), Dublin Irish Pub (1060) offers €3.90 0.5L beers Sun–Tue, and Casablanca (1010) pours 0.5L Ottakringer Rotes Zwickl for €4.10 daily from 21:00–01:00.',
        },
        {
          q: 'Which Vienna districts are best for cheap student bars?',
          a: 'The Mariahilfer & Währinger Gürtel (1080, 1090, 1150), Schottentor / Uni Wien (1090), and Favoriten around Hauptbahnhof (1100) offer Vienna’s best student bar specials.',
        },
      ],
      de: [
        {
          q: 'Wo gibt es das günstigste Bier und günstige Drinks in Wien?',
          a: 'Im Travelshack (1150) kosten Bier & Spritzer Di–Sa 17–19 Uhr €2,50, im Dublin Irish Pub (1060) gibt es So–Di 0,5L Bier um €3,90 und im Casablanca (1010) täglich 21–01 Uhr 0,5L Zwickl um €4,10.',
        },
        {
          q: 'Welche Bezirke sind am besten für Studentenbars in Wien?',
          a: 'Am Mariahilfer und Währinger Gürtel (1080, 1090, 1150), rund um das Schottentor / Uni Wien (1090) und beim Hauptbahnhof (1100) findest du die meisten Studenten-Specials.',
        },
      ],
    },
  },
  {
    id: 'two-for-one',
    enSlug: 'two-for-one-drinks',
    deSlug: '1-plus-1-drinks',
    name: { en: '2-for-1 & 1+1 Drink Deals in Vienna', de: '1+1 Gratis Drinks & 2-for-1 Aktionen in Wien' },
    shortLabel: { en: '2-for-1 / 1+1', de: '1+1 Gratis' },
    seoTitle: {
      en: '2-for-1 & 1+1 Drink Deals in Vienna | BarDeals',
      de: '1+1 Gratis Drinks & 2-for-1 Happy Hours in Wien | BarDeals',
    },
    seoDescription: {
      en: 'Discover 2-for-1 spirits, 1+1 free long drinks and 50%-off happy hours in Vienna tonight.',
      de: 'Entdecke 1+1 gratis Longdrinks, 2-for-1 Aktionen und 50%-Rabatt Happy Hours in Wien.',
    },
    intro: {
      en: 'Looking for true 1+1 free or 50%-off drink specials in Vienna? These bars run recurring two-for-one long drink, spirit and shot promotions.',
      de: 'Auf der Suche nach echten 1+1 Gratis-Drinks oder 50%-Rabatt-Aktionen in Wien? Diese Lokale bieten wiederkehrende 2-für-1 Specials.',
    },
    filter: (v) =>
      v.deals.some((d) => d.types.includes('two-for-one' as DealType)) ||
      v.slug === 'hard-rock-cafe-vienna',
    affiliateQuery: 'vienna nightlife pub crawl',
    faqs: {
      en: [
        {
          q: 'Which bars in Vienna have 2-for-1 or 1+1 drink deals?',
          a: 'Travelshack Vienna (1150) offers 1+1 free long drinks (19:00–23:00), Belushi’s Vienna (1100) runs daily 2-for-1 house spirits & mixers (17:00–21:00 for €7), and Hard Rock Cafe Vienna (1010) offers 50% off selected drinks Sun–Fri.',
        },
        {
          q: 'Do 2-for-1 happy hours in Vienna require a coupon or app?',
          a: 'No — every 1+1 and 50%-off happy hour listed on BarDeals.at applies directly at the bar during the published time window, with no membership or paid app required.',
        },
      ],
      de: [
        {
          q: 'Welche Bars in Wien bieten 1+1 gratis Drinks an?',
          a: 'Das Travelshack (1150) bietet 1+1 gratis Longdrinks (19–23 Uhr), Belushi’s Vienna (1100) hat täglich 17–21 Uhr 1+1 Spirit & Mixer (€7) und das Hard Rock Cafe Wien (1010) gibt So–Fr 50% Rabatt auf ausgewählte Drinks.',
        },
        {
          q: 'Brauche ich für 1+1 Happy Hours in Wien eine App oder einen Gutschein?',
          a: 'Nein — alle auf BarDeals.at gelisteten 1+1 Aktionen und Happy Hours gelten direkt an der Bar innerhalb der angegebenen Zeiten, ganz ohne App oder Abo.',
        },
      ],
    },
  },
  {
    id: 'sports-bars',
    enSlug: 'sports-bars',
    deSlug: 'sportsbars',
    name: { en: 'Best Sports Bars in Vienna', de: 'Die besten Sportsbars in Wien' },
    shortLabel: { en: 'Sports Bars', de: 'Sportsbars' },
    seoTitle: {
      en: 'Best Sports Bars in Vienna (Football, Champions League, NFL) | BarDeals',
      de: 'Beste Sportsbars in Wien (Champions League, Bundesliga, NFL) | BarDeals',
    },
    seoDescription: {
      en: 'Watch Champions League, Premier League, Bundesliga, NFL & rugby in Vienna with cold pints, burgers and group tables.',
      de: 'Champions League, Bundesliga, Premier League & NFL schauen in Wien: die besten Sportsbars & Irish Pubs mit Karte und Deals.',
    },
    intro: {
      en: 'From giant LED walls at ADMIRAL Arena Prater to classic Irish pub atmosphere at Charlie P’s, The Long Hall and MEINZ in the Bermudadreieck — find the best screens and match-day deals in Vienna.',
      de: 'Von riesigen LED-Wänden in der ADMIRAL Arena Prater bis zu legendärer Pub-Stimmung im Charlie P’s, The Long Hall oder MEINZ im Bermudadreieck.',
    },
    filter: (v) =>
      v.category === 'Sports Bar' ||
      v.category === 'Irish Pub' ||
      v.tags.en.some((t) => /sport/i.test(t)),
    affiliateQuery: 'vienna beer tasting tour',
    faqs: {
      en: [
        {
          q: 'Where can I watch Champions League, Premier League or NFL in Vienna?',
          a: 'ADMIRAL Arena Prater (1020), MEINZ Sportsbar (1010), Charlie P’s (1090), Belushi’s Vienna (1100), The Long Hall (1080) and The Short Hall (1070) all screen major football, rugby and NFL fixtures live.',
        },
        {
          q: 'Should I reserve a table at Vienna sports bars on match nights?',
          a: 'Yes — for Champions League knockouts, Premier League derbies and NFL Sundays, booking a table 24–48 hours ahead (or arriving 60 minutes before kick-off) is strongly recommended.',
        },
      ],
      de: [
        {
          q: 'Wo kann man in Wien Champions League, Bundesliga oder NFL schauen?',
          a: 'Die ADMIRAL Arena Prater (1020), MEINZ Sportsbar (1010), Charlie P’s (1090), Belushi’s Vienna (1100), The Long Hall (1080) und The Short Hall (1070) zeigen regelmäßig Live-Fußball, Rugby und NFL.',
        },
        {
          q: 'Sollte man in Wiener Sportsbars für Top-Spiele reservieren?',
          a: 'Ja — bei Champions-League-Abenden, Derbys oder NFL-Sonntagen lohnt sich eine Tischreservierung mindestens 24–48 Stunden vorab.',
        },
      ],
    },
  },
  {
    id: 'late-night',
    enSlug: 'late-night-happy-hour',
    deSlug: 'late-night-bars',
    name: { en: 'Late-Night Happy Hours & Bars in Vienna', de: 'Late-Night Happy Hours & Bars in Wien' },
    shortLabel: { en: 'Late Night', de: 'Late Night' },
    seoTitle: {
      en: 'Late-Night Happy Hours in Vienna (After 21:00) | BarDeals',
      de: 'Späte Happy Hours & Late-Night Bars in Wien (ab 21 Uhr) | BarDeals',
    },
    seoDescription: {
      en: 'Happy hours in Vienna that run after 21:00 — late cocktail deals, €4.10 beers until 01:00 and pubs open until 06:00.',
      de: 'Happy Hours in Wien nach 21:00 Uhr: späte Cocktail-Specials, €4,10 Bier bis 01:00 Uhr und Lokale bis 06:00 früh.',
    },
    intro: {
      en: 'Missed the 17:00 after-work window? These Vienna bars run late-night happy hours starting at 21:00 or 23:00 — with several open until 04:00 or 06:00.',
      de: 'Die klassische Afterwork-Happy-Hour verpasst? Diese Wiener Bars bieten späte Aktionen ab 21:00 oder 23:00 Uhr — teils bis 04:00 oder 06:00 Uhr früh.',
    },
    filter: (v) => v.deals.some((d) => d.types.includes('late-night' as DealType)),
    affiliateQuery: 'vienna evening nightlife tour',
    faqs: {
      en: [
        {
          q: 'Are there happy hours in Vienna after 21:00?',
          a: 'Yes — Loop (1080) runs €8 longdrinks 21:00–23:00, Casablanca (1010) pours €4.10 0.5L Zwickl 21:00–01:00, Santos Wieden runs a 23:00–00:00 late Happy Hora (€9.90 cocktails), and Bukowski The Pub has a 23:00–00:00 happy hour.',
        },
        {
          q: 'Which Vienna bars stay open latest for late-night drinks?',
          a: 'Bukowski The Pub (1070) stays open daily until 06:00, while Travelshack (1150) and Daiquiri Shotothek (1010) stay open until 04:00 on weekends.',
        },
      ],
      de: [
        {
          q: 'Gibt es in Wien Happy Hours nach 21:00 Uhr?',
          a: 'Ja — im Loop (1080) kosten Longdrinks 21–23 Uhr €8, im Casablanca (1010) gibt es 21–01 Uhr 0,5L Zwickl um €4,10, bei Santos Wieden läuft 23–00 Uhr die späte Happy Hora (€9,90 Cocktails) und im Bukowski 23–00 Uhr.',
        },
        {
          q: 'Welche Wiener Bars haben am längsten offen?',
          a: 'Bukowski The Pub (1070) hat täglich bis 06:00 Uhr früh geöffnet; das Travelshack (1150) und die Daiquiri Shotothek (1010) feiern am Wochenende bis 04:00 Uhr.',
        },
      ],
    },
  },
  {
    id: 'beer-food',
    enSlug: 'beer-and-food-deals',
    deSlug: 'bier-und-food-deals',
    name: { en: 'Beer & Pub Food Deals in Vienna', de: 'Bier- & Pub-Food-Deals in Wien' },
    shortLabel: { en: 'Beer & Food', de: 'Bier & Food' },
    seoTitle: {
      en: 'Beer & Pub Food Deals in Vienna (Burgers, Wings, Stelze) | BarDeals',
      de: 'Bier- & Food-Deals in Wien (Burger, Wings, Stelze) | BarDeals',
    },
    seoDescription: {
      en: 'Weekly Vienna pub food & beer offers: €10 Burger Mondays, €1 Wing Wednesdays, €25 Stelze + Pint & beer happy hours.',
      de: 'Wöchentliche Pub-Food & Bier-Deals in Wien: €10 Burger-Montag, €1 Wings, €25 Stelze + Pint & Bier Happy Hours.',
    },
    intro: {
      en: 'Combine cold pints with serious food savings: Monday €10 burgers, €1 wing nights, traditional Monday Stelze + pint combos and weekday beer happy hours.',
      de: 'Kaltes Bier trifft auf starke Essens-Deals: €10 Burger-Montag, €1 Chicken Wings, Montags-Stelze mit Pint und günstige Bier-Happy-Hours.',
    },
    filter: (v) => v.deals.some((d) => d.types.includes('food' as DealType) || d.types.includes('beer' as DealType)),
    affiliateQuery: 'vienna food and beer tour',
    faqs: {
      en: [
        {
          q: 'What are the best weekly bar food deals in Vienna?',
          a: 'Standouts include Belushi’s Vienna (€10 Burger Monday, €1 Wing Wednesday & Sunday €5 Pints) and The Short Hall’s Monday Stelze Night (beer-roasted pork knuckle + 1 pint Kozel for €25).',
        },
        {
          q: 'Which Vienna pubs combine beer happy hours with pub food?',
          a: 'Belushi’s Vienna (1100), The Short Hall (1070), The Long Hall (1080), Crossfield’s Australian Pub (1010), and Flanagan’s Irish Pub (1010) all pair cold pints with full pub menus.',
        },
      ],
      de: [
        {
          q: 'Was sind die besten wöchentlichen Food-Deals in Wiener Bars?',
          a: 'Besonders beliebt sind Belushi’s Vienna (€10 Burger-Montag, €1 Wings-Mittwoch & Sonntag €5 Pints) sowie die Montags-Stelze im The Short Hall (Stelze + 1 Pint Kozel um €25).',
        },
        {
          q: 'Welche Pubs in Wien verbinden Bier-Deals mit gutem Essen?',
          a: 'Belushi’s Vienna (1100), The Short Hall (1070), The Long Hall (1080), Crossfield’s Australian Pub (1010) und Flanagan’s Irish Pub (1010) bieten starke Pub-Küche samt Drinks.',
        },
      ],
    },
  },
  {
    id: 'open-now',
    enSlug: 'bars-open-now',
    deSlug: 'bars-jetzt-geoeffnet',
    name: { en: 'Bars & Happy Hours Open Now Near You in Vienna', de: 'Happy Hours & Bars in Wien jetzt geöffnet' },
    shortLabel: { en: '● Open Now', de: '● Jetzt geöffnet' },
    seoTitle: {
      en: 'Bars & Happy Hours Open Now Near Me in Vienna | Live Deals & Map',
      de: 'Happy Hour & Bars in der Nähe jetzt geöffnet in Wien | Live-Karte',
    },
    seoDescription: {
      en: 'See which Vienna bars have happy hour or drink specials open right now — sorted by distance with live OpenStreetMap directions.',
      de: 'Welche Wiener Bars haben gerade jetzt Happy Hour oder Drink-Deals? Live-Status nach Wiener Uhrzeit, Entfernungs-Sortierung & Karte.',
    },
    intro: {
      en: 'Looking for a bar near you open right now with active drink deals? Use the live Vienna clock filter below or tap "Nearest to me" to see the closest active happy hours.',
      de: 'Du suchst gerade jetzt eine offene Bar mit aktiver Happy Hour in deiner Nähe in Wien? Nutze den Live-Filter und die Standort-Sortierung unten.',
    },
    filter: () => true,
    affiliateQuery: 'vienna evening pub crawl',
    faqs: {
      en: [
        {
          q: 'How can I find a happy hour open right now near me in Vienna?',
          a: 'Tap "On now" and "Nearest to me" on BarDeals.at. Our live Vienna clock automatically highlights active drink deals and sorts them by walking distance from your location.',
        },
        {
          q: 'Which Vienna bars have happy hours open late at night?',
          a: 'Casablanca (1010, €4.10 beer until 01:00), Loop (1080, €8 longdrinks until 23:00), Santos (1040/1070, 23:00–00:00), Bukowski The Pub (1070, 23:00–00:00) and Travelshack (1150, open until 04:00) all run late specials.',
        },
      ],
      de: [
        {
          q: 'Wie finde ich eine Happy Hour, die gerade jetzt in Wien geöffnet ist?',
          a: 'Klicke auf „Jetzt aktiv“ und „In meiner Nähe“ — BarDeals.at prüft automatisch die aktuelle Wiener Uhrzeit und sortiert aktive Deals nach Entfernung.',
        },
        {
          q: 'Welche Wiener Bars haben spät abends noch Happy Hour?',
          a: 'Casablanca (1010, bis 01:00), Loop (1080, bis 23:00), Santos (1040/1070, 23:00–00:00), Bukowski (1070, 23:00–00:00) und das Travelshack (1150, bis 04:00) bieten späte Specials.',
        },
      ],
    },
  },
  {
    id: 'student-bars',
    enSlug: 'student-bars',
    deSlug: 'studentenbars',
    name: { en: 'Best Student & Erasmus Bars in Vienna', de: 'Die besten Studentenbars in Wien' },
    shortLabel: { en: 'Student Bars', de: 'Studentenbars' },
    seoTitle: {
      en: 'Best Student & Erasmus Bars in Vienna (Cheap Drinks & Specials)',
      de: 'Beste Studentenbars in Wien | Günstige Drinks, Uni Wien & Gürtel',
    },
    seoDescription: {
      en: 'Top Vienna student bars near Uni Wien, TU Wien, BOKU & the Gürtel: Loco Bar, Travelshack, Charlie P’s Medical Tuesday, Debakel, Clash, Polkadot & Sägewerk.',
      de: 'Die besten Studentenbars in Wien rund um Uni Wien, TU, BOKU & Gürtel: Loco Bar, Travelshack, Charlie P’s Medical Tuesday, Debakel, Polkadot & Clash.',
    },
    intro: {
      en: 'From Loco Bar’s staggered €0.90–€2.90 drinks and Charlie P’s Medical Tuesday to Travelshack’s 1+1 long drinks and Josefstadt legends like Debakel & Polkadot — here are Vienna’s top student bars.',
      de: 'Von der Loco Bar über Charlie P’s Medical Tuesday und das Travelshack bis zu Kult-Lokalen wie Debakel, Clash, Polkadot und Das Sägewerk.',
    },
    filter: (v) =>
      v.category === 'Student Bar' ||
      v.deals.some((d) => d.types.includes('student' as DealType)),
    affiliateQuery: 'vienna pub crawl',
    faqs: {
      en: [
        {
          q: 'What are the cheapest student bars in Vienna?',
          a: 'Loco Bar (1090 Gürtel, staggered drinks from €0.90 at 19:00), Travelshack (1150, €2.50 beer/spritzer & 1+1 longdrinks), Debakel (1080), Clash (1090) and Polkadot (1080) are Vienna’s most budget-friendly student bars.',
        },
        {
          q: 'Where do Erasmus students go out in Vienna?',
          a: 'Travelshack (Mariahilfer Gürtel), Loco Bar (Wednesday Erasmus/karaoke), Charlie P’s (Medical Tuesday near Uni Wien) and Belushi’s Vienna (Hauptbahnhof) are the biggest Erasmus hotspots.',
        },
      ],
      de: [
        {
          q: 'Welche sind die günstigsten Studentenbars in Wien?',
          a: 'Loco Bar (1090 Gürtel, gestaffelt ab €0,90), Travelshack (1150, €2,50 Bier/Spritzer & 1+1 Longdrinks), Debakel (1080), Clash (1090) und Polkadot (1080).',
        },
        {
          q: 'Wo gehen Uni-Wien- und Erasmus-Studierende am liebsten fort?',
          a: 'Charlie P’s (Medical Tuesday beim Schottentor), Loco Bar am Währinger Gürtel, Travelshack beim Westbahnhof und Das Sägewerk nahe Altes AKH.',
        },
      ],
    },
  },
];
