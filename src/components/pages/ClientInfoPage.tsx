import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import { localeCopy, useLocale } from '@/lib/locale';

export default function ClientInfoPage() {
  const locale = useLocale();
  const c = localeCopy(locale);

  const clientContent = {
    it: {
      title: 'Informazioni ai Clienti',
      intro: 'Informazioni importanti per i clienti di MV Consulenze Assicurative Sagl.',
      sections: [
        {
          heading: 'Servizi Forniti',
          content: 'MV Consulenze Assicurative Sagl fornisce servizi di brokeraggio assicurativo per clienti privati e aziende, nonché consulenza su crediti ipotecari attraverso la piattaforma SwissFEX. I nostri servizi includono analisi delle esigenze, confronto di soluzioni e supporto nella selezione delle coperture più appropriate.'
        },
        {
          heading: 'Conflitti di Interesse',
          content: 'Come intermediario assicurativo, riceviamo commissioni dalle compagnie assicurative e dagli istituti finanziari per i servizi forniti. Tuttavia, la nostra consulenza rimane indipendente e orientata agli interessi del cliente. Comunichiamo in modo trasparente qualsiasi conflitto di interesse potenziale.'
        },
        {
          heading: 'Protezione dei Dati Personali',
          content: 'I vostri dati personali sono trattati in conformità alle leggi svizzere sulla protezione dei dati. Utilizziamo i vostri dati esclusivamente per fornire i servizi richiesti e non li condividiamo con terzi senza il vostro consenso esplicito.'
        },
        {
          heading: 'Riservatezza e Segreto Professionale',
          content: 'Manteniamo la massima riservatezza riguardo alle informazioni personali e finanziarie fornite. Il segreto professionale è garantito e protetto dalla legge svizzera.'
        },
        {
          heading: 'Documentazione e Archivi',
          content: 'Conserviamo documentazione completa di tutte le transazioni e consulenze fornite. Questi archivi sono disponibili per revisione su richiesta e sono conservati in conformità alle normative svizzere.'
        },
        {
          heading: 'Procedure di Reclamo',
          content: 'Se non siete soddisfatti dei nostri servizi, potete presentare un reclamo per email o per telefono. Esamineremo il vostro reclamo entro 30 giorni e vi comunicheremo la nostra risposta.'
        },
        {
          heading: 'Assicurazione di Responsabilità',
          content: 'MV Consulenze Assicurative Sagl mantiene un\'assicurazione di responsabilità civile professionale per proteggere i clienti in caso di errori o negligenza professionale.'
        },
        {
          heading: 'Formazione e Qualifiche',
          content: 'I nostri consulenti sono professionisti qualificati con certificazioni AFA e formazione continua nel settore assicurativo e finanziario. Manteniamo elevati standard professionali e etici.'
        }
      ]
    },
    en: {
      title: 'Client Information',
      intro: 'Important information for clients of MV Consulenze Assicurative Sagl.',
      sections: [
        {
          heading: 'Services Provided',
          content: 'MV Consulenze Assicurative Sagl provides insurance brokerage services to private clients and companies, as well as mortgage advisory through the SwissFEX platform. Our services include needs analysis, solution comparison and support in selecting the most appropriate coverage.'
        },
        {
          heading: 'Conflicts of Interest',
          content: 'As an insurance intermediary, we receive commissions from insurance companies and financial institutions for services provided. However, our advice remains independent and oriented towards the client\'s interests. We communicate transparently any potential conflicts of interest.'
        },
        {
          heading: 'Protection of Personal Data',
          content: 'Your personal data is processed in accordance with Swiss data protection laws. We use your data exclusively to provide the requested services and do not share it with third parties without your explicit consent.'
        },
        {
          heading: 'Confidentiality and Professional Secrecy',
          content: 'We maintain the highest level of confidentiality regarding personal and financial information provided. Professional secrecy is guaranteed and protected by Swiss law.'
        },
        {
          heading: 'Documentation and Records',
          content: 'We maintain complete documentation of all transactions and advice provided. These records are available for review upon request and are retained in accordance with Swiss regulations.'
        },
        {
          heading: 'Complaint Procedures',
          content: 'If you are not satisfied with our services, you can file a complaint by email or by phone. We will review your complaint within 30 days and communicate our response to you.'
        },
        {
          heading: 'Liability Insurance',
          content: 'MV Consulenze Assicurative Sagl maintains professional liability insurance to protect clients in case of errors or professional negligence.'
        },
        {
          heading: 'Training and Qualifications',
          content: 'Our consultants are qualified professionals with AFA certifications and continuous training in the insurance and financial sector. We maintain high professional and ethical standards.'
        }
      ]
    },
    de: {
      title: 'Kundeninformationen',
      intro: 'Wichtige Informationen für Kunden von MV Consulenze Assicurative Sagl.',
      sections: [
        {
          heading: 'Erbrachte Dienstleistungen',
          content: 'MV Consulenze Assicurative Sagl erbringt Versicherungsbrokerage-Dienstleistungen für Privatkunden und Unternehmen sowie Hypothekarberatung über die SwissFEX-Plattform. Unsere Dienstleistungen umfassen Bedarfsanalyse, Lösungsvergleich und Unterstützung bei der Auswahl der am besten geeigneten Deckung.'
        },
        {
          heading: 'Interessenskonflikte',
          content: 'Als Versicherungsmakler erhalten wir Provisionen von Versicherungsunternehmen und Finanzinstituten für erbrachte Dienstleistungen. Unsere Beratung bleibt jedoch unabhängig und orientiert sich an den Interessen des Kunden. Wir kommunizieren transparent alle potenziellen Interessenskonflikte.'
        },
        {
          heading: 'Schutz personenbezogener Daten',
          content: 'Ihre personenbezogenen Daten werden in Übereinstimmung mit Schweizer Datenschutzgesetzen verarbeitet. Wir verwenden Ihre Daten ausschliesslich zur Erbringung der angeforderten Dienstleistungen und geben sie nicht ohne Ihre ausdrückliche Zustimmung an Dritte weiter.'
        },
        {
          heading: 'Vertraulichkeit und Berufsgeheimnis',
          content: 'Wir wahren höchste Vertraulichkeit bezüglich der bereitgestellten persönlichen und finanziellen Informationen. Das Berufsgeheimnis ist garantiert und durch Schweizer Recht geschützt.'
        },
        {
          heading: 'Dokumentation und Unterlagen',
          content: 'Wir führen vollständige Dokumentation aller durchgeführten Transaktionen und erbrachten Beratungen. Diese Unterlagen sind auf Anfrage zur Überprüfung verfügbar und werden in Übereinstimmung mit Schweizer Vorschriften aufbewahrt.'
        },
        {
          heading: 'Beschwerdeverfahren',
          content: 'Wenn Sie mit unseren Dienstleistungen nicht zufrieden sind, können Sie per E-Mail oder telefonisch eine Beschwerde einreichen. Wir werden Ihre Beschwerde innerhalb von 30 Tagen überprüfen und Ihnen unsere Antwort mitteilen.'
        },
        {
          heading: 'Haftpflichtversicherung',
          content: 'MV Consulenze Assicurative Sagl unterhält eine Berufshaftpflichtversicherung zum Schutz der Kunden im Falle von Fehlern oder beruflicher Fahrlässigkeit.'
        },
        {
          heading: 'Schulung und Qualifikationen',
          content: 'Unsere Berater sind qualifizierte Fachleute mit AFA-Zertifizierungen und kontinuierlicher Schulung im Versicherungs- und Finanzsektor. Wir halten hohe berufliche und ethische Standards ein.'
        }
      ]
    },
    fr: {
      title: 'Informations aux clients',
      intro: 'Informations importantes pour les clients de MV Consulenze Assicurative Sagl.',
      sections: [
        {
          heading: 'Services fournis',
          content: 'MV Consulenze Assicurative Sagl fournit des services de courtage en assurances aux particuliers et aux entreprises, ainsi que du conseil en crédits hypothécaires via la plateforme SwissFEX. Nos services comprennent l\'analyse des besoins, la comparaison des solutions et l\'accompagnement dans le choix des couvertures les plus appropriées.'
        },
        {
          heading: 'Conflits d\'intérêts',
          content: 'En tant qu\'intermédiaire d\'assurance, nous percevons des commissions des compagnies d\'assurance et des établissements financiers pour les services fournis. Notre conseil reste néanmoins indépendant et orienté vers les intérêts du client. Nous communiquons de manière transparente tout conflit d\'intérêts potentiel.'
        },
        {
          heading: 'Protection des données personnelles',
          content: 'Vos données personnelles sont traitées conformément aux lois suisses sur la protection des données. Nous utilisons vos données exclusivement pour fournir les services demandés et ne les transmettons pas à des tiers sans votre consentement explicite.'
        },
        {
          heading: 'Confidentialité et secret professionnel',
          content: 'Nous garantissons la plus grande confidentialité concernant les informations personnelles et financières qui nous sont transmises. Le secret professionnel est garanti et protégé par le droit suisse.'
        },
        {
          heading: 'Documentation et archives',
          content: 'Nous conservons une documentation complète de toutes les transactions et de tous les conseils fournis. Ces archives peuvent être consultées sur demande et sont conservées conformément à la réglementation suisse.'
        },
        {
          heading: 'Procédure de réclamation',
          content: 'Si vous n\'êtes pas satisfait de nos services, vous pouvez déposer une réclamation par e-mail ou par téléphone. Nous examinerons votre réclamation dans un délai de 30 jours et vous communiquerons notre réponse.'
        },
        {
          heading: 'Assurance responsabilité civile',
          content: 'MV Consulenze Assicurative Sagl dispose d\'une assurance responsabilité civile professionnelle pour protéger ses clients en cas d\'erreur ou de négligence professionnelle.'
        },
        {
          heading: 'Formation et qualifications',
          content: 'Nos conseillers sont des professionnels qualifiés titulaires de certifications AFA et suivent une formation continue dans le secteur de l\'assurance et de la finance. Nous maintenons des standards professionnels et éthiques élevés.'
        }
      ]
    }
  };

  const content = clientContent[locale];

  return (
    <div className="min-h-screen bg-white text-foreground">
      <Header />
      <main>
        <PageHero eyebrow={c.footer.clientInfo} title={content.title} text={content.intro} />
        <section className="lmp-section">
          <div className="lmp-container max-w-4xl">
            {content.sections.map((section, idx) => (
              <Reveal key={idx} delay={idx * 50}>
                <div className="mb-8">
                  <h2 className="text-xl font-heading font-bold mb-3">{section.heading}</h2>
                  <p className="lmp-body-copy">{section.content}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
