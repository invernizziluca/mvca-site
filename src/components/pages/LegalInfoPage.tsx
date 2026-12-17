import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import { localeCopy, useLocale } from '@/lib/locale';
import { Image } from '@/components/ui/image';

export default function LegalInfoPage() {
  const locale = useLocale();
  const c = localeCopy(locale);

  const legalContent = {
    it: {
      title: 'Informazioni Legali',
      intro: 'Informazioni legali e di conformità normativa per MV Consulenze Assicurative Sagl.',
      sections: [
        {
          heading: 'Identificazione Aziendale',
          content: 'MV Consulenze Assicurative Sagl, Lugano, Ticino, Svizzera. Autorizzazione FINMA n° 31375. Gerente autorizzato: Christian Vitali, FINMA n° 23989.'
        },
        {
          heading: 'Autorizzazione FINMA',
          content: 'MV Consulenze Assicurative Sagl è autorizzata e regolamentata dall\'Autorità di vigilanza sui mercati finanziari svizzeri (FINMA). La nostra attività di brokeraggio assicurativo e consulenza ipotecaria è sottoposta a supervisione FINMA.'
        },
        {
          heading: 'Conformità Normativa',
          content: 'Operiamo in conformità alle leggi svizzere sulla protezione dei dati, alle normative sulla prevenzione del riciclaggio di denaro (AML) e alle disposizioni sulla trasparenza finanziaria. Siamo certificati AFA e iscritti all\'Albo Italiano degli Agenti Generali.'
        },
        {
          heading: 'Responsabilità Professionale',
          content: 'MV Consulenze Assicurative Sagl mantiene un\'assicurazione di responsabilità civile professionale per proteggere i clienti. Tutti i consulenti sono sottoposti a formazione continua e aggiornamento professionale.'
        },
        {
          heading: 'Reclami e Controversie',
          content: 'I clienti possono presentare reclami per email o per telefono. Le controversie non risolte possono essere sottoposte all\'Ombudsman svizzero per i servizi finanziari (Ombudsman).'
        },
        {
          heading: 'Trasparenza Tariffaria',
          content: 'Le nostre tariffe e commissioni sono comunicate in modo trasparente prima della conclusione di qualsiasi accordo di servizio. Non applichiamo costi nascosti.'
        }
      ]
    },
    en: {
      title: 'Legal Information',
      intro: 'Legal and regulatory compliance information for MV Consulenze Assicurative Sagl.',
      sections: [
        {
          heading: 'Company Identification',
          content: 'MV Consulenze Assicurative Sagl, Lugano, Ticino, Switzerland. FINMA authorization no. 31375. Authorized manager: Christian Vitali, FINMA no. 23989.'
        },
        {
          heading: 'FINMA Authorization',
          content: 'MV Consulenze Assicurative Sagl is authorized and regulated by the Swiss Financial Market Supervisory Authority (FINMA). Our insurance brokerage and mortgage advisory activities are subject to FINMA supervision.'
        },
        {
          heading: 'Regulatory Compliance',
          content: 'We operate in compliance with Swiss data protection laws, anti-money laundering (AML) regulations and financial transparency provisions. We are AFA certified and registered in the Italian Register of General Agents.'
        },
        {
          heading: 'Professional Liability',
          content: 'MV Consulenze Assicurative Sagl maintains professional liability insurance to protect clients. All consultants are subject to continuous training and professional development.'
        },
        {
          heading: 'Complaints and Disputes',
          content: 'Clients can file complaints by email or by phone. Unresolved disputes can be submitted to the Swiss Ombudsman for Financial Services (Ombudsman).'
        },
        {
          heading: 'Fee Transparency',
          content: 'Our fees and commissions are communicated transparently before concluding any service agreement. We do not apply hidden costs.'
        }
      ]
    },
    de: {
      title: 'Rechtliche Informationen',
      intro: 'Rechtliche und behördliche Compliance-Informationen für MV Consulenze Assicurative Sagl.',
      sections: [
        {
          heading: 'Unternehmensidentifikation',
          content: 'MV Consulenze Assicurative Sagl, Lugano, Tessin, Schweiz. FINMA-Bewilligung Nr. 31375. Bevollmächtigter Geschäftsführer: Christian Vitali, FINMA Nr. 23989.'
        },
        {
          heading: 'FINMA-Bewilligung',
          content: 'MV Consulenze Assicurative Sagl ist von der Schweizer Finanzmarktaufsichtsbehörde (FINMA) bewilligt und reguliert. Unsere Versicherungsbrokerage- und Hypothekarberatungsaktivitäten unterliegen der FINMA-Aufsicht.'
        },
        {
          heading: 'Behördliche Compliance',
          content: 'Wir arbeiten in Übereinstimmung mit Schweizer Datenschutzgesetzen, Geldwäschebekämpfungsbestimmungen (AML) und Finanztransparenzbestimmungen. Wir sind AFA-zertifiziert und im italienischen Register der Generalagenten eingetragen.'
        },
        {
          heading: 'Berufshaftung',
          content: 'MV Consulenze Assicurative Sagl unterhält eine Berufshaftpflichtversicherung zum Schutz der Kunden. Alle Berater unterliegen kontinuierlicher Schulung und beruflicher Weiterentwicklung.'
        },
        {
          heading: 'Beschwerden und Streitigkeiten',
          content: 'Kunden können Beschwerden per E-Mail oder telefonisch einreichen. Ungelöste Streitigkeiten können dem Schweizer Ombudsman für Finanzdienstleistungen (Ombudsman) vorgelegt werden.'
        },
        {
          heading: 'Gebührentransparenz',
          content: 'Unsere Gebühren und Provisionen werden vor Abschluss einer Dienstleistungsvereinbarung transparent mitgeteilt. Wir berechnen keine versteckten Kosten.'
        }
      ]
    },
    fr: {
      title: 'Informations légales',
      intro: 'Informations légales et de conformité réglementaire concernant MV Consulenze Assicurative Sagl.',
      sections: [
        {
          heading: 'Identification de l\'entreprise',
          content: 'MV Consulenze Assicurative Sagl, Lugano, Tessin, Suisse. Autorisation FINMA n° 31375. Gérant autorisé : Christian Vitali, FINMA n° 23989.'
        },
        {
          heading: 'Autorisation FINMA',
          content: 'MV Consulenze Assicurative Sagl est autorisée et réglementée par l\'Autorité fédérale de surveillance des marchés financiers (FINMA). Nos activités de courtage en assurances et de conseil hypothécaire sont soumises à la surveillance de la FINMA.'
        },
        {
          heading: 'Conformité réglementaire',
          content: 'Nous exerçons conformément aux lois suisses sur la protection des données, aux dispositions relatives à la lutte contre le blanchiment d\'argent (LBA) et aux règles de transparence financière. Nous sommes certifiés AFA et inscrits au registre italien des Agents généraux.'
        },
        {
          heading: 'Responsabilité professionnelle',
          content: 'MV Consulenze Assicurative Sagl dispose d\'une assurance responsabilité civile professionnelle pour protéger ses clients. Tous les conseillers suivent une formation continue et un perfectionnement professionnel.'
        },
        {
          heading: 'Réclamations et litiges',
          content: 'Les clients peuvent déposer une réclamation par e-mail ou par téléphone. Les litiges non résolus peuvent être soumis à l\'Ombudsman suisse des services financiers (Ombudsman).'
        },
        {
          heading: 'Transparence tarifaire',
          content: 'Nos tarifs et commissions sont communiqués de manière transparente avant la conclusion de tout accord de service. Nous n\'appliquons aucun coût caché.'
        }
      ]
    }
  };

  const content = legalContent[locale];

  return (
    <div className="min-h-screen bg-white text-foreground">
      <Header />
      <main>
        <PageHero eyebrow={c.footer.legalInfo} title={content.title} text={content.intro} />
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
            <Reveal delay={300} className="mt-12 p-6 bg-muted rounded-lg border border-border">
              <div className="flex items-start gap-4">
                <div className="w-20 h-20 shrink-0">
                  <Image src="/finma-logo-white-source.png" alt="FINMA" className="w-full h-full" />
                </div>
                <div>
                  <p className="text-sm font-heading font-bold mb-2">{c.legal.finmaLabel}</p>
                  <p className="text-sm text-muted-foreground">{c.legal.finmaText}</p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
