import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import { localeCopy, useLocale } from '@/lib/locale';

export default function PrivacyPage() {
  const locale = useLocale();
  const c = localeCopy(locale);

  const privacyContent = {
    it: {
      title: 'Privacy Policy',
      intro: 'La presente Privacy Policy descrive come MV Consulenze Assicurative Sagl raccoglie, utilizza e protegge i dati personali.',
      sections: [
        {
          heading: 'Titolare del Trattamento',
          content: 'MV Consulenze Assicurative Sagl, autorizzata FINMA n° 31375, con sede a Lugano, Ticino, Svizzera.'
        },
        {
          heading: 'Dati Raccolti',
          content: 'Raccogliamo dati personali come nome, email, telefono e il contenuto dei messaggi che ci inviate per email o ci comunicate per telefono. Questi dati vengono utilizzati esclusivamente per rispondere alle vostre richieste e fornire i servizi richiesti.'
        },
        {
          heading: 'Base Legale',
          content: 'Il trattamento dei dati è basato sul vostro consenso, espresso nel momento in cui ci contattate, e sulla necessità di eseguire il contratto di servizio.'
        },
        {
          heading: 'Diritti dell\'Interessato',
          content: 'Avete il diritto di accedere, rettificare, cancellare o limitare il trattamento dei vostri dati personali. Per esercitare questi diritti, contattateci all\'indirizzo email fornito nel footer.'
        },
        {
          heading: 'Sicurezza dei Dati',
          content: 'Implementiamo misure di sicurezza appropriate per proteggere i vostri dati personali da accesso non autorizzato, alterazione o distruzione.'
        },
        {
          heading: 'Contatti',
          content: 'Per domande sulla presente Privacy Policy, contattateci per telefono o all\'indirizzo email indicato nel footer.'
        }
      ]
    },
    en: {
      title: 'Privacy Policy',
      intro: 'This Privacy Policy describes how MV Consulenze Assicurative Sagl collects, uses and protects personal data.',
      sections: [
        {
          heading: 'Data Controller',
          content: 'MV Consulenze Assicurative Sagl, FINMA authorized no. 31375, based in Lugano, Ticino, Switzerland.'
        },
        {
          heading: 'Data Collected',
          content: 'We collect personal data such as name, email, phone and the content of messages you send us by email or share with us by phone. This data is used exclusively to respond to your requests and provide the requested services.'
        },
        {
          heading: 'Legal Basis',
          content: 'Data processing is based on your consent, given when you contact us, and on the necessity to perform the service contract.'
        },
        {
          heading: 'Data Subject Rights',
          content: 'You have the right to access, rectify, delete or limit the processing of your personal data. To exercise these rights, contact us at the email address provided in the footer.'
        },
        {
          heading: 'Data Security',
          content: 'We implement appropriate security measures to protect your personal data from unauthorized access, alteration or destruction.'
        },
        {
          heading: 'Contact',
          content: 'For questions about this Privacy Policy, contact us by phone or at the email address provided in the footer.'
        }
      ]
    },
    de: {
      title: 'Datenschutzrichtlinie',
      intro: 'Diese Datenschutzrichtlinie beschreibt, wie MV Consulenze Assicurative Sagl personenbezogene Daten erfasst, nutzt und schützt.',
      sections: [
        {
          heading: 'Verantwortlicher für die Datenverarbeitung',
          content: 'MV Consulenze Assicurative Sagl, FINMA-bewilligt Nr. 31375, mit Sitz in Lugano, Tessin, Schweiz.'
        },
        {
          heading: 'Erfasste Daten',
          content: 'Wir erfassen personenbezogene Daten wie Name, E-Mail, Telefon sowie den Inhalt von Nachrichten, die Sie uns per E-Mail senden oder telefonisch mitteilen. Diese Daten werden ausschliesslich zur Beantwortung Ihrer Anfragen und zur Erbringung der angeforderten Dienstleistungen verwendet.'
        },
        {
          heading: 'Rechtsgrundlage',
          content: 'Die Datenverarbeitung basiert auf Ihrer Einwilligung, die Sie mit Ihrer Kontaktaufnahme erteilen, und auf der Notwendigkeit, den Dienstleistungsvertrag zu erfüllen.'
        },
        {
          heading: 'Rechte der betroffenen Person',
          content: 'Sie haben das Recht, auf Ihre personenbezogenen Daten zuzugreifen, diese zu berichtigen, zu löschen oder deren Verarbeitung einzuschränken. Um diese Rechte auszuüben, kontaktieren Sie uns unter der im Footer angegebenen E-Mail-Adresse.'
        },
        {
          heading: 'Datensicherheit',
          content: 'Wir setzen angemessene Sicherheitsmassnahmen um, um Ihre personenbezogenen Daten vor unbefugtem Zugriff, Änderung oder Zerstörung zu schützen.'
        },
        {
          heading: 'Kontakt',
          content: 'Bei Fragen zu dieser Datenschutzrichtlinie kontaktieren Sie uns telefonisch oder unter der im Footer angegebenen E-Mail-Adresse.'
        }
      ]
    },
    fr: {
      title: 'Politique de confidentialité',
      intro: 'La présente politique de confidentialité décrit comment MV Consulenze Assicurative Sagl collecte, utilise et protège les données personnelles.',
      sections: [
        {
          heading: 'Responsable du traitement',
          content: 'MV Consulenze Assicurative Sagl, autorisée par la FINMA sous le n° 31375, dont le siège est à Lugano, Tessin, Suisse.'
        },
        {
          heading: 'Données collectées',
          content: 'Nous collectons des données personnelles telles que le nom, l\'adresse e-mail, le numéro de téléphone et le contenu des messages que vous nous envoyez par e-mail ou nous communiquez par téléphone. Ces données sont utilisées exclusivement pour répondre à vos demandes et fournir les services demandés.'
        },
        {
          heading: 'Base légale',
          content: 'Le traitement des données repose sur votre consentement, donné lorsque vous nous contactez, et sur la nécessité d\'exécuter le contrat de service.'
        },
        {
          heading: 'Droits de la personne concernée',
          content: 'Vous avez le droit d\'accéder à vos données personnelles, de les rectifier, de les effacer ou d\'en limiter le traitement. Pour exercer ces droits, contactez-nous à l\'adresse e-mail indiquée dans le pied de page.'
        },
        {
          heading: 'Sécurité des données',
          content: 'Nous mettons en œuvre des mesures de sécurité appropriées pour protéger vos données personnelles contre tout accès non autorisé, toute modification ou toute destruction.'
        },
        {
          heading: 'Contact',
          content: 'Pour toute question concernant la présente politique de confidentialité, contactez-nous par téléphone ou à l\'adresse e-mail indiquée dans le pied de page.'
        }
      ]
    }
  };

  const content = privacyContent[locale];

  return (
    <div className="min-h-screen bg-white text-foreground">
      <Header />
      <main>
        <PageHero eyebrow={c.footer.privacy} title={content.title} text={content.intro} />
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
