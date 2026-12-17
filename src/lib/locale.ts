import { useLocation } from 'react-router-dom';
import { businessServices, financingPoints, privateServices, type ServiceItem } from '@/lib/siteContent';

export type Locale = 'it' | 'de' | 'fr' | 'en';
export type RouteKey = 'home' | 'services' | 'mortgages' | 'about' | 'contacts' | 'privacy' | 'cookies' | 'legal-info' | 'client-info';

export const locales: Locale[] = ['it', 'de', 'fr', 'en'];

export const routeMap: Record<Locale, Record<RouteKey, string>> = {
  it: {
    home: '/',
    services: '/servizi/',
    mortgages: '/crediti-ipotecari/',
    about: '/about-us/',
    contacts: '/contatti/',
    privacy: '/privacy/',
    cookies: '/cookie-policy/',
    'legal-info': '/informazioni-legali/',
    'client-info': '/informazioni-clienti/',
  },
  de: {
    home: '/de/',
    services: '/de/dienstleistungen/',
    mortgages: '/de/hypotheken/',
    about: '/de/ueber-uns/',
    contacts: '/de/kontakt/',
    privacy: '/de/datenschutz/',
    cookies: '/de/cookie-richtlinie/',
    'legal-info': '/de/rechtliche-informationen/',
    'client-info': '/de/kundeninformationen/',
  },
  fr: {
    home: '/fr/',
    services: '/fr/services/',
    mortgages: '/fr/hypotheques/',
    about: '/fr/a-propos/',
    contacts: '/fr/contact/',
    privacy: '/fr/protection-des-donnees/',
    cookies: '/fr/politique-cookies/',
    'legal-info': '/fr/informations-legales/',
    'client-info': '/fr/informations-clients/',
  },
  en: {
    home: '/en/',
    services: '/en/services/',
    mortgages: '/en/mortgages/',
    about: '/en/about-us/',
    contacts: '/en/contacts/',
    privacy: '/en/privacy/',
    cookies: '/en/cookie-policy/',
    'legal-info': '/en/legal-information/',
    'client-info': '/en/client-information/',
  },
};

/** Every public URL of the site, used for static generation. */
export function allRoutes(): { path: string; locale: Locale; key: RouteKey }[] {
  return locales.flatMap(locale =>
    (Object.entries(routeMap[locale]) as [RouteKey, string][]).map(([key, path]) => ({ path, locale, key })),
  );
}

export function localeFromPath(pathname: string): Locale {
  for (const l of ['de', 'fr', 'en'] as Locale[]) {
    if (pathname === `/${l}` || pathname.startsWith(`/${l}/`)) return l;
  }
  return 'it';
}

export function useLocale(): Locale {
  return localeFromPath(useLocation().pathname);
}

export function routeKeyFromPath(pathname: string): RouteKey {
  const clean = pathname.replace(/\/+$/, '') || '/';
  for (const locale of locales) {
    for (const [key, path] of Object.entries(routeMap[locale]) as [RouteKey, string][]) {
      if ((path.replace(/\/+$/, '') || '/') === clean) return key;
    }
  }
  return 'home';
}

export function localizedPath(locale: Locale, key: RouteKey, query = ''): string {
  return `${routeMap[locale][key]}${query}`;
}

const privateServicesEN = [
  ['Vehicles', 'Third-party liability, comprehensive insurance and complementary cover for cars, motorcycles and scooters.'],
  ['Household contents', 'Cover for household contents, personal belongings and damage related to the home.'],
  ['Personal liability', 'Cover for the financial consequences of damage caused to third parties.'],
  ['Health insurance', 'Review of basic and supplementary health insurance according to the client\'s personal situation.'],
  ['Accident insurance', 'Individual cover against the financial consequences of an accident.'],
  ['Life and pension planning', 'Protection, pension and personal financial planning solutions.'],
  ['Legal protection', 'Legal cover for disputes in private life and road traffic.'],
  ['Travel insurance', 'Cover for cancellation, assistance and unexpected events while travelling.'],
  ['Boats', 'Liability and insurance cover for boats and navigation-related risks.'],
  ['Pets', 'Insurance solutions for veterinary expenses and pet protection.'],
];
const privateServicesDE = [
  ['Fahrzeuge', 'Haftpflicht-, Kasko- und Zusatzdeckungen für Autos, Motorräder und Scooter.'],
  ['Hausrat', 'Deckungen für Hausrat, persönliche Gegenstände und Schäden im Zusammenhang mit dem Wohnbereich.'],
  ['Privathaftpflicht', 'Deckung der finanziellen Folgen von Schäden, die Dritten zugefügt werden.'],
  ['Krankenversicherung', 'Analyse von Grund- und Zusatzversicherungen entsprechend der persönlichen Situation.'],
  ['Unfallversicherung', 'Individuelle Deckungen gegen die finanziellen Folgen eines Unfalls.'],
  ['Leben und Vorsorge', 'Lösungen für Schutz, Vorsorge und persönliche Finanzplanung.'],
  ['Rechtsschutz', 'Rechtliche Absicherung bei Streitigkeiten im Privatleben und im Strassenverkehr.'],
  ['Reiseversicherung', 'Deckungen für Annullierung, Assistance und unvorhergesehene Ereignisse auf Reisen.'],
  ['Boote', 'Haftpflicht und Deckungen für Boote sowie Risiken im Zusammenhang mit der Schifffahrt.'],
  ['Haustiere', 'Versicherungslösungen für Tierarztkosten und den Schutz von Haustieren.'],
];
const privateServicesFR = [
  ['Véhicules', 'Responsabilité civile, casco et couvertures complémentaires pour voitures, motos et scooters.'],
  ['Ménage', 'Couvertures pour le mobilier, les effets personnels et les dommages liés au logement.'],
  ['Responsabilité civile privée', 'Couverture des conséquences financières des dommages causés à des tiers.'],
  ['Maladie', 'Analyse des assurances de base et complémentaires en fonction de la situation personnelle.'],
  ['Accidents', 'Couvertures individuelles contre les conséquences économiques d\'un accident.'],
  ['Vie et prévoyance', 'Solutions de protection, de prévoyance et de planification financière personnelle.'],
  ['Protection juridique', 'Protection juridique pour les litiges de la vie privée et de la circulation routière.'],
  ['Voyages', 'Couvertures pour annulation, assistance et imprévus en voyage.'],
  ['Bateaux', 'Responsabilité civile et couvertures pour bateaux et risques liés à la navigation.'],
  ['Animaux domestiques', 'Solutions d\'assurance pour les frais vétérinaires et la protection des animaux domestiques.'],
];
const businessServicesEN = [
  ['Corporate liability', 'Cover for liability risks connected with the company\'s business activities.'],
  ['Company vehicles and fleets', 'Insurance management for individual company vehicles and fleets.'],
  ['Property, buildings and inventory', 'Cover for buildings, goods, machinery, inventory and other business assets.'],
  ['Transport', 'Cover for goods and risks related to transport and handling.'],
  ['Social insurance', 'Support with mandatory and supplementary employee-related insurance cover.'],
  ['Occupational pension / LPP', 'Analysis and management of occupational pension solutions for companies and employees.'],
  ['Legal protection', 'Legal cover for disputes connected with professional and business activities.'],
  ['Cyber risk', 'Cover for cyber incidents and their financial consequences.'],
  ['Bonds and credit', 'Solutions for contractual guarantees, bonds and credit protection.'],
  ['Construction', 'Cover for construction sites, building works and property-related project risks.'],
  ['Risk management', 'Analysis of key corporate risks and the structure of existing insurance cover.'],
  ['Insurance portfolio analysis', 'Review of cover, benefits, costs and possible overlaps or gaps.'],
];
const businessServicesDE = [
  ['Betriebshaftpflicht', 'Deckungen für Haftungsrisiken im Zusammenhang mit der Geschäftstätigkeit.'],
  ['Geschäftsfahrzeuge und Flotten', 'Versicherungsmanagement für einzelne Geschäftsfahrzeuge und ganze Flotten.'],
  ['Sachwerte, Gebäude und Inventar', 'Deckungen für Gebäude, Waren, Maschinen, Inventar und weitere Unternehmenswerte.'],
  ['Transport', 'Deckungen für Waren und Risiken im Zusammenhang mit Transport und Warenbewegung.'],
  ['Sozialversicherungen', 'Unterstützung bei obligatorischen und ergänzenden Versicherungen für Mitarbeitende.'],
  ['BVG / Berufliche Vorsorge', 'Analyse und Verwaltung von Vorsorgelösungen für Unternehmen und Mitarbeitende.'],
  ['Rechtsschutz', 'Rechtliche Absicherung bei Streitigkeiten im Zusammenhang mit der Geschäftstätigkeit.'],
  ['Cyber Risk', 'Deckungen für Cybervorfälle und deren finanzielle Folgen.'],
  ['Kautionen und Kredit', 'Lösungen für vertragliche Garantien, Kautionen und Kreditabsicherung.'],
  ['Bauwesen', 'Deckungen für Baustellen, Bauarbeiten und immobilienbezogene Projektrisiken.'],
  ['Risk Management', 'Analyse der wichtigsten Unternehmensrisiken und der bestehenden Versicherungsstruktur.'],
  ['Analyse des Versicherungsportfolios', 'Prüfung von Deckungen, Leistungen, Kosten sowie möglichen Überschneidungen oder Lücken.'],
];
const businessServicesFR = [
  ['Responsabilité civile entreprise', 'Couvertures des risques de responsabilité liés à l\'activité de l\'entreprise.'],
  ['Véhicules et flottes d\'entreprise', 'Gestion des assurances pour véhicules isolés et flottes utilisés dans l\'activité professionnelle.'],
  ['Biens, bâtiments et inventaire', 'Couvertures pour bâtiments, marchandises, machines, inventaire et autres valeurs de l\'entreprise.'],
  ['Transports', 'Couvertures pour les marchandises et les risques liés au transport et à la manutention.'],
  ['Assurances sociales', 'Accompagnement dans la gestion des couvertures obligatoires et complémentaires liées aux collaborateurs.'],
  ['LPP et prévoyance professionnelle', 'Analyse et gestion des solutions de prévoyance professionnelle pour entreprises et collaborateurs.'],
  ['Protection juridique', 'Protection juridique pour les litiges liés à l\'activité professionnelle et entrepreneuriale.'],
  ['Cyber Risk', 'Couvertures pour les incidents informatiques et leurs conséquences économiques.'],
  ['Cautions et crédit', 'Solutions relatives aux garanties contractuelles, aux cautions et à la protection du crédit.'],
  ['Construction', 'Couvertures pour chantiers, travaux de construction et risques liés aux projets immobiliers.'],
  ['Risk Management', 'Analyse des principaux risques de l\'entreprise et de la structure des couvertures existantes.'],
  ['Analyse du portefeuille d\'assurances', 'Évaluation des couvertures, prestations, coûts et d\'éventuels doublons ou lacunes.'],
];

function localizeServices(base: ServiceItem[], translations: string[][]): ServiceItem[] {
  return base.map((item, index) => ({ ...item, title: translations[index]?.[0] ?? item.title, description: translations[index]?.[1] ?? item.description }));
}

export function getPrivateServices(locale: Locale): ServiceItem[] {
  if (locale === 'en') return localizeServices(privateServices, privateServicesEN);
  if (locale === 'de') return localizeServices(privateServices, privateServicesDE);
  if (locale === 'fr') return localizeServices(privateServices, privateServicesFR);
  return privateServices;
}

export function getBusinessServices(locale: Locale): ServiceItem[] {
  if (locale === 'en') return localizeServices(businessServices, businessServicesEN);
  if (locale === 'de') return localizeServices(businessServices, businessServicesDE);
  if (locale === 'fr') return localizeServices(businessServices, businessServicesFR);
  return businessServices;
}

const financingEN = [
  'Analysis of the financial situation and property project',
  'Comparison of mortgage solutions through the SwissFEX platform',
  'Access to a network of banks and lenders active on the Swiss market',
  'Support in understanding offers and choosing the financing structure',
  'Assistance with new transactions, renewals and refinancing',
];
const financingDE = [
  'Analyse der finanziellen Situation und des Immobilienprojekts',
  'Vergleich von Hypothekarlösungen über die SwissFEX-Plattform',
  'Zugang zu einem Netzwerk von Banken und Finanzierungsanbietern auf dem Schweizer Markt',
  'Unterstützung bei der Beurteilung der Angebote und der Wahl der Finanzierungsstruktur',
  'Begleitung bei neuen Finanzierungen, Verlängerungen und Refinanzierungen',
];
const financingFR = [
  'Analyse de la situation financière et du projet immobilier',
  'Comparaison de solutions de crédit hypothécaire via la plateforme SwissFEX',
  'Accès à un réseau de banques et de prêteurs actifs sur le marché suisse',
  'Accompagnement dans la lecture des offres et le choix de la structure de financement',
  'Accompagnement pour les nouvelles opérations, les renouvellements et les renégociations',
];

export function getFinancingPoints(locale: Locale): string[] {
  if (locale === 'en') return financingEN;
  if (locale === 'de') return financingDE;
  if (locale === 'fr') return financingFR;
  return financingPoints;
}

/** <title> and meta description for every page. */
export const pageMeta: Record<Locale, { titles: Record<RouteKey, string>; description: string }> = {
  it: {
    description: 'MV Consulenze Assicurative Sagl a Lugano: brokeraggio assicurativo per privati e aziende e consulenza per crediti ipotecari tramite SwissFEX. Autorizzati FINMA.',
    titles: {
      home: 'MV Consulenze | Assicurazioni e crediti ipotecari a Lugano',
      services: 'Servizi assicurativi | MV Consulenze', mortgages: 'Crediti ipotecari | MV Consulenze', about: 'Chi siamo | MV Consulenze', contacts: 'Contatti | MV Consulenze',
      privacy: 'Privacy | MV Consulenze', cookies: 'Cookie Policy | MV Consulenze', 'legal-info': 'Informazioni legali | MV Consulenze', 'client-info': 'Informazioni ai clienti | MV Consulenze',
    },
  },
  de: {
    description: 'MV Consulenze Assicurative Sagl in Lugano: Versicherungsbrokerage für Privatkunden und Unternehmen sowie Hypothekarberatung über SwissFEX. FINMA-bewilligt.',
    titles: {
      home: 'MV Consulenze | Versicherungen & Hypotheken in Lugano',
      services: 'Versicherungen | MV Consulenze', mortgages: 'Hypotheken | MV Consulenze', about: 'Über uns | MV Consulenze', contacts: 'Kontakt | MV Consulenze',
      privacy: 'Datenschutz | MV Consulenze', cookies: 'Cookie-Richtlinie | MV Consulenze', 'legal-info': 'Rechtliche Informationen | MV Consulenze', 'client-info': 'Kundeninformationen | MV Consulenze',
    },
  },
  fr: {
    description: 'MV Consulenze Assicurative Sagl à Lugano : courtage en assurances pour particuliers et entreprises et conseil en crédits hypothécaires via SwissFEX. Autorisés par la FINMA.',
    titles: {
      home: 'MV Consulenze | Assurances et hypothèques à Lugano',
      services: 'Assurances | MV Consulenze', mortgages: 'Crédits hypothécaires | MV Consulenze', about: 'À propos | MV Consulenze', contacts: 'Contact | MV Consulenze',
      privacy: 'Protection des données | MV Consulenze', cookies: 'Politique en matière de cookies | MV Consulenze', 'legal-info': 'Informations légales | MV Consulenze', 'client-info': 'Informations aux clients | MV Consulenze',
    },
  },
  en: {
    description: 'MV Consulenze Assicurative Sagl in Lugano: insurance brokerage for private clients and companies and mortgage advisory through SwissFEX. FINMA authorised.',
    titles: {
      home: 'MV Consulenze | Insurance & mortgage advisory in Lugano',
      services: 'Insurance services | MV Consulenze', mortgages: 'Mortgages | MV Consulenze', about: 'About us | MV Consulenze', contacts: 'Contact | MV Consulenze',
      privacy: 'Privacy | MV Consulenze', cookies: 'Cookie Policy | MV Consulenze', 'legal-info': 'Legal Information | MV Consulenze', 'client-info': 'Client Information | MV Consulenze',
    },
  },
};

export const copy = {
  it: {
    nav: { home: 'Home', services: 'Servizi', insurance: 'Servizi assicurativi', mortgages: 'Crediti ipotecari', about: 'Chi siamo', contacts: 'Contatti', menuOpen: 'Apri menu', menuClose: 'Chiudi menu', language: 'Lingua' },
    home: {
      heroEyebrow: 'Autorizzati FINMA', heroTitle: 'broker assicurativo', heroMeta: ['Broker assicurativo', 'Crediti ipotecari', 'Autorizzati FINMA'], heroAlt: 'Lugano al tramonto', introAlt: 'Veduta di Lugano al tramonto',
      introEyebrow: 'MV Consulenze', introTitle: 'Proteggiamo ciò che conta. Diamo valore al domani.',
      introP1: 'MV Consulenze opera nel brokeraggio assicurativo per clienti privati e aziende e affianca il cliente anche nella valutazione di crediti ipotecari per immobili.',
      introP2: 'Il lavoro parte dall\'analisi della situazione concreta e dalla valutazione delle alternative disponibili sul mercato. Per i crediti ipotecari l\'attività viene svolta tramite SwissFEX, con accesso a più istituti finanziari attivi in Svizzera.',
      discover: 'Scopri chi siamo', numbersEyebrow: 'I nostri numeri', numbersTitle: 'Esperienza, relazioni e presenza sul mercato svizzero.', numbersBody: 'Tre elementi che descrivono il percorso e il modo di operare di MV Consulenze.',
      years: 'anni di esperienza nel settore assicurativo', partners: 'partner assicurativi e finanziari', clients: 'clienti', slogan: 'Proteggiamo ciò che conta. Diamo valore al domani.',
      servicesEyebrow: 'Servizi', servicesTitle: 'Le nostre aree di attività.', insurance: 'Assicurazioni', insuranceSub: 'Privati e aziende', mortgages: 'Crediti ipotecari', mortgagesSub: 'Immobiliare', discoverService: 'Scopri il servizio',
      approachEyebrow: 'Il nostro approccio', approachTitle: 'Principi di consulenza.', partnerTitle: 'Partner', partnersHeading: 'I nostri Partner', insights: 'Approfondimenti',
      ctaEyebrow: 'Contatti', ctaTitle: 'Per informazioni e richieste.', cta: 'Contattaci',
      philosophy: [
        ['Indipendenza', 'Valutiamo le soluzioni disponibili senza limitarci a un unico interlocutore assicurativo o finanziario.'],
        ['Consulenza personale', 'Il rapporto con il cliente rimane diretto, con attenzione alla situazione concreta di privati e aziende.'],
        ['Trasparenza', 'Coperture, condizioni e alternative vengono presentate con un linguaggio chiaro e comprensibile.'],
        ['Competenza aziendale', 'Seguiamo anche imprese con esigenze articolate in materia di personale, responsabilità, previdenza e rischi.'],
        ['Accesso al mercato', 'Per i crediti ipotecari lavoriamo attraverso SwissFEX e una rete di istituti attivi in Svizzera.'],
        ['Esperienza', 'Un percorso professionale di circa trent\'anni nel settore assicurativo alla base dell\'attività.'],
      ],
    },
    services: { eyebrow: 'Servizi assicurativi', title: 'Coperture per privati e aziende.', sectionEyebrow: 'Assicurazioni', choose: 'Scegli l\'area di interesse.', private: 'Privati', business: 'Aziende', privateTitle: 'Coperture per clienti privati', businessTitle: 'Coperture per aziende' },
    mortgages: { eyebrow: 'Crediti ipotecari', title: 'Credito immobiliare per privati e aziende.', lead: 'MV Consulenze affianca il cliente nella valutazione di soluzioni ipotecarie attraverso SwissFEX e una rete di istituti attivi sul mercato svizzero.', partner: 'Partner', market: 'Mercato svizzero', compare: 'Confronto tra più istituti, una sola pratica.', body: 'La piattaforma SwissFEX consente di confrontare soluzioni proposte da banche e altri finanziatori attivi sul territorio svizzero. MV Consulenze accompagna il cliente nella preparazione della pratica e nella lettura delle diverse proposte.', operations: 'Operazioni', operationsTitle: 'Acquisto, rinnovo e rinegoziazione.', operationsBody: 'La consulenza può riguardare nuovi acquisti immobiliari, rinnovi di crediti esistenti e valutazioni di nuove condizioni per immobili privati o aziendali.', contact: 'Contattaci', disclaimerLabel: 'Avvertenza legale', disclaimer: 'Disclaimer: Le informazioni fornite su questa pagina sono a scopo informativo. MV Consulenze Assicurative Sagl non fornisce consulenza legale o fiscale. I clienti sono invitati a consultare professionisti qualificati per valutazioni specifiche della loro situazione. Le condizioni di finanziamento sono soggette ad approvazione da parte degli istituti finanziari partner.' },
    about: {
      eyebrow: 'Chi siamo', title: 'Un percorso costruito nel settore assicurativo.', introEyebrow: 'MV Consulenze', introTitle: 'Dall\'esperienza professionale a una realtà indipendente.', introBody: 'MV Consulenze Assicurative Sagl ha sede nel Luganese e opera nel brokeraggio assicurativo e nei crediti ipotecari. La società segue clienti privati e aziende, con particolare esperienza nella gestione delle esigenze assicurative del mondo aziendale.', founder: 'Fondatore', role: 'Fondatore · MV Consulenze',
      bio1: 'Con oltre trent\'anni di attività nel settore assicurativo e finanziario, Christian Vitali ha costruito una carriera fondata su una solida preparazione tecnica e su ruoli di alta responsabilità tra Italia e Svizzera. Il suo percorso inizia a Como, dove guida l\'agenzia di Cattolica Assicurazioni come Agente Generale, dopo gli anni formativi come consulente di vendita per Unipol Assicurazioni. Trasferitosi in Ticino, entra in Basilese Assicurazioni a Lugano, distinguendosi rapidamente in un team di 900 professionisti e rientrando stabilmente tra i primi 50 consulenti di tutta la Svizzera, un risultato raggiunto grazie a competenze specialistiche certificate come i titoli di Esperto in Fondi e in Ipoteche.',
      bio2: 'Dopo un\'ulteriore esperienza come consulente alla clientela per la Valfinas SA a Bellinzona, nel 2016 compie il passo imprenditoriale fondando MV Consulenze Assicurative Sagl. Oggi, in qualità di intermediario assicurativo accreditato FINMA, certificato AFA con esame rinnovato nel 2023 presso l\'Istituto Bancario Villa Negroni, membro Cicero e iscritto all\'Albo Italiano degli Agenti Generali, Christian Vitali unisce questo straordinario bagaglio di competenze tradizionali a un approccio moderno e digitalizzato, offrendo ai clienti una consulenza assicurativa e ipotecaria sartoriale, concreta e orientata all\'innovazione.',
      contact: 'Contatti',
      certTitle: 'Certificazioni e Riconoscimenti',
      certs: [
        ['FINMA', 'Intermediario assicurativo accreditato'],
        ['AFA', 'Certificato con esame rinnovato nel 2023'],
        ['Cicero & Albo Italiano', 'Membro Cicero n. 23335 & Iscrizione Albo Agenti d\'Assicurazione Italiani (ex ISVAP)'],
      ],
      stages: [['Esperienza', 'Circa trent\'anni nel settore assicurativo', 'L\'esperienza professionale di Christian Vitali nel settore assicurativo costituisce la base dell\'attività di MV Consulenze.'], ['Percorso', 'Esperienza presso Basilese Assicurazioni', 'Nel corso del percorso professionale ha maturato esperienza anche presso Basilese Assicurazioni, prima di intraprendere l\'attività indipendente.'], ['Indipendenza', 'La nascita dell\'attività indipendente', 'Da questo percorso nasce una consulenza indipendente rivolta sia a clienti privati sia alle aziende.'], ['Oggi', 'Operatività in Svizzera e su esigenze internazionali', 'L\'attività si è sviluppata sul territorio svizzero e comprende anche il supporto a realtà aziendali con esigenze internazionali.']],
    },
    contacts: { eyebrow: 'Contatti', title: 'Contatti.', lead: 'Per informazioni sui servizi assicurativi o sui crediti ipotecari è possibile contattare direttamente MV Consulenze per telefono o via email.', directEyebrow: 'Scrivici o chiamaci', directTitle: 'Parliamo della tua situazione.', directLead: 'Per informazioni sui servizi assicurativi o sui crediti ipotecari contattaci direttamente: ti risponderemo al più presto.', phoneLabel: 'Telefono', emailLabel: 'Email', addressLabel: 'Indirizzo', callCta: 'Chiama ora', emailCta: 'Scrivi una email', mapCta: 'Apri la mappa', officeAlt: 'Ufficio MV Consulenze' },
    footer: { intro: 'Brokeraggio assicurativo e crediti ipotecari per privati e aziende.', nav: 'Navigazione', rights: 'Tutti i diritti riservati.', privacy: 'Privacy', cookies: 'Cookie Policy', legalInfo: 'Informazioni Legali', clientInfo: 'Informazioni ai Clienti', finmaCompany: 'MV Consulenze Assicurative Sagl, aut. FINMA n° 31375.', finmaManager: 'Christian Vitali, Gerente aut. FINMA n° 23989' },
    legal: { finmaLabel: 'Vigilanza FINMA', finmaText: 'MV Consulenze Assicurative Sagl è sottoposta alla supervisione dell\'Autorità di vigilanza sui mercati finanziari svizzeri (FINMA).' },
  },
  de: {
    nav: { home: 'Home', services: 'Dienstleistungen', insurance: 'Versicherungen', mortgages: 'Hypotheken', about: 'Über uns', contacts: 'Kontakt', menuOpen: 'Menü öffnen', menuClose: 'Menü schliessen', language: 'Sprache' },
    home: {
      heroEyebrow: 'FINMA-bewilligt', heroTitle: 'Versicherungsbroker und Hypothekarberatung', heroMeta: ['Versicherungsbroker', 'Hypotheken', 'FINMA-bewilligt'], heroAlt: 'Lugano bei Sonnenuntergang', introAlt: 'Blick auf Lugano bei Sonnenuntergang',
      introEyebrow: 'MV Consulenze', introTitle: 'Wir schützen, was zählt. Wir schaffen Werte für morgen.',
      introP1: 'MV Consulenze ist im Versicherungsbrokerage für Privatkunden und Unternehmen tätig und begleitet Kunden zudem bei der Beurteilung von Hypothekarfinanzierungen für Immobilien.',
      introP2: 'Ausgangspunkt ist die Analyse der konkreten Situation und der verfügbaren Marktoptionen. Die Hypothekarberatung erfolgt über SwissFEX mit Zugang zu mehreren in der Schweiz aktiven Finanzinstituten.',
      discover: 'Mehr über uns', numbersEyebrow: 'Unsere Zahlen', numbersTitle: 'Erfahrung, Beziehungen und Präsenz im Schweizer Markt.', numbersBody: 'Drei Elemente, die den Weg und die Arbeitsweise von MV Consulenze beschreiben.',
      years: 'Jahre Erfahrung im Versicherungssektor', partners: 'Versicherungs- und Finanzpartner', clients: 'Kunden', slogan: 'Wir schützen, was zählt. Wir schaffen Werte für morgen.',
      servicesEyebrow: 'Dienstleistungen', servicesTitle: 'Unsere Tätigkeitsbereiche.', insurance: 'Versicherungen', insuranceSub: 'Privatkunden und Unternehmen', mortgages: 'Hypotheken', mortgagesSub: 'Immobilien', discoverService: 'Dienstleistung entdecken',
      approachEyebrow: 'Unser Ansatz', approachTitle: 'Grundsätze unserer Beratung.', partnerTitle: 'Partner', partnersHeading: 'Unsere Partner', insights: 'Themen',
      ctaEyebrow: 'Kontakt', ctaTitle: 'Für Informationen und Anfragen.', cta: 'Kontaktieren Sie uns',
      philosophy: [['Unabhängigkeit', 'Wir prüfen verfügbare Lösungen, ohne auf einen einzigen Versicherungs- oder Finanzanbieter beschränkt zu sein.'], ['Persönliche Beratung', 'Die Kundenbeziehung bleibt direkt und orientiert sich an der konkreten Situation von Privatkunden und Unternehmen.'], ['Transparenz', 'Deckungen, Bedingungen und Alternativen werden klar und verständlich erläutert.'], ['Unternehmenskompetenz', 'Wir begleiten auch Unternehmen mit komplexen Anforderungen rund um Mitarbeitende, Haftung, Vorsorge und Risiken.'], ['Marktzugang', 'Für Hypotheken arbeiten wir über SwissFEX und ein Netzwerk von in der Schweiz aktiven Instituten.'], ['Erfahrung', 'Rund dreissig Jahre Berufserfahrung im Versicherungssektor bilden die Grundlage der Tätigkeit.']],
    },
    services: { eyebrow: 'Versicherungen', title: 'Deckungen für Privatkunden und Unternehmen.', sectionEyebrow: 'Versicherungen', choose: 'Wählen Sie Ihren Bereich.', private: 'Privatkunden', business: 'Unternehmen', privateTitle: 'Deckungen für Privatkunden', businessTitle: 'Deckungen für Unternehmen' },
    mortgages: { eyebrow: 'Hypotheken', title: 'Immobilienfinanzierung für Privatkunden und Unternehmen.', lead: 'MV Consulenze begleitet Kunden bei der Beurteilung von Hypothekarlösungen über SwissFEX und ein Netzwerk von Instituten auf dem Schweizer Markt.', partner: 'Partner', market: 'Schweizer Markt', compare: 'Mehrere Institute, eine einzige Anfrage.', body: 'Über die SwissFEX-Plattform können Lösungen von Banken und weiteren in der Schweiz aktiven Finanzierungsanbietern verglichen werden. MV Consulenze unterstützt bei der Vorbereitung der Unterlagen und bei der Beurteilung der verschiedenen Angebote.', operations: 'Finanzierungen', operationsTitle: 'Kauf, Verlängerung und Refinanzierung.', operationsBody: 'Die Beratung kann neue Immobilienkäufe, die Verlängerung bestehender Hypotheken sowie die Prüfung neuer Konditionen für private oder geschäftliche Immobilien umfassen.', contact: 'Kontaktieren Sie uns', disclaimerLabel: 'Rechtlicher Hinweis', disclaimer: 'Haftungsausschluss: Die auf dieser Seite bereitgestellten Informationen dienen nur zu Informationszwecken. MV Consulenze Assicurative Sagl bietet keine Rechts- oder Steuerberatung. Kunden wird empfohlen, für eine spezifische Beurteilung ihrer Situation qualifizierte Fachleute beizuziehen. Finanzierungsbedingungen unterliegen der Genehmigung durch die Partnerfinanzinstitute.' },
    about: {
      eyebrow: 'Über uns', title: 'Ein beruflicher Weg im Versicherungssektor.', introEyebrow: 'MV Consulenze', introTitle: 'Von der Berufserfahrung zur unabhängigen Beratung.', introBody: 'MV Consulenze Assicurative Sagl hat ihren Sitz im Raum Lugano und ist im Versicherungsbrokerage sowie in der Hypothekarberatung tätig. Das Unternehmen betreut Privatkunden und Firmen und verfügt insbesondere über Erfahrung mit den Versicherungsbedürfnissen von Unternehmen.', founder: 'Gründer', role: 'Gründer · MV Consulenze',
      bio1: 'Mit über dreissig Jahren Tätigkeit im Versicherungs- und Finanzsektor hat Christian Vitali eine Laufbahn aufgebaut, die auf fundiertem Fachwissen und verantwortungsvollen Positionen in Italien und der Schweiz beruht. Sein Weg beginnt in Como, wo er nach seinen Lehrjahren als Verkaufsberater bei Unipol Assicurazioni die Agentur von Cattolica Assicurazioni als Generalagent leitet. Nach seinem Umzug ins Tessin tritt er bei der Baloise Versicherung in Lugano ein, wo er sich in einem Team von 900 Fachleuten rasch auszeichnet und sich dauerhaft unter den 50 besten Beratern der ganzen Schweiz etabliert – ein Ergebnis, das er dank zertifizierter Fachkompetenzen wie den Titeln Fondsexperte und Hypothekarexperte erreicht.',
      bio2: 'Nach einer weiteren Station als Kundenberater bei der Valfinas SA in Bellinzona wagt er 2016 den Schritt in die Selbstständigkeit und gründet die MV Consulenze Assicurative Sagl. Heute verbindet Christian Vitali – als von der FINMA zugelassener Versicherungsvermittler, AFA-zertifiziert mit 2023 erneuerter Prüfung am Istituto Bancario Villa Negroni, Mitglied von Cicero und eingetragen im italienischen Register der Generalagenten – dieses aussergewöhnliche Fachwissen mit einem modernen, digitalen Ansatz und bietet seinen Kunden eine massgeschneiderte, konkrete und innovationsorientierte Versicherungs- und Hypothekarberatung.',
      contact: 'Kontakt',
      certTitle: 'Zertifizierungen und Anerkennungen',
      certs: [
        ['FINMA', 'Zugelassener Versicherungsvermittler'],
        ['AFA', 'Zertifiziert, Prüfung 2023 erneuert'],
        ['Cicero & Italienisches Register', 'Cicero-Mitglied Nr. 23335 & Eintrag im Register der italienischen Versicherungsagenten (ehem. ISVAP)'],
      ],
      stages: [['Erfahrung', 'Rund dreissig Jahre im Versicherungssektor', 'Die Berufserfahrung von Christian Vitali im Versicherungswesen bildet die Grundlage der Tätigkeit von MV Consulenze.'], ['Werdegang', 'Erfahrung bei Baloise', 'Im Laufe seiner beruflichen Laufbahn sammelte er auch Erfahrung bei Baloise, bevor er die unabhängige Tätigkeit aufnahm.'], ['Unabhängigkeit', 'Der Beginn der unabhängigen Beratung', 'Aus diesem beruflichen Weg entstand eine unabhängige Beratung für Privatkunden und Unternehmen.'], ['Heute', 'In der Schweiz und bei internationalen Anliegen tätig', 'Die Tätigkeit hat sich in der Schweiz entwickelt und umfasst auch die Unterstützung von Unternehmen mit internationalen Versicherungsbedürfnissen.']],
    },
    contacts: { eyebrow: 'Kontakt', title: 'Kontakt.', lead: 'Für Informationen zu Versicherungsdienstleistungen oder Hypotheken können Sie MV Consulenze direkt per Telefon oder E-Mail kontaktieren.', directEyebrow: 'Schreiben oder rufen Sie uns an', directTitle: 'Sprechen wir über Ihre Situation.', directLead: 'Für Informationen zu Versicherungen oder Hypotheken kontaktieren Sie uns direkt – wir melden uns so bald wie möglich bei Ihnen.', phoneLabel: 'Telefon', emailLabel: 'E-Mail', addressLabel: 'Adresse', callCta: 'Jetzt anrufen', emailCta: 'E-Mail schreiben', mapCta: 'Karte öffnen', officeAlt: 'Büro von MV Consulenze' },
    footer: { intro: 'Versicherungsbrokerage und Hypothekarberatung für Privatkunden und Unternehmen.', nav: 'Navigation', rights: 'Alle Rechte vorbehalten.', privacy: 'Datenschutz', cookies: 'Cookie-Richtlinie', legalInfo: 'Rechtliche Informationen', clientInfo: 'Kundeninformationen', finmaCompany: 'MV Consulenze Assicurative Sagl, FINMA-Bewilligung Nr. 31375.', finmaManager: 'Christian Vitali, Geschäftsführer, FINMA Nr. 23989' },
    legal: { finmaLabel: 'FINMA-Aufsicht', finmaText: 'MV Consulenze Assicurative Sagl untersteht der Aufsicht der Eidgenössischen Finanzmarktaufsicht (FINMA).' },
  },
  fr: {
    nav: { home: 'Accueil', services: 'Services', insurance: 'Assurances', mortgages: 'Crédits hypothécaires', about: 'À propos', contacts: 'Contact', menuOpen: 'Ouvrir le menu', menuClose: 'Fermer le menu', language: 'Langue' },
    home: {
      heroEyebrow: 'Autorisés par la FINMA', heroTitle: 'Courtier en assurances et conseil hypothécaire', heroMeta: ['Courtier en assurances', 'Crédits hypothécaires', 'Autorisés par la FINMA'], heroAlt: 'Lugano au coucher du soleil', introAlt: 'Vue de Lugano au coucher du soleil',
      introEyebrow: 'MV Consulenze', introTitle: 'Protéger ce qui compte. Donner de la valeur à demain.',
      introP1: 'MV Consulenze exerce dans le courtage en assurances pour les particuliers et les entreprises et accompagne également ses clients dans l\'évaluation de crédits hypothécaires pour des biens immobiliers.',
      introP2: 'Notre travail commence par l\'analyse de la situation concrète et l\'évaluation des alternatives disponibles sur le marché. Pour les crédits hypothécaires, l\'activité est menée via SwissFEX, avec un accès à plusieurs établissements financiers actifs en Suisse.',
      discover: 'Découvrez qui nous sommes', numbersEyebrow: 'Nos chiffres', numbersTitle: 'Expérience, relations et présence sur le marché suisse.', numbersBody: 'Trois éléments qui décrivent le parcours et la manière de travailler de MV Consulenze.',
      years: 'ans d\'expérience dans le secteur de l\'assurance', partners: 'partenaires d\'assurance et financiers', clients: 'clients', slogan: 'Protéger ce qui compte. Donner de la valeur à demain.',
      servicesEyebrow: 'Services', servicesTitle: 'Nos domaines d\'activité.', insurance: 'Assurances', insuranceSub: 'Particuliers et entreprises', mortgages: 'Crédits hypothécaires', mortgagesSub: 'Immobilier', discoverService: 'Découvrir le service',
      approachEyebrow: 'Notre approche', approachTitle: 'Nos principes de conseil.', partnerTitle: 'Partenaires', partnersHeading: 'Nos partenaires', insights: 'Thèmes',
      ctaEyebrow: 'Contact', ctaTitle: 'Pour toute information ou demande.', cta: 'Contactez-nous',
      philosophy: [
        ['Indépendance', 'Nous évaluons les solutions disponibles sans nous limiter à un seul interlocuteur d\'assurance ou financier.'],
        ['Conseil personnalisé', 'La relation avec le client reste directe, avec une attention particulière à la situation concrète des particuliers et des entreprises.'],
        ['Transparence', 'Couvertures, conditions et alternatives sont présentées dans un langage clair et compréhensible.'],
        ['Compétence entreprises', 'Nous accompagnons également des entreprises aux besoins complexes en matière de personnel, de responsabilité, de prévoyance et de risques.'],
        ['Accès au marché', 'Pour les crédits hypothécaires, nous travaillons via SwissFEX et un réseau d\'établissements actifs en Suisse.'],
        ['Expérience', 'Un parcours professionnel d\'une trentaine d\'années dans le secteur de l\'assurance est à la base de notre activité.'],
      ],
    },
    services: { eyebrow: 'Assurances', title: 'Des couvertures pour particuliers et entreprises.', sectionEyebrow: 'Assurances', choose: 'Choisissez votre domaine.', private: 'Particuliers', business: 'Entreprises', privateTitle: 'Couvertures pour les particuliers', businessTitle: 'Couvertures pour les entreprises' },
    mortgages: { eyebrow: 'Crédits hypothécaires', title: 'Financement immobilier pour particuliers et entreprises.', lead: 'MV Consulenze accompagne ses clients dans l\'évaluation de solutions hypothécaires via SwissFEX et un réseau d\'établissements actifs sur le marché suisse.', partner: 'Partenaire', market: 'Marché suisse', compare: 'Plusieurs établissements, un seul dossier.', body: 'La plateforme SwissFEX permet de comparer les solutions proposées par des banques et d\'autres prêteurs actifs en Suisse. MV Consulenze accompagne le client dans la préparation du dossier et dans la lecture des différentes offres.', operations: 'Opérations', operationsTitle: 'Achat, renouvellement et renégociation.', operationsBody: 'Le conseil peut porter sur de nouveaux achats immobiliers, le renouvellement de crédits existants et l\'évaluation de nouvelles conditions pour des biens privés ou d\'entreprise.', contact: 'Contactez-nous', disclaimerLabel: 'Avertissement juridique', disclaimer: 'Avertissement : les informations fournies sur cette page le sont à titre informatif. MV Consulenze Assicurative Sagl ne fournit pas de conseil juridique ou fiscal. Les clients sont invités à consulter des professionnels qualifiés pour une évaluation spécifique de leur situation. Les conditions de financement sont soumises à l\'approbation des établissements financiers partenaires.' },
    about: {
      eyebrow: 'À propos', title: 'Un parcours construit dans le secteur de l\'assurance.', introEyebrow: 'MV Consulenze', introTitle: 'De l\'expérience professionnelle à une entreprise indépendante.', introBody: 'MV Consulenze Assicurative Sagl a son siège dans la région de Lugano et exerce dans le courtage en assurances et les crédits hypothécaires. La société accompagne des particuliers et des entreprises, avec une expérience particulière dans la gestion des besoins d\'assurance du monde de l\'entreprise.', founder: 'Fondateur', role: 'Fondateur · MV Consulenze',
      bio1: 'Fort de plus de trente ans d\'activité dans le secteur de l\'assurance et de la finance, Christian Vitali a bâti une carrière fondée sur une solide préparation technique et sur des fonctions à haute responsabilité entre l\'Italie et la Suisse. Son parcours commence à Côme, où il dirige l\'agence de Cattolica Assicurazioni en tant qu\'Agent général, après des années de formation comme conseiller de vente chez Unipol Assicurazioni. Installé au Tessin, il rejoint la Bâloise Assurances à Lugano, où il se distingue rapidement au sein d\'une équipe de 900 professionnels et figure durablement parmi les 50 meilleurs conseillers de toute la Suisse, un résultat obtenu grâce à des compétences spécialisées certifiées, comme les titres d\'Expert en fonds et d\'Expert en hypothèques.',
      bio2: 'Après une nouvelle expérience comme conseiller à la clientèle chez Valfinas SA à Bellinzone, il franchit en 2016 le pas de l\'entrepreneuriat en fondant MV Consulenze Assicurative Sagl. Aujourd\'hui, en tant qu\'intermédiaire d\'assurance autorisé par la FINMA, certifié AFA avec un examen renouvelé en 2023 auprès de l\'Istituto Bancario Villa Negroni, membre de Cicero et inscrit au registre italien des Agents généraux, Christian Vitali associe ce remarquable bagage de compétences traditionnelles à une approche moderne et numérique, et offre à ses clients un conseil en assurance et en hypothèques sur mesure, concret et tourné vers l\'innovation.',
      contact: 'Contact',
      certTitle: 'Certifications et reconnaissances',
      certs: [
        ['FINMA', 'Intermédiaire d\'assurance autorisé'],
        ['AFA', 'Certifié, examen renouvelé en 2023'],
        ['Cicero & Registre italien', 'Membre Cicero n° 23335 & inscription au registre des agents d\'assurance italiens (ex-ISVAP)'],
      ],
      stages: [['Expérience', 'Une trentaine d\'années dans le secteur de l\'assurance', 'L\'expérience professionnelle de Christian Vitali dans le secteur de l\'assurance constitue la base de l\'activité de MV Consulenze.'], ['Parcours', 'Expérience auprès de la Bâloise Assurances', 'Au cours de son parcours professionnel, il a également acquis de l\'expérience auprès de la Bâloise Assurances, avant de se lancer dans une activité indépendante.'], ['Indépendance', 'La naissance de l\'activité indépendante', 'De ce parcours est né un conseil indépendant destiné aussi bien aux particuliers qu\'aux entreprises.'], ['Aujourd\'hui', 'Actifs en Suisse et sur des besoins internationaux', 'L\'activité s\'est développée en Suisse et comprend également l\'accompagnement d\'entreprises ayant des besoins internationaux.']],
    },
    contacts: { eyebrow: 'Contact', title: 'Contact.', lead: 'Pour toute information sur les services d\'assurance ou les crédits hypothécaires, vous pouvez contacter directement MV Consulenze par téléphone ou par e-mail.', directEyebrow: 'Écrivez-nous ou appelez-nous', directTitle: 'Parlons de votre situation.', directLead: 'Pour toute information sur les assurances ou les crédits hypothécaires, contactez-nous directement : nous vous répondrons dans les meilleurs délais.', phoneLabel: 'Téléphone', emailLabel: 'E-mail', addressLabel: 'Adresse', callCta: 'Appeler', emailCta: 'Envoyer un e-mail', mapCta: 'Ouvrir la carte', officeAlt: 'Bureau de MV Consulenze' },
    footer: { intro: 'Courtage en assurances et crédits hypothécaires pour particuliers et entreprises.', nav: 'Navigation', rights: 'Tous droits réservés.', privacy: 'Protection des données', cookies: 'Politique en matière de cookies', legalInfo: 'Informations légales', clientInfo: 'Informations aux clients', finmaCompany: 'MV Consulenze Assicurative Sagl, autorisation FINMA n° 31375.', finmaManager: 'Christian Vitali, gérant, autorisation FINMA n° 23989' },
    legal: { finmaLabel: 'Surveillance FINMA', finmaText: 'MV Consulenze Assicurative Sagl est soumise à la surveillance de l\'Autorité fédérale de surveillance des marchés financiers (FINMA).' },
  },
  en: {
    nav: { home: 'Home', services: 'Services', insurance: 'Insurance services', mortgages: 'Mortgages', about: 'About us', contacts: 'Contact', menuOpen: 'Open menu', menuClose: 'Close menu', language: 'Language' },
    home: {
      heroEyebrow: 'FINMA authorised', heroTitle: 'Insurance broker and mortgage advisory', heroMeta: ['Insurance broker', 'Mortgages', 'FINMA authorised'], heroAlt: 'Lugano at sunset', introAlt: 'View of Lugano at sunset',
      introEyebrow: 'MV Consulenze', introTitle: 'Protecting what matters. Creating value for tomorrow.',
      introP1: 'MV Consulenze provides insurance brokerage services to private clients and companies and also supports clients in evaluating mortgage financing for property.',
      introP2: 'Our work begins with an analysis of the client\'s situation and the alternatives available on the market. Mortgage advisory is provided through SwissFEX, with access to several financial institutions active in Switzerland.',
      discover: 'Discover who we are', numbersEyebrow: 'Our numbers', numbersTitle: 'Experience, relationships and presence in the Swiss market.', numbersBody: 'Three elements that describe the path and way of working of MV Consulenze.',
      years: 'years of experience in insurance', partners: 'insurance and financial partners', clients: 'clients', slogan: 'Protecting what matters. Creating value for tomorrow.',
      servicesEyebrow: 'Services', servicesTitle: 'Our areas of activity.', insurance: 'Insurance', insuranceSub: 'Private clients and companies', mortgages: 'Mortgages', mortgagesSub: 'Real estate', discoverService: 'Discover the service',
      approachEyebrow: 'Our approach', approachTitle: 'Advisory principles.', partnerTitle: 'Partners', partnersHeading: 'Our Partners', insights: 'Insights',
      ctaEyebrow: 'Contact', ctaTitle: 'For information and enquiries.', cta: 'Contact us',
      philosophy: [['Independence', 'We assess available solutions without being limited to a single insurance or financial provider.'], ['Personal advice', 'The relationship remains direct, with close attention to the specific situation of private and corporate clients.'], ['Transparency', 'Cover, conditions and alternatives are presented in clear and understandable language.'], ['Corporate expertise', 'We also support companies with complex needs involving employees, liability, pensions and risk.'], ['Market access', 'For mortgages we work through SwissFEX and a network of institutions active in Switzerland.'], ['Experience', 'Around thirty years of professional experience in insurance underpin the business.']],
    },
    services: { eyebrow: 'Insurance services', title: 'Cover for private clients and companies.', sectionEyebrow: 'Insurance', choose: 'Choose your area of interest.', private: 'Private clients', business: 'Companies', privateTitle: 'Cover for private clients', businessTitle: 'Cover for companies' },
    mortgages: { eyebrow: 'Mortgages', title: 'Property financing for private clients and companies.', lead: 'MV Consulenze supports clients in evaluating mortgage solutions through SwissFEX and a network of institutions active on the Swiss market.', partner: 'Partner', market: 'Swiss market', compare: 'Multiple institutions, one application.', body: 'The SwissFEX platform enables comparison of solutions proposed by banks and other lenders active in Switzerland. MV Consulenze supports clients in preparing the application and understanding the different proposals.', operations: 'Transactions', operationsTitle: 'Purchase, renewal and refinancing.', operationsBody: 'Advice may cover new property purchases, renewals of existing mortgages and the evaluation of new conditions for private or corporate property.', contact: 'Contact us', disclaimerLabel: 'Legal disclaimer', disclaimer: 'Disclaimer: The information provided on this page is for informational purposes only. MV Consulenze Assicurative Sagl does not provide legal or tax advice. Clients are encouraged to consult qualified professionals for specific assessments of their situation. Financing conditions are subject to approval by partner financial institutions.' },
    about: {
      eyebrow: 'About us', title: 'A professional path built in the insurance sector.', introEyebrow: 'MV Consulenze', introTitle: 'From professional experience to an independent business.', introBody: 'MV Consulenze Assicurative Sagl is based in the Lugano area and operates in insurance brokerage and mortgage advisory. The company serves private clients and businesses, with particular experience in corporate insurance needs.', founder: 'Founder', role: 'Founder · MV Consulenze',
      bio1: 'With more than thirty years in the insurance and financial sector, Christian Vitali has built a career founded on solid technical expertise and senior roles in Italy and Switzerland. His career began in Como, where he led the Cattolica Assicurazioni agency as General Agent, after his formative years as a sales consultant for Unipol Assicurazioni. After moving to Ticino, he joined Baloise Insurance in Lugano, quickly standing out in a team of 900 professionals and consistently ranking among the top 50 advisers in Switzerland – a result achieved thanks to certified specialist qualifications such as Fund Expert and Mortgage Expert.',
      bio2: 'After further experience as a client adviser at Valfinas SA in Bellinzona, in 2016 he took the entrepreneurial step of founding MV Consulenze Assicurative Sagl. Today, as a FINMA-authorised insurance intermediary, AFA certified with his exam renewed in 2023 at the Istituto Bancario Villa Negroni, a Cicero member and registered in the Italian Register of General Agents, Christian Vitali combines this extensive traditional expertise with a modern, digital approach, offering clients tailored, practical and innovation-oriented insurance and mortgage advice.',
      contact: 'Contact',
      certTitle: 'Certifications and credentials',
      certs: [
        ['FINMA', 'Authorised insurance intermediary'],
        ['AFA', 'Certified, exam renewed in 2023'],
        ['Cicero & Italian Register', 'Cicero member no. 23335 & registered in the Italian Register of Insurance Agents (formerly ISVAP)'],
      ],
      stages: [['Experience', 'Around thirty years in insurance', 'Christian Vitali\'s professional experience in insurance is the foundation of MV Consulenze.'], ['Career', 'Experience at Baloise', 'During his professional career he also gained experience at Baloise before starting his independent activity.'], ['Independence', 'The beginning of independent advisory', 'This professional path led to an independent advisory business serving private and corporate clients.'], ['Today', 'Active in Switzerland and on international needs', 'The business has developed across Switzerland and also supports companies with international insurance needs.']],
    },
    contacts: { eyebrow: 'Contact', title: 'Contact.', lead: 'For information about insurance services or mortgages, you can contact MV Consulenze directly by phone or email.', directEyebrow: 'Write or call us', directTitle: 'Let\'s talk about your situation.', directLead: 'For information about insurance or mortgages, contact us directly – we will get back to you as soon as possible.', phoneLabel: 'Phone', emailLabel: 'Email', addressLabel: 'Address', callCta: 'Call now', emailCta: 'Send an email', mapCta: 'Open map', officeAlt: 'MV Consulenze office' },
    footer: { intro: 'Insurance brokerage and mortgage advisory for private clients and companies.', nav: 'Navigation', rights: 'All rights reserved.', privacy: 'Privacy', cookies: 'Cookie Policy', legalInfo: 'Legal Information', clientInfo: 'Client Information', finmaCompany: 'MV Consulenze Assicurative Sagl, FINMA authorisation no. 31375.', finmaManager: 'Christian Vitali, Managing Director, FINMA no. 23989' },
    legal: { finmaLabel: 'FINMA supervision', finmaText: 'MV Consulenze Assicurative Sagl is subject to supervision by the Swiss Financial Market Supervisory Authority (FINMA).' },
  },
} as const;

export function localeCopy(locale: Locale) { return copy[locale]; }
