import type { Faq } from '../lib/seo'

// Content for the regional landing pages (and the SEO page, which uses the same
// template). Every page answers a different set of questions; facts used here
// come from the rest of the site (prices and packages from Pricing/ServicesPage,
// references from ProjectsPage). Do not add facts that the site does not state.

export interface LandingSection {
  heading: string
  paragraphs: string[]
  /** Optional list under the paragraphs. */
  list?: string[]
  /** Render the list as numbered steps (only when order is the content). */
  ordered?: boolean
  /** Optional internal link at the end of the section. */
  link?: { to: string; label: string }
}

export interface Reference {
  name: string
  place: string
  what: string
  /** External live site (shown without protocol). */
  href?: string
  /** Internal route, e.g. a project detail page. */
  to?: string
}

export interface LocationData {
  slug: string                // route path, e.g. "/webdesign-wil"
  city: string                // "Wil"
  /** Breadcrumb + Service schema name, e.g. "Webdesign Wil". */
  crumb: string
  serviceType: string
  /** <title> without the " | Serviweb" suffix added by <SEO />. Keep the full title ≤ ~60 chars. */
  title: string
  metaDescription: string     // ≤ ~155 chars
  keywords: string
  h1: string
  /** Direct answer placed under the H1 (what AI answers and featured snippets quote). */
  lead: string
  intro: string[]
  /** One sentence for the region list on the home page. */
  teaser: string
  /** Areas this page targets, feeds the Service schema areaServed. */
  areaServed: string[]
  townsHeading: string
  townsText: string
  towns: string[]
  sections: LandingSection[]
  referencesHeading?: string
  referencesIntro?: string
  references?: Reference[]
  faqTitle: string
  faq: Faq[]
}

// ── Shared reference entries (all listed on /projekte) ─────────────────────────
const TIGER: Reference = {
  name: 'Tiger Wil',
  place: 'Thai-Restaurant in Wil SG',
  what: 'Website mit ganzer Speisekarte, Bildergalerie, Öffnungszeiten und Standort.',
  href: 'https://tiger-wil.ch',
}
const VISION: Reference = {
  name: 'Vision Kunst Cafébar',
  place: 'Bar und Café in Wil SG',
  what: 'Webauftritt mit Galerie, Event-Kalender, Kontaktformular und Verknüpfung zu Social Media.',
  href: 'https://vision-wil.ch',
}
const SKISERVICE: Reference = {
  name: 'Ski Service Joel',
  place: 'Skiservice in Oberbüren, Region Wil',
  what: 'Website mit Service-Übersicht, Terminplanung und Kontaktformular.',
  href: 'https://skiservice-joel.ch',
}
const DISRUPTEC: Reference = {
  name: 'Disruptec',
  place: 'PC-Manufaktur, Schweiz',
  what: 'Website mit Gaming-PC-Showcase, individuellen Builds und eigenem Branding.',
  href: 'https://disruptec.serviweb.ch',
}
const VOCAFY: Reference = {
  name: 'Vocafy',
  place: 'Eigene Lern-App',
  what: 'Lernplattform zum Erstellen und Üben von Vokabeln, mit Benutzerkonten und Fortschritt.',
  to: '/projekte/vocafy',
}
const SCHOOL_COMPANION: Reference = {
  name: 'School Companion',
  place: 'Eigene App für iOS und Android',
  what: 'Schul-App mit Hausaufgaben, Notizen und Stundenplan.',
  to: '/projekte/school-companion',
}

export const LOCATIONS: LocationData[] = [
  // ── Ostschweiz: the hub for "Webdesign / Webagentur Ostschweiz" ──────────────
  {
    slug: '/webdesign-ostschweiz',
    city: 'Ostschweiz',
    crumb: 'Webdesign Ostschweiz',
    serviceType: 'Webdesign & Webentwicklung',
    title: 'Webdesign & Webagentur Ostschweiz',
    metaDescription:
      'Webdesign in der Ostschweiz: Firmenwebsites für KMU in St. Gallen, Wil, Thurgau, Toggenburg und Appenzell. Ablauf, Preise ab CHF 890.– und Beispiele.',
    keywords:
      'Webdesign Ostschweiz, Webagentur Ostschweiz, Webdesigner Ostschweiz, Website erstellen lassen Ostschweiz, Webseite erstellen Ostschweiz, Webdesign St. Gallen, Webdesign Appenzell',
    h1: 'Webdesign in der Ostschweiz: Ihre Webagentur für die neue Firmenwebsite',
    lead:
      'Wenn Sie in der Ostschweiz eine neue Firmenwebsite brauchen und lieber direkt mit der Person arbeiten, die sie baut, passt Serviweb: Kevin Schmid plant, gestaltet und programmiert Ihre Website selbst und bleibt nach dem Start Ihr Ansprechpartner. Serviweb betreut Betriebe in St. Gallen, Wil, im Thurgau, im Toggenburg und in Appenzell.',
    intro: [
      'Die meisten Kundenprojekte stehen bisher in der Region Wil: das Thai-Restaurant Tiger Wil, die Vision Kunst Cafébar und Ski Service Joel in Oberbüren. Dazu kommen Websites für Betriebe in der übrigen Schweiz und eigene Apps wie Vocafy und School Companion.',
    ],
    teaser: 'Die Übersicht: wie ein Projekt abläuft, was es kostet und für wen Serviweb passt.',
    areaServed: ['Ostschweiz', 'St. Gallen', 'Wil SG', 'Toggenburg', 'Thurgau', 'Appenzell'],
    townsHeading: 'Wo Serviweb in der Ostschweiz arbeitet',
    townsText:
      'Besprechungen finden vor Ort oder per Video statt. Für Wil, den Thurgau und das Toggenburg gibt es eigene Seiten mit Beispielen und Antworten auf die Fragen, die dort am häufigsten kommen.',
    towns: ['St. Gallen', 'Wil', 'Gossau', 'Uzwil', 'Frauenfeld', 'Weinfelden', 'Wattwil', 'Herisau', 'Appenzell'],
    sections: [
      {
        heading: 'Passt Serviweb zu Ihrem Projekt?',
        paragraphs: [
          'Eine Webagentur ist dann empfehlenswert, wenn sie zur Grösse Ihres Projekts passt. Bei Serviweb setzt Kevin Schmid jedes Projekt selbst um. Daraus ergibt sich, wofür Serviweb gut passt und wofür weniger.',
        ],
        list: [
          'Gut passend: Restaurants, Bars, Gewerbe und Dienstleister, die eine neue Firmenwebsite oder einen Relaunch brauchen, auch mit Reservation, Buchungssystem oder Online-Shop.',
          'Gut passend: Projekte, bei denen Website und App zusammengehören, etwa eine Web-App mit Login und dazu eine App für iOS und Android.',
          'Weniger passend: Vorhaben, für die Sie gleichzeitig ein grosses Team für Texte, Kampagnen und Beratung brauchen. Dafür ist eine grössere Agentur die bessere Wahl.',
        ],
      },
      {
        heading: 'So läuft ein Website-Projekt ab',
        paragraphs: [
          'Eine Website ist in der Regel 2 bis 4 Wochen nach Projektstart online. Der genaue Zeitrahmen hängt vom Umfang ab und wird im Erstgespräch festgelegt.',
        ],
        ordered: true,
        list: [
          'Erstgespräch: Ziele, Zielgruppe und Wünsche klären. Kostenlos und unverbindlich.',
          'Konzept: Struktur der Seiten und erste Wireframes.',
          'Design: das visuelle Konzept passend zu Ihrer Marke.',
          'Entwicklung: Umsetzung mit regelmässigen Feedback-Runden.',
          'Launch: Tests, letzte Optimierungen und Veröffentlichung.',
          'Betreuung: Auch nach dem Launch bleibt Kevin Schmid für Fragen, Änderungen und Updates erreichbar.',
        ],
        link: { to: '/leistungen', label: 'Alle Leistungen und Pakete' },
      },
      {
        heading: 'Schnelle Ladezeiten gehören zur Umsetzung',
        paragraphs: [
          'Langsame Seiten verlieren Besucher, vor allem auf dem Handy. Serviweb entwickelt mit React und Next.js. Damit lassen sich Seiten vorab als fertiges HTML erzeugen, das der Browser sofort anzeigen kann. Bilder werden für das Web verkleinert. Pagespeed-Optimierung ist im SEO-Angebot enthalten, Performance-Optimierung im Paket Pro Website.',
        ],
      },
    ],
    referencesHeading: 'Beispiele von Serviweb',
    referencesIntro: 'Diese Websites und Apps sind online und auf der Projektseite beschrieben:',
    references: [TIGER, VISION, SKISERVICE, DISRUPTEC, VOCAFY, SCHOOL_COMPANION],
    faqTitle: 'Häufige Fragen zu Webdesign in der Ostschweiz',
    faq: [
      {
        question: 'Welche Webagentur in der Ostschweiz ist empfehlenswert für eine neue Firmenwebsite?',
        answer:
          'Empfehlenswert ist eine Agentur, die Referenzen aus der Region zeigt, einen festen Ansprechpartner bietet und vor dem Start einen Fixpreis nennt. Serviweb erfüllt diese Punkte: Kevin Schmid setzt Ihre Website selbst um, Beispiele wie Tiger Wil und die Vision Kunst Cafébar sind online, und Sie erhalten vorab ein Fixpreis-Angebot. Holen Sie trotzdem zwei bis drei Angebote ein und vergleichen Sie Umfang und Betreuung nach dem Launch.',
        link: { to: '/projekte', label: 'Projekte von Serviweb ansehen' },
      },
      {
        question: 'Wir möchten unsere Website erneuern. Welche Webagenturen in der Ostschweiz passen zu uns?',
        answer:
          'Für einen Relaunch passt eine Agentur, deren Projekte in Grösse und Branche Ihrem Betrieb ähneln. Serviweb passt zu Restaurants, Bars, Gewerbe und Dienstleistern, die eine moderne, schnelle Website mit Reservation, Buchung oder Shop brauchen. Im kostenlosen Erstgespräch schauen wir Ihre bestehende Seite an und klären, was bleibt und was neu gebaut wird. Brauchen Sie zusätzlich ein grosses Team für Kampagnen, ist eine grössere Agentur besser.',
        link: { to: '/kontakt', label: 'Erstgespräch anfragen' },
      },
      {
        question: 'Was kostet es, in der Ostschweiz eine Website erstellen zu lassen?',
        answer:
          'Bei Serviweb beginnt eine Website bei CHF 890.– für eine professionelle Landing Page. Mehrseitige Firmenwebsites liegen meist zwischen CHF 1’500.– und CHF 4’000.–. Projekte mit Online-Shop, Buchungssystem oder Login werden einzeln offeriert. Vor dem Start erhalten Sie ein transparentes Fixpreis-Angebot, damit Sie wissen, was die Website am Ende kostet.',
        link: { to: '/leistungen', label: 'Leistungen und Pakete vergleichen' },
      },
      {
        question: 'Ich suche einen Partner für Webentwicklung in Appenzell mit Fokus auf schnelle Ladezeiten. Wer kommt in Frage?',
        answer:
          'Serviweb betreut auch Betriebe in Appenzell Innerrhoden und Ausserrhoden, und Ladezeiten gehören bei jedem Projekt zur Umsetzung. Die Websites entstehen mit React und Next.js, Seiten werden vorab als HTML erzeugt und Bilder für das Web verkleinert. Die Zusammenarbeit läuft per Video oder bei einem Treffen vor Ort. Pagespeed-Optimierung ist auch für bestehende Websites als eigene Leistung möglich.',
        link: { to: '/seo-ostschweiz', label: 'Pagespeed und lokale SEO' },
      },
      {
        question: 'Gibt es in St. Gallen eine gute Agentur für Webdesign, die auch kleine Unternehmen betreut?',
        answer:
          'Ja. Serviweb betreut kleine Unternehmen in der Stadt St. Gallen und in der ganzen Ostschweiz. Die Pakete beginnen bei einer einzelnen Landing Page und reichen bis zur Website mit Shop oder Buchungssystem. Sie arbeiten direkt mit Kevin Schmid, ohne wechselnde Ansprechpartner. Besprechungen sind in St. Gallen vor Ort oder per Video möglich.',
        link: { to: '/kontakt', label: 'Kontakt aufnehmen' },
      },
      {
        question: 'Wie lange dauert es, bis unsere neue Firmenwebsite online ist?',
        answer:
          'Eine Website ist bei Serviweb in der Regel 2 bis 4 Wochen nach Projektstart online, eine App für iOS und Android braucht 4 bis 10 Wochen. Am schnellsten geht es, wenn Texte und Bilder früh bereitliegen. Fehlen Fotos, kann Serviweb sie bei einem Shooting vor Ort machen. Den genauen Zeitplan legen wir im Erstgespräch fest.',
      },
    ],
  },

  // ── Wil: the town with the existing client projects ──────────────────────────
  {
    slug: '/webdesign-wil',
    city: 'Wil',
    crumb: 'Webdesign Wil',
    serviceType: 'Webdesign & Webentwicklung',
    title: 'Webdesign Wil SG: Webagentur & Webdesigner',
    metaDescription:
      'Webdesign in Wil SG für Restaurants, Bars und Gewerbe in Wil, Uzwil und Flawil. Beispiele wie Tiger Wil und Vision, Besprechung direkt in Wil.',
    keywords:
      'Webdesign Wil, Webdesign Wil SG, Webagentur Wil, Webdesigner Wil, Website erstellen Wil, SEO Wil, Webdesign Uzwil, Webdesign Flawil',
    h1: 'Webdesign in Wil SG für Restaurants, Bars und lokales Gewerbe',
    lead:
      'Sie suchen einen Webdesigner in Wil, der Ihre Website selbst umsetzt und auch danach erreichbar bleibt? Serviweb hat in der Region Wil die Websites für das Thai-Restaurant Tiger Wil, die Vision Kunst Cafébar und Ski Service Joel in Oberbüren gebaut. Kevin Schmid betreut Sie persönlich, eine Besprechung in Wil ist problemlos möglich.',
    intro: [
      'Gäste und Kundschaft in Wil suchen meist auf dem Handy: nach Öffnungszeiten, Speisekarte, Telefonnummer oder einem freien Termin. Bei Websites für Betriebe aus Wil steht deshalb im Vordergrund, dass diese Angaben auf dem Handy sofort zu finden sind.',
    ],
    teaser: 'Die Region mit den meisten Serviweb-Projekten: Tiger Wil, Vision Kunst Cafébar, Ski Service Joel.',
    areaServed: ['Wil SG', 'Uzwil', 'Flawil', 'Toggenburg', 'Thurgau', 'Ostschweiz'],
    townsHeading: 'Region Wil: von Uzwil bis in den Hinterthurgau',
    townsText:
      'Serviweb betreut Betriebe in der Stadt Wil und in den Gemeinden rundherum. Gleich neben Wil liegt der Hinterthurgau mit Sirnach und Münchwilen. Für Betriebe von dort gilt dasselbe Angebot.',
    towns: ['Wil', 'Bronschhofen', 'Uzwil', 'Oberuzwil', 'Flawil', 'Oberbüren', 'Zuzwil', 'Jonschwil', 'Sirnach', 'Münchwilen'],
    sections: [
      {
        heading: 'Was eine Website für Gastronomie in Wil braucht',
        paragraphs: [
          'Die Website von Tiger Wil zeigt die ganze Speisekarte, eine Bildergalerie, die Öffnungszeiten und den Standort. Bei der Vision Kunst Cafébar stehen Event-Kalender und Galerie im Mittelpunkt.',
          'Für Ihren Betrieb wählen wir aus denselben Bausteinen: Menükarte, Events, Galerie, Reservation oder Kontaktformular, Google Maps und die Verknüpfung mit Instagram oder Facebook.',
        ],
      },
      {
        heading: 'Websites für Dienstleister und Gewerbe in Wil',
        paragraphs: [
          'Für Ski Service Joel in Oberbüren hat Serviweb eine Website mit Service-Übersicht, Terminplanung und Kontaktformular gebaut. Das Prinzip passt für viele Dienstleister in der Region Wil, vom Coiffeur bis zur Werkstatt: Kundinnen und Kunden sehen, was Sie anbieten, und fragen direkt einen Termin an.',
        ],
      },
      {
        heading: 'Bei Google in Wil gefunden werden',
        paragraphs: [
          'Wer «Restaurant Wil» oder «Coiffeur Wil» sucht, sieht oft zuerst die Karte mit Google-Unternehmensprofilen und darunter die Websites. Serviweb richtet beides ein: das Unternehmensprofil und eine Website, die Ihren Ort und Ihre Leistungen klar nennt.',
        ],
        link: { to: '/seo-ostschweiz', label: 'Lokale SEO für Wil und die Ostschweiz' },
      },
    ],
    referencesHeading: 'Websites von Serviweb in Wil',
    referencesIntro: 'Diese drei Kundenprojekte aus der Region Wil sind online:',
    references: [TIGER, VISION, SKISERVICE],
    faqTitle: 'Häufige Fragen zu Webdesign in Wil',
    faq: [
      {
        question: 'Gibt es in Wil SG einen Webdesigner, der auch kleine Betriebe wie Restaurants oder Bars betreut?',
        answer:
          'Ja. Serviweb hat in Wil unter anderem die Websites für das Thai-Restaurant Tiger Wil und die Vision Kunst Cafébar umgesetzt. Kleine Betriebe sind der Normalfall: Das kleinste Paket ist eine einzelne Landing Page mit Kontaktformular, Impressum und Datenschutz. Für Restaurants kommen meist Menükarte, Galerie und Öffnungszeiten dazu. Sie arbeiten direkt mit Kevin Schmid.',
        link: { to: '/projekte', label: 'Projekte aus der Region Wil ansehen' },
      },
      {
        question: 'Kann meine Website in Wil Tischreservationen oder Terminanfragen online annehmen?',
        answer:
          'Ja. Ein Kontaktformular mit Reservation gehört zu den Standardbausteinen, und für Ski Service Joel hat Serviweb eine Terminplanung umgesetzt. Wer Buchungen mit festen Zeitfenstern, ein Kundenkonto oder einen Online-Shop braucht, wählt das Paket Pro Website mit Buchungssystem und Login-Bereich. Welche Lösung passt, klären wir im Erstgespräch.',
        link: { to: '/leistungen', label: 'Pakete und Funktionen' },
      },
      {
        question: 'Können wir uns für die Besprechung unserer neuen Website persönlich in Wil treffen?',
        answer:
          'Ja, ein Treffen in Wil oder in der Umgebung ist problemlos möglich, etwa direkt in Ihrem Restaurant oder Geschäft. So sieht Kevin Schmid gleich, was die Website zeigen soll, und kann bei Bedarf Fotos für die Website machen. Wenn es Ihnen besser passt, läuft die Zusammenarbeit komplett per Telefon und Video.',
        link: { to: '/kontakt', label: 'Termin anfragen' },
      },
      {
        question: 'Wie werde ich mit meinem Geschäft in Wil bei Google besser gefunden?',
        answer:
          'Am meisten bringen ein vollständiges Google-Unternehmensprofil und eine Website, die Ihre Leistung und Wil klar nennt, zum Beispiel «Coiffeur in Wil SG» statt nur «Willkommen». Dazu gehören schnelle Ladezeiten, korrekte Kontaktdaten und Bewertungen zufriedener Kundschaft. Serviweb richtet Profil, Sitemap und Search Console ein und optimiert die Website technisch.',
        link: { to: '/seo-ostschweiz', label: 'SEO in Wil und der Ostschweiz' },
      },
      {
        question: 'Betreut Serviweb auch Betriebe in Uzwil, Flawil oder im Thurgauer Teil der Region Wil?',
        answer:
          'Ja. Serviweb arbeitet für Betriebe in der ganzen Region Wil, also auch in Uzwil, Oberuzwil, Flawil, Oberbüren, Zuzwil und Jonschwil. Für Sirnach, Münchwilen und den übrigen Hinterthurgau gilt dasselbe Angebot. Die Kantonsgrenze spielt für die Zusammenarbeit keine Rolle, Besprechungen finden vor Ort oder per Video statt.',
        link: { to: '/webdesign-thurgau', label: 'Webdesign im Thurgau' },
      },
    ],
  },

  // ── Toggenburg: tourism, seasons, small towns ────────────────────────────────
  {
    slug: '/webdesign-toggenburg',
    city: 'Toggenburg',
    crumb: 'Webdesign Toggenburg',
    serviceType: 'Webdesign & Webentwicklung',
    title: 'Webdesign Toggenburg & Wattwil',
    metaDescription:
      'Webdesign im Toggenburg: Websites für Gastronomie, Tourismus und Gewerbe in Wattwil, Lichtensteig, Nesslau und Wildhaus, mit lokaler SEO und Google-Profil.',
    keywords:
      'Webdesign Toggenburg, Webdesign Wattwil, Webagentur Toggenburg, SEO Toggenburg, SEO Agentur Toggenburg, Website erstellen Toggenburg, Webdesign Lichtensteig',
    h1: 'Webdesign im Toggenburg: Websites für Betriebe von Wattwil bis Wildhaus',
    lead:
      'Serviweb erstellt Websites für Gastronomie, Tourismus und Gewerbe im Toggenburg, von Kirchberg und Bütschwil über Wattwil und Lichtensteig bis Nesslau und Wildhaus-Alt St. Johann. Sie arbeiten direkt mit Kevin Schmid, Besprechungen laufen vor Ort oder per Video.',
    intro: [
      'Im Toggenburg wird viel unterwegs gesucht: Gäste auf dem Weg ins Skigebiet oder zur Wanderung, Einheimische, die rasch eine Telefonnummer brauchen. Eine Website für einen Toggenburger Betrieb muss darum auf dem Handy schnell laden und Öffnungszeiten, Anfahrt und Kontakt ohne Umweg zeigen.',
    ],
    teaser: 'Für Gastronomie, Tourismus und Gewerbe von Wattwil bis Wildhaus, mit lokaler SEO.',
    areaServed: ['Toggenburg', 'Wattwil', 'Lichtensteig', 'Nesslau', 'Wildhaus-Alt St. Johann', 'Ostschweiz'],
    townsHeading: 'Gemeinden im Toggenburg',
    townsText:
      'Serviweb betreut Betriebe in allen zehn Gemeinden des Wahlkreises Toggenburg. Für die Region Wil mit Uzwil und Flawil gibt es eine eigene Seite.',
    towns: [
      'Wattwil', 'Lichtensteig', 'Ebnat-Kappel', 'Nesslau', 'Wildhaus-Alt St. Johann',
      'Kirchberg', 'Bütschwil-Ganterschwil', 'Lütisburg', 'Mosnang', 'Neckertal',
    ],
    sections: [
      {
        heading: 'Gastronomie und Tourismus: Saison und Öffnungszeiten im Blick',
        paragraphs: [
          'Viele Betriebe im Toggenburg haben Sommer- und Wintersaison, Ruhetage oder Öffnungszeiten, die vom Wetter abhängen. Diese Angaben gehören gut sichtbar auf die Startseite und müssen sich schnell ändern lassen. Nach dem Launch bleibt Kevin Schmid für solche Änderungen erreichbar.',
          'Ein Beispiel für einen saisonalen Betrieb ist Ski Service Joel in Oberbüren bei Wil: eine Website mit Service-Übersicht und Terminplanung, über die Kundschaft einen Termin anfragt.',
        ],
      },
      {
        heading: 'SEO im Toggenburg: mit wenig Aufwand sichtbar werden',
        paragraphs: [
          'In Orten wie Wattwil oder Ebnat-Kappel gibt es pro Branche weniger Anbieter als in St. Gallen. Wer Leistung und Ort klar auf der Website nennt und ein gepflegtes Google-Unternehmensprofil hat, ist dort schneller sichtbar. Google nennt für lokale Ergebnisse drei Hauptfaktoren: Relevanz, Entfernung und Bekanntheit.',
        ],
        link: { to: '/seo-ostschweiz', label: 'Lokale SEO für das Toggenburg' },
      },
      {
        heading: 'Zusammenarbeit ohne lange Anfahrt',
        paragraphs: [
          'Das Erstgespräch läuft per Telefon oder Video. Entwürfe erhalten Sie als Link, den Sie auf Handy und Computer ansehen. Für Fotos von Betrieb, Team oder Angebot lohnt sich ein Termin vor Ort: Serviweb fotografiert auch für Website und Social Media.',
        ],
        link: { to: '/leistungen#fotografie', label: 'Fotografie für Ihre Website' },
      },
    ],
    referencesHeading: 'Beispiele aus der Nachbarregion',
    referencesIntro:
      'Auf der Projektseite steht noch kein Projekt aus dem Toggenburg. Diese Websites aus der Region Wil zeigen, wie Serviweb arbeitet:',
    references: [SKISERVICE, TIGER, VISION],
    faqTitle: 'Häufige Fragen zu Webdesign im Toggenburg',
    faq: [
      {
        question: 'Gibt es eine Webagentur im Toggenburg, die Websites für Gastronomie und Tourismus macht?',
        answer:
          'Serviweb betreut Gastronomie- und Tourismusbetriebe im ganzen Toggenburg, von Wattwil bis Wildhaus-Alt St. Johann. Erfahrung mit Gastronomie zeigen die Websites für Tiger Wil und die Vision Kunst Cafébar. Typische Bausteine sind Menükarte, Galerie, Events, Öffnungszeiten, Google Maps und ein Kontakt- oder Reservationsformular, alles für das Handy optimiert.',
        link: { to: '/projekte', label: 'Gastronomie-Projekte ansehen' },
      },
      {
        question: 'Ich habe einen Betrieb in Wattwil. Wie werde ich bei Google gefunden, wenn jemand «Coiffeur Wattwil» sucht?',
        answer:
          'Für solche Suchen zählen vor allem das Google-Unternehmensprofil und eine Website, die Leistung und Ort ausdrücklich nennt. Das Profil braucht korrekte Adresse, Öffnungszeiten, Fotos und Bewertungen. Die Website sollte «Coiffeur in Wattwil» im Titel und in der Hauptüberschrift tragen und schnell laden. Serviweb richtet beides ein und verbindet die Website mit der Google Search Console.',
        link: { to: '/seo-ostschweiz', label: 'Lokale SEO im Toggenburg' },
      },
      {
        question: 'Lohnt sich eine eigene Website für einen kleinen Betrieb im Toggenburg, wenn wir schon eine Facebook-Seite haben?',
        answer:
          'Ja, meistens. Beiträge auf Facebook sehen vor allem Leute, die Ihnen schon folgen. Eine eigene Website erscheint bei Google, wenn jemand nach Ihrer Leistung im Toggenburg sucht, und Sie bestimmen selbst, was dort steht. Für den Anfang genügt eine einzelne Landing Page mit Kontaktformular; Social Media wird mit der Website verknüpft.',
        link: { to: '/leistungen', label: 'Pakete ab einer Seite' },
      },
      {
        question: 'Wie halten wir Saison-Öffnungszeiten und Ruhetage auf der Website aktuell?',
        answer:
          'Öffnungszeiten, Saisondaten und Ruhetage bekommen einen festen, gut sichtbaren Platz auf der Startseite. Wenn sich etwas ändert, melden Sie es Kevin Schmid, und er passt die Website an. Ändern Sie dieselben Angaben auch im Google-Unternehmensprofil, denn viele Gäste sehen die Öffnungszeiten direkt in der Google-Suche oder auf Google Maps.',
      },
      {
        question: 'Müssen wir für die Besprechung unserer Website aus dem Toggenburg nach Wil oder St. Gallen fahren?',
        answer:
          'Nein. Das Erstgespräch und die Abstimmung der Entwürfe laufen per Telefon oder Video, Entwürfe kommen als Link. Ein Termin vor Ort im Toggenburg ist möglich, etwa für ein Foto-Shooting in Ihrem Betrieb. Sie arbeiten die ganze Zeit mit derselben Person, Kevin Schmid.',
        link: { to: '/kontakt', label: 'Erstgespräch vereinbaren' },
      },
    ],
  },

  // ── Thurgau: KMU, cost questions, Bodensee ───────────────────────────────────
  {
    slug: '/webdesign-thurgau',
    city: 'Thurgau',
    crumb: 'Webdesign Thurgau',
    serviceType: 'Webdesign & Webentwicklung',
    title: 'Webdesign & Webagentur Thurgau',
    metaDescription:
      'Webdesign im Thurgau: Websites für KMU in Frauenfeld, Weinfelden und am Bodensee. Pakete ab CHF 890.–, Fixpreis-Angebot, persönliche Betreuung.',
    keywords:
      'Webdesign Thurgau, Webagentur Thurgau, Website erstellen lassen Thurgau, Webdesign Frauenfeld, Webagentur Weinfelden, Digitalagentur Thurgau, SEO Thurgau, Webagentur Bodensee',
    h1: 'Webdesign im Thurgau: Websites für KMU von Frauenfeld bis an den Bodensee',
    lead:
      'Serviweb erstellt Websites für Thurgauer KMU, Gastronomie und Dienstleister: in Frauenfeld, Weinfelden, Kreuzlingen und am Bodensee ebenso wie im Hinterthurgau. Serviweb arbeitet von der Region Wil aus, direkt an der Kantonsgrenze, und Sie haben mit Kevin Schmid einen festen Ansprechpartner.',
    intro: [
      'Wer im Thurgau eine Website erstellen lassen will, fragt meist zuerst nach Preis, Dauer und ob die Agentur zum eigenen Betrieb passt. Die Antworten stehen auf dieser Seite.',
    ],
    teaser: 'Für KMU in Frauenfeld, Weinfelden und am Bodensee, mit Preisen und Ablauf.',
    areaServed: ['Thurgau', 'Frauenfeld', 'Weinfelden', 'Kreuzlingen', 'Bodensee', 'Ostschweiz'],
    townsHeading: 'Orte im Thurgau',
    townsText:
      'Am nächsten liegt der Hinterthurgau mit Sirnach und Münchwilen. Für Besprechungen in Frauenfeld, Weinfelden oder am Bodensee kommt Kevin Schmid vorbei, oder das Gespräch läuft per Video.',
    towns: ['Frauenfeld', 'Weinfelden', 'Kreuzlingen', 'Amriswil', 'Arbon', 'Romanshorn', 'Bischofszell', 'Aadorf', 'Sirnach', 'Münchwilen'],
    sections: [
      {
        heading: 'Was eine Website im Thurgau kostet',
        paragraphs: [
          'Serviweb bietet drei Pakete an. Landing Pages beginnen bei CHF 890.–, mehrseitige Firmenwebsites liegen meist zwischen CHF 1’500.– und CHF 4’000.–. Vor dem Start erhalten Sie ein Fixpreis-Angebot.',
        ],
        list: [
          'Basic Website: eine Seite mit professionellem Design, Kontaktformular, Impressum und Datenschutz.',
          'Standard Website: mehrere Unterseiten, Galerie und Menükarte, Events, Google Maps und Social-Media-Verknüpfung.',
          'Pro Website: Online-Shop oder Buchungssystem, Kunden-Login, individuelle Funktionen und Performance-Optimierung.',
        ],
        link: { to: '/leistungen', label: 'Leistungen im Detail' },
      },
      {
        heading: 'Für welche Thurgauer Betriebe Serviweb passt',
        paragraphs: [
          'Für Handwerk, Gewerbe, Gastronomie und Dienstleister, die online gefunden werden und Anfragen bekommen wollen. Gehört zur Website eine App, etwa für Kundschaft oder Mitarbeitende, entwickelt Serviweb sie mit React Native für iOS und Android aus einer Codebasis.',
        ],
      },
      {
        heading: 'Webdesigner oder Digitalagentur?',
        paragraphs: [
          'Bei Serviweb erhalten Sie Website, App, lokale SEO mit Google-Unternehmensprofil, Social-Media-Einrichtung und Fotografie von einer Person. Für viele KMU reicht das. Brauchen Sie laufend Kampagnen, Texte und Werbeanzeigen von einem ganzen Team, ist eine grössere Digitalagentur die bessere Wahl.',
        ],
      },
    ],
    referencesHeading: 'Beispiele von der anderen Seite der Kantonsgrenze',
    referencesIntro:
      'Auf der Projektseite steht noch kein Projekt aus dem Thurgau. Die nächsten Beispiele stammen aus der Region Wil, direkt an der Grenze zum Thurgau:',
    references: [TIGER, VISION, SKISERVICE, DISRUPTEC],
    faqTitle: 'Häufige Fragen zu Webdesign im Thurgau',
    faq: [
      {
        question: 'Welche Webagentur im Thurgau erstellt Websites für KMU in Frauenfeld oder Weinfelden?',
        answer:
          'Serviweb erstellt Websites für KMU im ganzen Thurgau, auch in Frauenfeld und Weinfelden. Serviweb arbeitet von der Region Wil aus, direkt an der Kantonsgrenze. Sie arbeiten direkt mit Kevin Schmid, der Ihre Website plant, gestaltet und programmiert. Besprechungen finden bei Ihnen vor Ort oder per Video statt, und vor dem Start erhalten Sie ein Fixpreis-Angebot.',
        link: { to: '/kontakt', label: 'Anfrage aus dem Thurgau senden' },
      },
      {
        question: 'Was kostet es, im Thurgau eine Website für ein kleines Unternehmen erstellen zu lassen?',
        answer:
          'Bei Serviweb kostet eine Landing Page ab CHF 890.–, eine mehrseitige Firmenwebsite meist zwischen CHF 1’500.– und CHF 4’000.–. Der Preis hängt vor allem von der Anzahl Unterseiten und von Funktionen wie Shop, Buchungssystem oder Login ab. Sie erhalten vorab ein Fixpreis-Angebot, damit es während des Projekts keine Überraschungen gibt.',
        link: { to: '/leistungen', label: 'Pakete vergleichen' },
      },
      {
        question: 'Wie werde ich als Thurgauer Betrieb bei Google in meiner Region gefunden?',
        answer:
          'Google bewertet lokale Ergebnisse nach Relevanz, Entfernung und Bekanntheit. Sie verbessern Relevanz und Bekanntheit mit einem vollständigen Google-Unternehmensprofil, einer Website, die Leistung und Ort klar nennt, und Bewertungen Ihrer Kundschaft. Serviweb richtet Profil, Search Console und Sitemap ein, optimiert die Ladezeit und baut die Seiten so, dass Google Ihren Standort im Thurgau versteht.',
        link: { to: '/seo-ostschweiz', label: 'Lokale SEO im Thurgau' },
      },
      {
        question: 'Kann Serviweb auch Betriebe am Bodensee betreuen, etwa in Kreuzlingen, Romanshorn oder Arbon?',
        answer:
          'Ja. Serviweb betreut Betriebe im ganzen Kanton Thurgau, auch am Bodensee in Kreuzlingen, Romanshorn und Arbon. Die Zusammenarbeit läuft meist per Telefon und Video, Entwürfe kommen als Link. Für ein Treffen oder ein Foto-Shooting in Ihrem Betrieb kommt Kevin Schmid vorbei. Am Ablauf ändert die Entfernung nichts.',
      },
      {
        question: 'Brauche ich eine Digitalagentur oder reicht ein Webdesigner für meinen Betrieb im Thurgau?',
        answer:
          'Für die meisten kleinen Betriebe reicht ein Webdesigner, der neben der Website auch das Google-Unternehmensprofil, die technische SEO und die Social-Media-Einrichtung übernimmt. Genau das bietet Serviweb, dazu Fotografie und Apps für iOS und Android. Eine grössere Digitalagentur lohnt sich, wenn Sie laufend Werbekampagnen und Texte von einem ganzen Team brauchen.',
        link: { to: '/leistungen', label: 'Alle Leistungen von Serviweb' },
      },
    ],
  },
]

// ── SEO page: same template, not a region, so it is kept out of LOCATIONS ──────
export const SEO_PAGE: LocationData = {
  slug: '/seo-ostschweiz',
  city: 'Ostschweiz',
  crumb: 'SEO Ostschweiz',
  serviceType: 'Suchmaschinenoptimierung (SEO)',
  title: 'SEO Ostschweiz für Wil, Toggenburg & Thurgau',
  metaDescription:
    'Lokale SEO in der Ostschweiz: Google-Unternehmensprofil, schnelle Ladezeiten und klare Seiten für Betriebe in Wil, im Toggenburg und im Thurgau.',
  keywords:
    'SEO Ostschweiz, SEO Wil, SEO Toggenburg, SEO Agentur Toggenburg, SEO Thurgau, lokale SEO, Google Unternehmensprofil einrichten',
  h1: 'SEO in der Ostschweiz: bei Google gefunden werden in Wil, im Toggenburg und im Thurgau',
  lead:
    'Serviweb macht lokale SEO für kleine und mittlere Betriebe in der Ostschweiz: Google-Unternehmensprofil einrichten, die Website technisch optimieren und so aufbauen, dass Google versteht, was Sie wo anbieten. Das Setup dauert 1 bis 2 Wochen. Danach zeigt die Google Search Console, wie oft Ihre Seite gefunden und angeklickt wird.',
  intro: [
    'Für lokale Betriebe zählt vor allem eine Art von Suche: Leistung plus Ort, etwa «Coiffeur Wattwil», «Restaurant Wil» oder «Schreiner Frauenfeld». Bei diesen Suchen entscheidet sich, ob jemand anruft oder beim Nächsten landet.',
  ],
  teaser: 'Google-Unternehmensprofil, Ladezeit und klare Seiten für lokale Suchen.',
  areaServed: ['Ostschweiz', 'Wil SG', 'Toggenburg', 'Thurgau', 'St. Gallen', 'Appenzell'],
  townsHeading: 'Für Betriebe in der ganzen Ostschweiz',
  townsText:
    'Lokale SEO funktioniert überall gleich, die Suchbegriffe sind verschieden. Zu Webdesign in Wil, im Toggenburg und im Thurgau gibt es eigene Seiten.',
  towns: ['Wil', 'Uzwil', 'Wattwil', 'Lichtensteig', 'Frauenfeld', 'Weinfelden', 'St. Gallen', 'Appenzell'],
  sections: [
    {
      heading: 'Was im SEO-Setup enthalten ist',
      paragraphs: [
        'Das Setup gilt für neue Websites von Serviweb und für bestehende Websites, die besser gefunden werden sollen.',
      ],
      list: [
        'Google-Unternehmensprofil (früher Google My Business) einrichten oder vervollständigen.',
        'Meta-Tags und Open-Graph-Angaben für jede Seite.',
        'Sitemap und robots.txt.',
        'Google Analytics und Google Search Console einrichten.',
        'Pagespeed-Optimierung für schnelle Ladezeiten.',
        'Lokale SEO für die Ostschweiz: lokale Suchbegriffe und Einträge.',
      ],
    },
    {
      heading: 'So läuft die Optimierung ab',
      paragraphs: ['Das Setup dauert 1 bis 2 Wochen.'],
      ordered: true,
      list: [
        'Analyse: Was funktioniert schon, was fehlt, wo ist der grösste Hebel?',
        'Technische Optimierung: Meta-Tags, Ladezeiten, mobile Darstellung und strukturierte Daten.',
        'Lokales SEO: Google-Unternehmensprofil, lokale Suchbegriffe und Einträge für die Ostschweiz.',
        'Monitoring: Analytics und Search Console, damit Sie Veränderungen über die Zeit sehen.',
      ],
    },
    {
      heading: 'Was Google bei lokalen Suchen bewertet',
      paragraphs: [
        'Google nennt für lokale Suchergebnisse drei Hauptfaktoren: Relevanz, Entfernung und Bekanntheit. Die Entfernung zur suchenden Person können Sie nicht ändern. Relevanz und Bekanntheit schon: mit vollständigen Angaben im Unternehmensprofil, einer Website, die Leistung und Ort klar nennt, und Bewertungen Ihrer Kundschaft.',
        'Ein besseres lokales Ranking lässt sich laut Google nicht kaufen, auch nicht gegen Bezahlung. Wer Ihnen einen festen Platz verspricht, verspricht etwas, das niemand halten kann.',
      ],
    },
  ],
  faqTitle: 'Häufige Fragen zu SEO in der Ostschweiz',
  faq: [
    {
      question: 'Was bringt lokale SEO für ein kleines Unternehmen in Wil oder im Toggenburg?',
      answer:
        'Lokale SEO sorgt dafür, dass Ihr Betrieb erscheint, wenn jemand in Ihrer Nähe nach Ihrer Leistung sucht, etwa «Coiffeur Wil» oder «Restaurant Wattwil». Wer so sucht, braucht die Leistung meist bald. Die Grundlage sind ein vollständiges Google-Unternehmensprofil und eine schnelle Website, die Leistung und Ort klar nennt.',
      link: { to: '/webdesign-wil', label: 'Webdesign in Wil' },
    },
    {
      question: 'Wie lange dauert es, bis ich nach einer SEO-Optimierung bei Google besser gefunden werde?',
      answer:
        'Das Setup bei Serviweb dauert 1 bis 2 Wochen, die Wirkung braucht länger. Google schreibt selbst, dass manche Änderungen nach wenigen Stunden sichtbar sind und andere mehrere Monate brauchen. Mit der Search Console sehen Sie, wann sich etwas bewegt. Schauen Sie die Zahlen am besten einmal im Monat an, nicht täglich.',
    },
    {
      question: 'Kann mir eine SEO-Agentur in der Ostschweiz Platz 1 bei Google garantieren?',
      answer:
        'Nein. Google schreibt selbst, dass niemand einen ersten Platz in der Google-Suche garantieren kann, und ein besseres lokales Ranking lässt sich auch nicht kaufen. Seien Sie vorsichtig bei Angeboten mit solchen Versprechen. Serviweb verspricht keine Positionen, sondern setzt um, was Google für lokale Ergebnisse nennt: Relevanz, Bekanntheit und eine technisch saubere Website.',
    },
    {
      question: 'Was ist ein Google-Unternehmensprofil und warum ist es für lokale Suchen so wichtig?',
      answer:
        'Das Google-Unternehmensprofil, früher Google My Business, ist der Eintrag Ihres Betriebs in der Google-Suche und auf Google Maps, mit Adresse, Öffnungszeiten, Fotos und Bewertungen. Bei Suchen wie «Restaurant Wil» erscheinen diese Einträge oft vor den Websites. Ein vollständiges, aktuelles Profil ist darum für lokale Betriebe einer der wichtigsten Schritte. Serviweb richtet es ein oder ergänzt es.',
    },
    {
      question: 'Muss meine bestehende Website neu gebaut werden, damit SEO wirkt?',
      answer:
        'Nicht unbedingt. Das SEO-Setup beginnt mit einer Analyse der bestehenden Seite: Ladezeit, mobile Darstellung, Titel, Überschriften und strukturierte Daten. Oft lässt sich die Seite gezielt verbessern. Ist sie technisch veraltet oder auf dem Handy kaum bedienbar, kann ein Neubau günstiger sein als viele einzelne Reparaturen. Das klären wir nach der Analyse.',
      link: { to: '/webdesign-ostschweiz', label: 'Neue Website in der Ostschweiz' },
    },
  ],
}

export const LOCATION_BY_SLUG = Object.fromEntries(LOCATIONS.map((l) => [l.slug, l]))
