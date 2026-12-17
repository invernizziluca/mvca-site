import {
  Car,
  Bike,
  House,
  Users,
  HeartPulse,
  ShieldCheck,
  Scale,
  BriefcaseBusiness,
  Sailboat,
  Plane,
  PawPrint,
  Factory,
  Truck,
  Flame,
  Landmark,
  Laptop,
  PiggyBank,
  ClipboardCheck,
  type LucideIcon,
} from 'lucide-react';

export const company = {
  name: 'MV Consulenze Assicurative Sagl',
  shortName: 'MV Consulenze',
  tagline: 'Brokeraggio assicurativo e crediti ipotecari',
  phone: '+41 91 940 29 29',
  phoneHref: 'tel:+41919402929',
  email: 'cvitali@mvca.ch',
  emailHref: 'mailto:cvitali@mvca.ch',
  addressLine1: 'Via La Stampa 25',
  addressLine2: '6965 Cadro, Lugano',
  mapHref: 'https://www.google.com/maps/search/?api=1&query=Via+La+Stampa+25+6965+Cadro+Lugano',
  manager: 'Christian Vitali',
};

export type ServiceItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const privateServices: ServiceItem[] = [
  { title: 'Veicoli', description: 'Responsabilità civile, casco e coperture complementari per automobili, moto e scooter.', icon: Car },
  { title: 'Economia domestica', description: 'Coperture per mobilia, beni personali e danni connessi all’abitazione.', icon: House },
  { title: 'Responsabilità civile privata', description: 'Copertura delle conseguenze finanziarie derivanti da danni causati a terzi.', icon: Users },
  { title: 'Malattia', description: 'Valutazione delle assicurazioni di base e complementari in funzione della situazione personale.', icon: HeartPulse },
  { title: 'Infortuni', description: 'Coperture individuali contro le conseguenze economiche di un infortunio.', icon: ShieldCheck },
  { title: 'Vita e previdenza', description: 'Soluzioni di protezione, previdenza e pianificazione finanziaria personale.', icon: PiggyBank },
  { title: 'Protezione giuridica', description: 'Tutela legale per controversie nella vita privata e nella circolazione.', icon: Scale },
  { title: 'Viaggi', description: 'Coperture per annullamento, assistenza e imprevisti durante i viaggi.', icon: Plane },
  { title: 'Natanti', description: 'Responsabilità civile e coperture per imbarcazioni e rischi legati alla navigazione.', icon: Sailboat },
  { title: 'Animali domestici', description: 'Soluzioni assicurative dedicate alle spese veterinarie e alla protezione degli animali domestici.', icon: PawPrint },
];

export const businessServices: ServiceItem[] = [
  { title: 'Responsabilità civile aziendale', description: 'Coperture per i rischi di responsabilità connessi all’attività dell’impresa.', icon: Factory },
  { title: 'Veicoli e flotte aziendali', description: 'Gestione assicurativa di veicoli singoli e flotte utilizzate nell’attività professionale.', icon: Car },
  { title: 'Beni, stabili e inventario', description: 'Coperture per stabili, merci, macchinari, inventario e altri valori aziendali.', icon: Flame },
  { title: 'Trasporti', description: 'Coperture per merci e rischi connessi al trasporto e alla movimentazione dei beni.', icon: Truck },
  { title: 'Assicurazioni sociali', description: 'Supporto nella gestione delle coperture obbligatorie e complementari legate ai dipendenti.', icon: Users },
  { title: 'LPP e previdenza professionale', description: 'Analisi e gestione delle soluzioni di previdenza professionale per aziende e collaboratori.', icon: PiggyBank },
  { title: 'Protezione giuridica', description: 'Tutela legale per controversie connesse all’attività professionale e imprenditoriale.', icon: Scale },
  { title: 'Cyber Risk', description: 'Coperture per incidenti informatici e conseguenze economiche legate ai rischi digitali.', icon: Laptop },
  { title: 'Cauzioni e crediti', description: 'Soluzioni relative a garanzie contrattuali, cauzioni e protezione del credito.', icon: Landmark },
  { title: 'Costruzioni', description: 'Coperture per cantieri, lavori di costruzione e rischi collegati ai progetti immobiliari.', icon: House },
  { title: 'Risk Management', description: 'Analisi dei principali rischi aziendali e della struttura delle coperture esistenti.', icon: ClipboardCheck },
  { title: 'Analisi del portafoglio assicurativo', description: 'Valutazione di coperture, prestazioni, costi e possibili sovrapposizioni o lacune.', icon: BriefcaseBusiness },
];

export type PartnerItem = { name: string; logo?: string };

export const partners: PartnerItem[] = [
  { name: 'Allianz', logo: '/partners/allianz.png' },
  { name: 'Assura', logo: '/partners/assura.webp' },
  { name: 'Visana', logo: '/partners/visana.webp' },
  { name: 'AXA', logo: '/partners/axa.png' },
  { name: 'BancaStato', logo: '/partners/bancastato.webp' },
  { name: 'Basilese', logo: '/partners/basilese.webp' },
  { name: 'Chubb', logo: '/partners/chubb.webp' },
  { name: 'CSS', logo: '/partners/css.png' },
  { name: 'Euler Hermes', logo: '/partners/euler-hermes.jpg' },
  { name: 'Groupe Mutuel', logo: '/partners/groupe-mutuel.webp' },
  { name: 'Generali', logo: '/partners/generali-new.png' },
  { name: 'Automate', logo: '/partners/automate.png' },
  { name: 'Hotela', logo: '/partners/hotela.svg' },
  { name: 'HDI', logo: '/partners/hdi.svg' },
  { name: 'Helsana', logo: '/partners/helsana.svg' },
  { name: 'Helvetia', logo: '/partners/helvetia.svg' },
  { name: 'La Mobiliare', logo: '/partners/la-mobiliare.svg' },
  { name: 'PAX', logo: '/partners/pax.svg' },
  { name: 'SwissFEX', logo: '/partners/swissfex.svg' },
  { name: 'Suva', logo: '/partners/suva.svg' },
  { name: 'Swiss Life', logo: '/partners/swiss-life.svg' },
  { name: 'Vaudoise', logo: '/partners/vaudoise.svg' },
  { name: 'Zurich', logo: '/partners/zurich.svg' },
  { name: 'UBS', logo: '/partners/ubs.svg' },
];

export const financingPoints = [
  'Analisi della situazione finanziaria e del progetto immobiliare',
  'Confronto di soluzioni di credito ipotecario attraverso la piattaforma SwissFEX',
  'Accesso a una rete di banche e finanziatori attivi sul mercato svizzero',
  'Supporto nella lettura delle proposte e nella scelta della struttura di finanziamento',
  'Accompagnamento per nuove operazioni, rinnovi e rinegoziazioni',
];
