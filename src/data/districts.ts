export interface District {
  zip: string;
  slug: string;
  name: string;
  image: string;
  areaNote: { en: string; de: string };
  intro: { en: string; de: string };
  seoTitle: { en: string; de: string };
  seoDescription: { en: string; de: string };
  transit: string;
  faqs: { en: { q: string; a: string }[]; de: { q: string; a: string }[] };
}

export const districts: District[] = [
  {
    zip: '1010',
    slug: '1010-innere-stadt',
    name: 'Innere Stadt',
    image: '/assets/img/bars/hard-rock-cafe.webp',
    areaNote: {
      en: 'Bermudadreieck, Schwedenplatz & Stephansplatz',
      de: 'Bermudadreieck, Schwedenplatz & Innenstadt',
    },
    intro: {
      en: 'Vienna’s 1st district is the historic centre and home to the famous Bermudadreieck bar quarter near Schwedenplatz. Expect lively Irish pubs, sports bars, cocktail lounges and late-night shot bars within easy walking distance of U1/U4.',
      de: 'Der 1. Bezirk rund um das Bermudadreieck, den Schwedenplatz und die Rotenturmstraße bietet die höchste Dichte an Irish Pubs, Sportsbars, Cocktailbars und späten Happy Hours mitten im Wiener Zentrum.',
    },
    seoTitle: {
      en: 'Happy Hour 1010 Vienna (Innere Stadt & Bermudadreieck) | BarDeals',
      de: 'Happy Hour 1010 Wien (Innere Stadt & Bermudadreieck) | BarDeals',
    },
    seoDescription: {
      en: 'Find verified happy hours, cocktail deals, Irish pubs and sports bars in 1010 Innere Stadt & Schwedenplatz, Vienna. Updated times and interactive map.',
      de: 'Finde geprüfte Happy Hours, Cocktail-Deals, Irish Pubs und Sportsbars in 1010 Wien (Innere Stadt & Bermudadreieck) mit Zeiten und Karte.',
    },
    transit: 'U1 / U4 Schwedenplatz · U1 / U3 Stephansplatz',
    faqs: {
      en: [
        {
          q: 'Where is the best area for bar deals in 1010 Vienna?',
          a: 'The Bermudadreieck around Seitenstettengasse, Rabensteig and Sterngasse (near Schwedenplatz) has the densest cluster of happy-hour pubs, shot bars and sports bars in the 1st district.',
        },
        {
          q: 'Are there affordable drinks in Vienna city centre?',
          a: 'Yes. While tourist cafés around Stephansplatz can be pricey, happy hours at venues like Hard Rock Cafe Vienna, Heartbeat Cocktail Bar, Casablanca and Daiquiri Shotothek offer cocktails from €5.50–€7 or discounted beers.',
        },
      ],
      de: [
        {
          q: 'Wo gibt es die besten Bar-Deals in 1010 Wien?',
          a: 'Rund um das Bermudadreieck (Seitenstettengasse, Rabensteig, Sterngasse) beim Schwedenplatz findest du die größte Auswahl an Happy Hours, Shot-Bars, Irish Pubs und Sportsbars im 1. Bezirk.',
        },
        {
          q: 'Kann man im 1. Bezirk überhaupt günstig trinken?',
          a: 'Ja — mit der richtigen Happy Hour. Lokale wie Casablanca, Heartbeat Cocktail Bar, Daiquiri Shotothek oder Hard Rock Cafe bieten deutliche Rabatte auf Bier, Cocktails und Shots.',
        },
      ],
    },
  },
  {
    zip: '1020',
    slug: '1020-leopoldstadt',
    name: 'Leopoldstadt',
    image: '/assets/img/bars/dasloft.jpg',
    areaNote: {
      en: 'Prater, Donaukanal & Karmeliterviertel',
      de: 'Prater, Donaukanal & Praterstraße',
    },
    intro: {
      en: 'Across the Danube Canal, Leopoldstadt combines iconic rooftop bars with skyline views, massive sports-viewing arenas near Praterstern, and relaxed neighbourhood hangouts.',
      de: 'Die Leopoldstadt verbindet Rooftop-Bars am Donaukanal mit Wiens größter Sportsbar im Prater und entspannten Lokalen rund um Praterstraße und Karmelitermarkt.',
    },
    seoTitle: {
      en: 'Happy Hour & Bars in 1020 Leopoldstadt, Vienna | BarDeals',
      de: 'Happy Hour & Bars in 1020 Leopoldstadt, Wien | BarDeals',
    },
    seoDescription: {
      en: 'Discover rooftop specials, sports bars and drink deals in 1020 Leopoldstadt (Prater & Donaukanal), Vienna.',
      de: 'Entdecke Rooftop-Specials, Sportsbars und Bar-Deals in 1020 Leopoldstadt (Prater & Donaukanal) in Wien.',
    },
    transit: 'U1 / U2 Praterstern · U1 Nestroyplatz · U1/U4 Schwedenplatz',
    faqs: {
      en: [
        {
          q: 'What are the best bars in 1020 Leopoldstadt for groups?',
          a: 'ADMIRAL Arena Prater is one of Vienna’s largest sports bars for match-day groups, while Das LOFT at Praterstraße 1 is ideal for skyline after-work cocktails.',
        },
      ],
      de: [
        {
          q: 'Welche Bars in 1020 Wien eignen sich für Gruppen?',
          a: 'Die ADMIRAL Arena Prater bietet riesige Screens und Platz für große Gruppen, während Das LOFT an der Praterstraße perfekte Afterwork-Drinks mit Wien-Blick liefert.',
        },
      ],
    },
  },
  {
    zip: '1030',
    slug: '1030-landstrasse',
    name: 'Landstraße',
    image: '/assets/img/bars/the-short-hall.webp',
    areaNote: {
      en: 'Wien Mitte, Belvedere & Rochusmarkt',
      de: 'Wien Mitte, Belvedere & Rochusmarkt',
    },
    intro: {
      en: 'Connecting Wien Mitte (U3/U4) to Belvedere Palace and the Donaukanal, 1030 Landstraße offers 1+1 after-work Spritz happy hours, historic monastery brewpubs and summer beach bars.',
      de: 'Zwischen Bahnhof Wien Mitte (U3/U4), Belvedere und Donaukanal bietet 1030 Landstraße starke Afterwork-Spritz-Deals (1+1), historische Brauhäuser und Sommer-Strandbars.',
    },
    seoTitle: {
      en: 'Happy Hour & Bars in 1030 Landstraße Vienna (Wien Mitte & Belvedere) | BarDeals',
      de: 'Happy Hour & Bars in 1030 Landstraße Wien (Wien Mitte & Belvedere) | BarDeals',
    },
    seoDescription: {
      en: 'Discover 1+1 Spritz Vappy Hour at Wien Mitte, Salm Bräu monastery brewery and after-work bars in 1030 Landstraße, Vienna.',
      de: 'Entdecke 1+1 Spritz Vappy Hour bei Wien Mitte, das Salm Bräu beim Belvedere und Afterwork-Bars in 1030 Landstraße, Wien.',
    },
    transit: 'U3 / U4 Landstraße (Wien Mitte) · Tram O / 71 Rennweg',
    faqs: {
      en: [
        {
          q: 'Where is a good after-work happy hour near Wien Mitte (1030)?',
          a: 'Vapiano Wien Mitte runs its Mon–Thu 16:00–19:00 Vappy Hour (1+1 free Spritz drinks) directly at Landstraßer Hauptstraße 1D, while Salm Bräu pours house-brewed beers beside Belvedere.',
        },
      ],
      de: [
        {
          q: 'Wo gibt es eine gute Afterwork Happy Hour bei Wien Mitte (1030)?',
          a: 'Bei Vapiano Wien Mitte läuft Mo–Do von 16:00–19:00 Uhr die Vappy Hour (1+1 gratis Spritz), und beim Belvedere lockt die Hausbrauerei Salm Bräu.',
        },
      ],
    },
  },
  {
    zip: '1040',
    slug: '1040-wieden',
    name: 'Wieden',
    image: '/assets/img/bars/santos-wieden.webp',
    areaNote: {
      en: 'Karlsplatz, Naschmarkt & Freihausviertel',
      de: 'Karlsplatz, Naschmarkt & Freihausviertel',
    },
    intro: {
      en: 'Just south of Karlsplatz and TU Wien, Wieden is a prime after-work and student district with vibrant Mexican cocktail bars, grill lounges and cosy side-street pubs.',
      de: 'Direkt südlich vom Karlsplatz und der TU Wien ist Wieden ein beliebtes Viertel für Afterwork-Cocktails, mexikanische Bars und entspannte Abende rund um das Freihausviertel.',
    },
    seoTitle: {
      en: 'Happy Hour 1040 Wieden Vienna (Karlsplatz & Naschmarkt) | BarDeals',
      de: 'Happy Hour 1040 Wieden Wien (Karlsplatz & Naschmarkt) | BarDeals',
    },
    seoDescription: {
      en: 'Find cocktail happy hours and drink deals in 1040 Wieden near Karlsplatz, Naschmarkt and TU Wien.',
      de: 'Finde Cocktail-Happy-Hours und Drink-Deals in 1040 Wieden rund um Karlsplatz, Naschmarkt und TU Wien.',
    },
    transit: 'U1 / U2 / U4 Karlsplatz · U1 Taubstummengasse',
    faqs: {
      en: [
        {
          q: 'Which bars in 1040 Wieden have cocktail happy hours?',
          a: 'Santos Wieden runs its popular daily Happy Hora (€9.90 cocktails), and Gravity Bar near Naschmarkt offers weekend cocktail deals from €6.50.',
        },
      ],
      de: [
        {
          q: 'Welche Bars in 1040 Wieden haben eine Cocktail Happy Hour?',
          a: 'Das Santos Wieden ist bekannt für seine tägliche Happy Hora (alle Cocktails €9,90) und die Gravity Bar an der Rechten Wienzeile bietet Wochenend-Deals ab €6,50.',
        },
      ],
    },
  },
  {
    zip: '1050',
    slug: '1050-margareten',
    name: 'Margareten',
    image: '/assets/img/bars/cocktailbarmeeru.png',
    areaNote: {
      en: 'Margaretenplatz, Pilgramgasse & Schlossquadrat',
      de: 'Margaretenplatz, Pilgramgasse & Schlossquadrat',
    },
    intro: {
      en: 'Trendy yet unpretentious, 1050 Margareten around Margaretenplatz and Pilgramgasse (U4) packs Italian aperitivo bars, daily Mexican cocktail happy hours and charming neighbourhood Beisls.',
      de: 'Lässig, urban und authentisch: 1050 Margareten rund um Margaretenplatz und Pilgramgasse (U4) verbindet italienische Aperitivo-Kultur, tägliche Cocktail-Happy-Hours und klassische Wiener Beisln.',
    },
    seoTitle: {
      en: 'Happy Hour & Bars in 1050 Margareten Vienna (Margaretenplatz) | BarDeals',
      de: 'Happy Hour & Bars in 1050 Margareten Wien (Margaretenplatz) | BarDeals',
    },
    seoDescription: {
      en: 'Find aperitivo bars, daily Mexican cocktail happy hours and affordable neighbourhood drinks in 1050 Margareten, Vienna.',
      de: 'Finde Aperitivo-Bars, tägliche Cocktail-Happy-Hours und faire Grätzl-Lokale in 1050 Margareten in Wien.',
    },
    transit: 'U4 Pilgramgasse · U4 Margaretengürtel · Bus 13A / 59A',
    faqs: {
      en: [
        {
          q: 'Where can I get good cocktails or aperitivos in 1050 Margareten?',
          a: 'Mosquito on Margaretenstraße 76 runs a daily Cocktail Happy Hour, while Bitterbar right at Margaretenplatz serves fair-priced Vermouth Spritzes (~€7.50) and Pils (~€4.50) from 17:00.',
        },
      ],
      de: [
        {
          q: 'Wo gibt es gute Cocktails & Aperitivos in 1050 Margareten?',
          a: 'Das Mosquito in der Margaretenstraße 76 bietet eine tägliche Cocktail-Happy-Hour, und die Bitterbar am Margaretenplatz punktet mit fairen Aperitivo-Preisen ab 17:00 Uhr.',
        },
      ],
    },
  },
  {
    zip: '1060',
    slug: '1060-mariahilf',
    name: 'Mariahilf',
    image: '/assets/img/bars/mirandabar.png',
    areaNote: {
      en: 'Gumpendorfer Straße & Mariahilfer Straße',
      de: 'Gumpendorfer Straße & Mariahilfer Straße',
    },
    intro: {
      en: 'Mariahilf blends laid-back Irish pubs, acclaimed craft cocktail bars and lively student spots along Gumpendorfer Straße and the side streets off Mariahilfer Straße.',
      de: 'Mariahilf vereint gemütliche Irish Pubs, ausgezeichnete Cocktailbars und beliebte Studenten-Lokale entlang der Gumpendorfer Straße und rund um die Mariahilfer Straße.',
    },
    seoTitle: {
      en: 'Happy Hour 1060 Mariahilf Vienna | BarDeals',
      de: 'Happy Hour 1060 Mariahilf Wien | BarDeals',
    },
    seoDescription: {
      en: 'Explore beer deals, cocktail specials and Irish pubs in 1060 Mariahilf, Vienna. Live schedule and map.',
      de: 'Entdecke Bier-Deals, Cocktail-Specials und Pubs in 1060 Mariahilf in Wien mit aktuellen Zeiten und Karte.',
    },
    transit: 'U3 Neubaugasse / Zieglergasse · U4 Pilgramgasse / Kettenbrückengasse',
    faqs: {
      en: [
        {
          q: 'Where can I find cheap beer or cocktail deals in 1060 Vienna?',
          a: 'Dublin Irish Pub on Gumpendorfer Straße offers Sunday–Tuesday specials (€3.90 beer, €4.90 spritzer), while Miranda Bar hosts its signature Champagne Monday.',
        },
      ],
      de: [
        {
          q: 'Wo finde ich günstige Bier- oder Cocktail-Deals in 1060 Wien?',
          a: 'Das Dublin Irish Pub auf der Gumpendorfer Straße punktet von Sonntag bis Dienstag mit Bier um €3,90 und Spritzer um €4,90; die Miranda Bar bietet montags ihren bekannten Champagne Monday.',
        },
      ],
    },
  },
  {
    zip: '1070',
    slug: '1070-neubau',
    name: 'Neubau',
    image: '/assets/img/bars/cocktailbarmeeru.png',
    areaNote: {
      en: 'Siebensternviertel, Spittelberg & MuseumsQuartier',
      de: 'Siebensternviertel, Spittelberg & MuseumsQuartier',
    },
    intro: {
      en: 'Vienna’s creative 7th district is arguably the city’s best all-round nightlife neighbourhood — packed with cocktail happy hours on Siebensterngasse, tiki bars, Irish sports pubs and late-night haunts open until 06:00.',
      de: 'Neubau zählt zu den besten Ausgehbezirken Wiens: Cocktail-Happy-Hours in der Siebensterngasse, Tiki-Bars am Spittelberg, Irish Sports Pubs, Billard-Bars und Late-Night-Lokale bis 06:00 Uhr.',
    },
    seoTitle: {
      en: 'Happy Hour 1070 Neubau Vienna (Siebenstern & Spittelberg) | BarDeals',
      de: 'Happy Hour 1070 Neubau Wien (Siebenstern & Spittelberg) | BarDeals',
    },
    seoDescription: {
      en: 'Best happy hours, €6.50 cocktails, late-night pubs and bar deals in 1070 Neubau, Vienna. Live map and verified offers.',
      de: 'Die besten Happy Hours, Cocktails ab €6,50, Late-Night-Pubs und Bar-Deals in 1070 Neubau, Wien.',
    },
    transit: 'U3 Volkstheater / Neubaugasse · U2 MuseumsQuartier · Tram 49',
    faqs: {
      en: [
        {
          q: 'What are the best happy hours in 1070 Neubau?',
          a: 'Cocktailbar Meeru offers all cocktails for €6.50 (Tue–Fri 20:00–23:00), Bukowski The Pub runs late-night happy hours (23:00–00:00), and KÖÖ 7 offers weekday beer happy hours.',
        },
      ],
      de: [
        {
          q: 'Was sind die besten Happy Hours in 1070 Neubau?',
          a: 'Die Cocktailbar Meeru bietet Di–Fr von 20:00–23:00 Uhr alle Cocktails um €6,50, Bukowski The Pub punktet mit Late-Night-Happy-Hour (23:00–00:00) und das KÖÖ 7 mit Bier-Happy-Hour unter der Woche.',
        },
      ],
    },
  },
  {
    zip: '1080',
    slug: '1080-josefstadt',
    name: 'Josefstadt',
    image: '/assets/img/bars/The-Long-Hall-Bar-Vienna.webp',
    areaNote: {
      en: 'Rathaus, Florianigasse & Gürtel',
      de: 'Rathaus, Florianigasse & Gürtel',
    },
    intro: {
      en: 'Compact, student-friendly and authentic: Josefstadt mixes classic Irish sports pubs near Rathaus with famous Gürtel cocktail bars offering back-to-back evening and late-night happy hours.',
      de: 'Kompakt, studentisch und authentisch: Die Josefstadt verbindet beliebte Irish Sports Pubs beim Rathaus mit legendären Gürtel-Lokalen samt doppelter Happy Hour.',
    },
    seoTitle: {
      en: 'Happy Hour 1080 Josefstadt Vienna (Rathaus & Gürtel) | BarDeals',
      de: 'Happy Hour 1080 Josefstadt Wien (Rathaus & Gürtel) | BarDeals',
    },
    seoDescription: {
      en: 'Find cocktail happy hours, Irish pubs and Gürtel bar deals in 1080 Josefstadt, Vienna.',
      de: 'Finde Cocktail-Happy-Hours, Irish Pubs und Gürtel-Bar-Deals in 1080 Josefstadt, Wien.',
    },
    transit: 'U2 Rathaus · U6 Josefstädter Straße / Thaliastraße',
    faqs: {
      en: [
        {
          q: 'Where is a good late happy hour in 1080 Vienna?',
          a: 'Loop at the Gürtel runs both a 19:00–21:00 cocktail happy hour (€8.50) and a daily 21:00–23:00 late-night longdrink happy hour (€8).',
        },
      ],
      de: [
        {
          q: 'Wo gibt es eine späte Happy Hour in 1080 Wien?',
          a: 'Das Loop am Gürtel bietet täglich von 19:00–21:00 Uhr Cocktail-Happy-Hour (€8,50) und direkt danach von 21:00–23:00 Uhr Late-Night Longdrinks um €8.',
        },
      ],
    },
  },
  {
    zip: '1090',
    slug: '1090-alsergrund',
    name: 'Alsergrund',
    image: '/assets/img/bars/Charlie-Ps-Irish-Pub-Vienna.webp',
    areaNote: {
      en: 'Schottentor, Uni Wien & Währinger Gürtel',
      de: 'Schottentor, Uni Wien & Währinger Gürtel',
    },
    intro: {
      en: 'Right next to the University of Vienna and Schottentor, the 9th district is Vienna’s undisputed student nightlife hub — home to iconic Irish pubs, weekly quizzes and ultra-cheap Gürtel specials.',
      de: 'Direkt bei der Uni Wien und dem Schottentor ist der 9. Bezirk Wiens studentisches Ausgehzentrum — mit legendären Irish Pubs, Pub-Quizzes und extrem günstigen Gürtel-Specials.',
    },
    seoTitle: {
      en: 'Happy Hour & Student Bars 1090 Alsergrund Vienna | BarDeals',
      de: 'Happy Hour & Studentenbars 1090 Alsergrund Wien | BarDeals',
    },
    seoDescription: {
      en: 'Student bars, cheap drinks, Irish pubs and happy hours in 1090 Alsergrund near Uni Wien & Schottentor.',
      de: 'Studentenbars, günstige Drinks, Irish Pubs und Happy Hours in 1090 Alsergrund nahe Uni Wien & Schottentor.',
    },
    transit: 'U2 Schottentor · U6 Währinger Straße / Nußdorfer Straße',
    faqs: {
      en: [
        {
          q: 'What are the best student bars in 1090 Vienna?',
          a: 'Charlie P’s near Schottentor (cellar bar happy hour & Medical Tuesday), Club Loco at Währinger Gürtel (legendary budget specials), and Bar Pani on Roßauer Lände.',
        },
      ],
      de: [
        {
          q: 'Welche sind die besten Studentenbars in 1090 Wien?',
          a: 'Charlie P’s beim Schottentor (Cellar Bar Happy Hour & Medical Tuesday), die Loco Bar am Währinger Gürtel und Bar Pani an der Roßauer Lände.',
        },
      ],
    },
  },
  {
    zip: '1100',
    slug: '1100-favoriten',
    name: 'Favoriten',
    image: '/assets/img/bars/belushis1.jpg',
    areaNote: {
      en: 'Vienna Hauptbahnhof & Sonnwendviertel',
      de: 'Wien Hauptbahnhof & Sonnwendviertel',
    },
    intro: {
      en: 'Centered around Vienna Hauptbahnhof, Favoriten is a hotspot for international travellers and locals alike — led by high-value hostel bar specials and modern cocktail happy hours.',
      de: 'Rund um den Wiener Hauptbahnhof bietet Favoriten starke Drink-Deals für Reisende, Studierende und Locals — von täglichen Hostel-Bar-Aktionen bis zu großzügigen Cocktail-Rabatten.',
    },
    seoTitle: {
      en: 'Happy Hour 1100 Vienna (Hauptbahnhof & Favoriten) | BarDeals',
      de: 'Happy Hour 1100 Wien (Hauptbahnhof & Favoriten) | BarDeals',
    },
    seoDescription: {
      en: 'Daily drink deals, €4-off cocktail happy hours and sports bars near Vienna Hauptbahnhof (1100 Favoriten).',
      de: 'Tägliche Drink-Deals, Cocktail-Happy-Hours und Sportsbars rund um den Wiener Hauptbahnhof (1100 Wien).',
    },
    transit: 'U1 Südtiroler Platz – Hauptbahnhof · S-Bahn',
    faqs: {
      en: [
        {
          q: 'Where can I get happy hour near Vienna Hauptbahnhof?',
          a: 'Belushi’s Vienna (Columbusgasse 16) runs daily drink deals from 17:00–21:00 plus weekly burger/wing nights, and Mabel’s No90 on Laxenburger Straße 90 offers €4 off every cocktail daily from 18:00–20:00.',
        },
      ],
      de: [
        {
          q: 'Wo gibt es eine gute Happy Hour beim Hauptbahnhof Wien?',
          a: 'Belushi’s Vienna in der Columbusgasse 16 hat tägliche Drink-Deals (17:00–21:00) plus Wochen-Specials, und Mabel’s No90 in der Laxenburger Straße 90 bietet täglich 18:00–20:00 Uhr €4 Rabatt auf alle Cocktails.',
        },
      ],
    },
  },
  {
    zip: '1150',
    slug: '1150-westbahnhof',
    name: 'Westbahnhof & 1150',
    image: '/assets/img/bars/jojoe-vienna-restaurant-bar.webp',
    areaNote: {
      en: 'Mariahilfer Gürtel & Europaplatz',
      de: 'Mariahilfer Gürtel & Westbahnhof',
    },
    intro: {
      en: 'Anchored by Westbahnhof and the Mariahilfer Gürtel, the 15th district delivers Vienna’s most famous Erasmus/backpacker 1+1 bar deals alongside one of the city’s biggest rooftop bars.',
      de: 'Rund um den Westbahnhof und den Mariahilfer Gürtel findest du Wiens bekannteste 1+1-Studenten- und Backpacker-Deals sowie eine der größten Rooftop-Bars der Stadt.',
    },
    seoTitle: {
      en: 'Happy Hour 1150 Vienna (Westbahnhof & Mariahilfer Gürtel) | BarDeals',
      de: 'Happy Hour 1150 Wien (Westbahnhof & Mariahilfer Gürtel) | BarDeals',
    },
    seoDescription: {
      en: '1+1 long drinks, €2.50 beer & spritzer deals and rooftop bars near Vienna Westbahnhof (1150).',
      de: '1+1 Longdrinks, €2,50 Bier & Spritzer und Rooftop-Bars rund um den Westbahnhof (1150 Wien).',
    },
    transit: 'U3 / U6 Westbahnhof · Tram 6, 18, 52',
    faqs: {
      en: [
        {
          q: 'What is the cheapest happy hour near Westbahnhof?',
          a: 'Travelshack on Mariahilfer Gürtel offers €2.50 beers & spritzers (17:00–19:00) followed by 2-for-1 long drinks and 2-for-€4 shots.',
        },
      ],
      de: [
        {
          q: 'Wo ist die günstigste Happy Hour am Westbahnhof?',
          a: 'Das Travelshack am Mariahilfer Gürtel bietet Bier & Spritzer ab €2,50 (17:00–19:00) sowie 1+1 Longdrinks am Abend.',
        },
      ],
    },
  },
  {
    zip: '1160',
    slug: '1160-ottakring',
    name: 'Ottakring',
    areaNote: {
      en: 'Ottakringer Straße, Brunnenmarkt & Gürtel',
      de: 'Ottakringer Straße, Brunnenmarkt & Gürtel',
    },
    image: '/assets/img/bars/Travel-Shack-Vienna.webp',
    intro: {
      en: 'Lively, down-to-earth and far cheaper than the 1st district: Ottakring delivers some of Vienna’s longest and most affordable cocktail happy hours around Ottakringer Straße and the Gürtel.',
      de: 'Authentisch, lebendig und spürbar günstiger als die Innenstadt: Ottakring bietet rund um die Ottakringer Straße und den Gürtel einige der längsten Cocktail-Happy-Hours Wiens.',
    },
    seoTitle: {
      en: 'Happy Hour 1160 Ottakring Vienna (€5.90 Cocktails) | BarDeals',
      de: 'Happy Hour 1160 Ottakring Wien (€5,90 Cocktails) | BarDeals',
    },
    seoDescription: {
      en: 'Find €5.90 cocktail happy hours and affordable bars in 1160 Ottakring, Vienna.',
      de: 'Finde €5,90 Cocktail-Happy-Hours und günstige Bars in 1160 Ottakring, Wien.',
    },
    transit: 'U3 Ottakring · U6 Josefstädter Straße / Thaliastraße · Tram 2, 44',
    faqs: {
      en: [
        {
          q: 'Where is the best cocktail happy hour in 1160 Ottakring?',
          a: 'Café Saadi on Ottakringer Straße 167 offers a daily 5-hour cocktail happy hour (19:00–24:00) with classic cocktails for €5.90.',
        },
      ],
      de: [
        {
          q: 'Wo gibt es die beste Cocktail Happy Hour in 1160 Ottakring?',
          a: 'Das Café Saadi in der Ottakringer Straße 167 bietet täglich von 19:00 bis 24:00 Uhr klassische Cocktails um €5,90.',
        },
      ],
    },
  },
  {
    zip: '1110',
    slug: '1110-simmering',
    name: 'Simmering',
    areaNote: {
      en: 'Simmeringer Hauptstraße & U3 Corridor',
      de: 'Simmeringer Hauptstraße & U3-Achse',
    },
    image: '/assets/img/bars/belushis.jpg',
    intro: {
      en: 'Directly on the U3 line in southeast Vienna, 1110 Simmering is home to relaxed local café-bars and one of Vienna’s longest daily happy hours (8 hours straight until midnight at Café Frog).',
      de: 'Entlang der U3-Achse bietet 1110 Simmering entspannte Nachbarschafts-Bars und mit dem Café Frog eine der längsten täglichen Happy Hours in ganz Wien (8 Stunden täglich bis Mitternacht).',
    },
    seoTitle: {
      en: 'Happy Hour 1110 Simmering Vienna (8-Hour Daily Deals) | BarDeals',
      de: 'Happy Hour 1110 Simmering Wien (8-Stunden Deals) | BarDeals',
    },
    seoDescription: {
      en: 'Find verified happy hours and affordable neighbourhood bars in 1110 Simmering, Vienna, including Café Frog’s daily 16:00–24:00 happy hour.',
      de: 'Finde geprüfte Happy Hours und gemütliche Bars in 1110 Simmering, Wien — inklusive der 8-stündigen Happy Hour im Café Frog (16:00–24:00).',
    },
    transit: 'U3 Simmering / Enkplatz / Zippererstraße · Tram 11, 71',
    faqs: {
      en: [
        {
          q: 'Which bar in 1110 Simmering has a daily happy hour?',
          a: 'Café Frog on Simmeringer Hauptstraße 165 runs a generous daily 8-hour happy hour from 16:00 to 24:00.',
        },
      ],
      de: [
        {
          q: 'Welche Bar in 1110 Simmering hat eine tägliche Happy Hour?',
          a: 'Das Café Frog auf der Simmeringer Hauptstraße 165 bietet täglich von 16:00 bis 24:00 Uhr eine 8-stündige Happy Hour.',
        },
      ],
    },
  },
  {
    zip: '1180',
    slug: '1180-waehring',
    name: 'Währing',
    areaNote: {
      en: 'BOKU Campus, Währinger Straße & Kutschkermarkt',
      de: 'BOKU Campus, Währinger Straße & Kutschkermarkt',
    },
    image: '/assets/img/bars/Charlie-Ps-Irish-Pub-Vienna.webp',
    intro: {
      en: 'Green, cosy and packed with BOKU university students, 1180 Währing connects directly to the Währinger Gürtel bar strip and hosts welcoming Irish pub student nights.',
      de: 'Gemütlich, studentisch und direkt an den Währinger Gürtel angebunden: 1180 Währing rund um BOKU und Kutschkermarkt punktet mit entspannten Pubs und Student Nights.',
    },
    seoTitle: {
      en: 'Happy Hour & Student Bars in 1180 Währing Vienna (BOKU) | BarDeals',
      de: 'Happy Hour & Studentenbars in 1180 Währing Wien (BOKU) | BarDeals',
    },
    seoDescription: {
      en: 'Discover Irish pub student nights, discounted pints and local bars in 1180 Währing near BOKU University, Vienna.',
      de: 'Entdecke Irish-Pub Student Nights, günstige Pints und gemütliche Bars in 1180 Währing nahe der BOKU Wien.',
    },
    transit: 'U6 Währinger Straße-Volksoper · Tram 40, 41, 42',
    faqs: {
      en: [
        {
          q: 'Where do BOKU students go for pub deals in 1180 Währing?',
          a: 'Na-nÓg Irish Pub on Anastasius-Grün-Gasse 6 is a local BOKU favourite for Student Nights and discounted pints, just minutes from Währinger Gürtel.',
        },
      ],
      de: [
        {
          q: 'Wo gehen BOKU-Studierende in 1180 Währing gerne auf ein Bier?',
          a: 'Das Na-nÓg Irish Pub in der Anastasius-Grün-Gasse 6 ist bei BOKU-Studierenden besonders für seine Student Nights und faire Pint-Preise beliebt.',
        },
      ],
    },
  },
  {
    zip: '1120',
    slug: '1120-meidling',
    name: 'Meidling',
    areaNote: {
      en: 'Meidlinger Hauptstraße & Bahnhof Meidling',
      de: 'Meidlinger Hauptstraße & Bahnhof Meidling',
    },
    image: '/assets/img/bars/Charlie-Ps-Irish-Pub-Vienna.webp',
    intro: {
      en: 'Well connected via U4, U6 and Bahnhof Meidling, 1120 Meidling features classic Viennese neighbourhood pubs including The Golden Harp for Guinness, Formula 1 and live football.',
      de: 'Optimal erreichbar über U4, U6 und Bahnhof Meidling bietet 1120 Meidling gemütliche Grätzl-Pubs wie The Golden Harp für Guinness, Formel 1 und Live-Fußball.',
    },
    seoTitle: {
      en: 'Happy Hour & Pubs in 1120 Meidling Vienna | BarDeals',
      de: 'Happy Hour & Pubs in 1120 Meidling Wien | BarDeals',
    },
    seoDescription: {
      en: 'Discover Irish pubs, live Formula 1 & football screens, and local drink spots in 1120 Meidling, Vienna.',
      de: 'Entdecke Irish Pubs, Formel-1- & Fußball-Screens sowie gemütliche Bars in 1120 Meidling, Wien.',
    },
    transit: 'U6 Niederhofstraße / Philadelphiabrücke · U4 Meidling Hauptstraße',
    faqs: {
      en: [
        {
          q: 'Where can I watch Formula 1 or football in 1120 Meidling?',
          a: 'The Golden Harp on Meidlinger Hauptstraße 82 pairs fresh Guinness and pub food with big-screen Formula 1 and football broadcasts.',
        },
      ],
      de: [
        {
          q: 'Wo kann man in 1120 Meidling Formel 1 oder Fußball schauen?',
          a: 'Im The Golden Harp auf der Meidlinger Hauptstraße 82 gibt es frisches Guinness, Pub-Food sowie Formel 1 und Fußball auf großen Screens.',
        },
      ],
    },
  },
  {
    zip: '1220',
    slug: '1220-donaustadt',
    name: 'Donaustadt',
    areaNote: {
      en: 'Kagraner Platz (U1), Alte Donau & Kagran',
      de: 'Kagraner Platz (U1), Alte Donau & Kagran',
    },
    image: '/assets/img/bars/admiral-arena.webp',
    intro: {
      en: 'Across the Danube along the U1 line, 1220 Donaustadt combines spacious Viennese beer gardens and tournament big-screen viewing venues like Gasthaus Napoleon at Kagraner Platz.',
      de: 'Jenseits der Donau entlang der U1 bietet 1220 Donaustadt weitläufige Gastgärten und große Public-Viewing-Adressen wie das Gasthaus Napoleon am Kagraner Platz.',
    },
    seoTitle: {
      en: 'Bars, Beer Gardens & Big Screens in 1220 Donaustadt Vienna | BarDeals',
      de: 'Bars, Schanigärten & Public Viewing in 1220 Donaustadt Wien | BarDeals',
    },
    seoDescription: {
      en: 'Find large beer gardens, tournament big screens and group-friendly venues in 1220 Donaustadt (Kagran), Vienna.',
      de: 'Finde große Gastgärten, Public-Viewing-Screens und gruppenfreundliche Lokale in 1220 Donaustadt (Kagran), Wien.',
    },
    transit: 'U1 Kagraner Platz / Kagran · Tram 25, 26',
    faqs: {
      en: [
        {
          q: 'Where is a good big-screen venue for groups in 1220 Donaustadt?',
          a: 'Gasthaus Napoleon right at Kagraner Platz 33 (U1) features a huge Schanigarten and large screens for major football tournaments.',
        },
      ],
      de: [
        {
          q: 'Wo gibt es ein gutes Lokal mit Großbildschirmen in 1220 Donaustadt?',
          a: 'Das Gasthaus Napoleon direkt am Kagraner Platz 33 (U1) bietet einen riesigen Gastgarten und Großbildschirme für große Turniere.',
        },
      ],
    },
  },
];

export function getDistrictByZip(zip: string): District | undefined {
  return districts.find((d) => d.zip === zip);
}

const NEIGHBOR_ZIPS: Record<string, string[]> = {
  '1010': ['1020', '1030', '1040', '1060', '1070', '1080', '1090'],
  '1020': ['1010', '1030', '1090', '1040', '1070', '1080'],
  '1030': ['1010', '1020', '1040', '1100', '1110', '1050'],
  '1040': ['1010', '1030', '1050', '1060', '1100', '1070'],
  '1050': ['1040', '1060', '1100', '1150', '1070', '1010'],
  '1060': ['1010', '1040', '1050', '1070', '1150', '1080'],
  '1070': ['1010', '1060', '1080', '1150', '1160', '1090'],
  '1080': ['1010', '1070', '1090', '1160', '1180', '1060'],
  '1090': ['1010', '1020', '1080', '1180', '1070', '1160'],
  '1100': ['1030', '1040', '1050', '1110', '1060', '1010'],
  '1110': ['1030', '1100', '1020', '1040', '1010', '1050'],
  '1120': ['1050', '1060', '1100', '1150', '1040', '1010'],
  '1150': ['1060', '1070', '1160', '1120', '1050', '1080'],
  '1160': ['1070', '1080', '1150', '1180', '1090', '1060'],
  '1180': ['1090', '1080', '1160', '1070', '1010', '1020'],
  '1220': ['1020', '1010', '1030', '1090', '1110', '1040'],
};

export function getNeighborDistricts(zip: string, limit = 6): District[] {
  const preferred = NEIGHBOR_ZIPS[zip] || [];
  const picked = preferred
    .map((z) => getDistrictByZip(z))
    .filter((d): d is District => Boolean(d));
  const rest = districts.filter((d) => d.zip !== zip && !picked.some((p) => p.zip === d.zip));
  return [...picked, ...rest].slice(0, limit);
}
