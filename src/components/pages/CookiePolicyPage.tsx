import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import { localeCopy, useLocale } from '@/lib/locale';

export default function CookiePolicyPage() {
  const locale = useLocale();
  const c = localeCopy(locale);

  const cookieContent = {
    it: {
      title: 'Cookie Policy',
      intro: 'Questa Cookie Policy spiega come MV Consulenze Assicurative Sagl utilizza i cookie e tecnologie simili sul nostro sito web.',
      sections: [
        {
          heading: 'Cosa sono i Cookie',
          content: 'I cookie sono piccoli file di testo memorizzati sul vostro dispositivo quando visitate il nostro sito web. Vengono utilizzati per migliorare l\'esperienza utente, ricordare le preferenze e analizzare il traffico del sito.'
        },
        {
          heading: 'Tipi di Cookie',
          content: 'Il nostro sito non utilizza cookie di analisi né cookie di marketing. Possono essere impiegati unicamente cookie tecnici strettamente necessari al funzionamento del sito. Eventuali cookie non essenziali richiederebbero il vostro consenso esplicito.'
        },
        {
          heading: 'Consenso',
          content: 'Continuando a navigare il nostro sito, acconsentite all\'uso dei cookie essenziali. Per i cookie non essenziali, il vostro consenso esplicito è obbligatorio e può essere revocato in qualsiasi momento.'
        },
        {
          heading: 'Diritti dell\'Utente',
          content: 'Avete il diritto di rifiutare i cookie non essenziali e di eliminare i cookie dal vostro dispositivo in qualsiasi momento tramite le impostazioni del vostro browser.'
        },
        {
          heading: 'Contatti',
          content: 'Per domande sulla presente Cookie Policy, contattateci per telefono o all\'indirizzo email indicato nel footer.'
        }
      ]
    },
    en: {
      title: 'Cookie Policy',
      intro: 'This Cookie Policy explains how MV Consulenze Assicurative Sagl uses cookies and similar technologies on our website.',
      sections: [
        {
          heading: 'What are Cookies',
          content: 'Cookies are small text files stored on your device when you visit our website. They are used to improve user experience, remember preferences and analyze site traffic.'
        },
        {
          heading: 'Types of Cookies',
          content: 'Our website does not use analytics or marketing cookies. Only technical cookies strictly necessary for the operation of the site may be used. Any non-essential cookies would require your explicit consent.'
        },
        {
          heading: 'Consent',
          content: 'By continuing to browse our website, you consent to the use of essential cookies. For non-essential cookies, your explicit consent is required and can be withdrawn at any time.'
        },
        {
          heading: 'User Rights',
          content: 'You have the right to refuse non-essential cookies and to delete cookies from your device at any time through your browser settings.'
        },
        {
          heading: 'Contact',
          content: 'For questions about this Cookie Policy, contact us by phone or at the email address provided in the footer.'
        }
      ]
    },
    de: {
      title: 'Cookie-Richtlinie',
      intro: 'Diese Cookie-Richtlinie erklärt, wie MV Consulenze Assicurative Sagl Cookies und ähnliche Technologien auf unserer Website verwendet.',
      sections: [
        {
          heading: 'Was sind Cookies',
          content: 'Cookies sind kleine Textdateien, die auf Ihrem Gerät gespeichert werden, wenn Sie unsere Website besuchen. Sie werden verwendet, um die Benutzererfahrung zu verbessern, Voreinstellungen zu speichern und den Website-Traffic zu analysieren.'
        },
        {
          heading: 'Arten von Cookies',
          content: 'Unsere Website verwendet keine Analyse- oder Marketing-Cookies. Es können ausschliesslich technische Cookies eingesetzt werden, die für den Betrieb der Website unbedingt erforderlich sind. Allfällige nicht wesentliche Cookies würden Ihre ausdrückliche Zustimmung erfordern.'
        },
        {
          heading: 'Zustimmung',
          content: 'Wenn Sie unsere Website weiterhin nutzen, stimmen Sie der Verwendung wesentlicher Cookies zu. Für nicht wesentliche Cookies ist Ihre ausdrückliche Zustimmung erforderlich und kann jederzeit widerrufen werden.'
        },
        {
          heading: 'Benutzerrechte',
          content: 'Sie haben das Recht, nicht wesentliche Cookies abzulehnen und Cookies jederzeit über Ihre Browser-Einstellungen von Ihrem Gerät zu löschen.'
        },
        {
          heading: 'Kontakt',
          content: 'Bei Fragen zu dieser Cookie-Richtlinie kontaktieren Sie uns telefonisch oder unter der im Footer angegebenen E-Mail-Adresse.'
        }
      ]
    },
    fr: {
      title: 'Politique en matière de cookies',
      intro: 'La présente politique explique comment MV Consulenze Assicurative Sagl utilise les cookies et technologies similaires sur notre site web.',
      sections: [
        {
          heading: 'Que sont les cookies',
          content: 'Les cookies sont de petits fichiers texte enregistrés sur votre appareil lorsque vous visitez notre site web. Ils servent à améliorer l\'expérience utilisateur, à mémoriser les préférences et à analyser le trafic du site.'
        },
        {
          heading: 'Types de cookies',
          content: 'Notre site n\'utilise ni cookies d\'analyse ni cookies de marketing. Seuls des cookies techniques strictement nécessaires au fonctionnement du site peuvent être utilisés. D\'éventuels cookies non essentiels nécessiteraient votre consentement explicite.'
        },
        {
          heading: 'Consentement',
          content: 'En poursuivant votre navigation sur notre site, vous acceptez l\'utilisation des cookies essentiels. Pour les cookies non essentiels, votre consentement explicite est obligatoire et peut être retiré à tout moment.'
        },
        {
          heading: 'Droits de l\'utilisateur',
          content: 'Vous avez le droit de refuser les cookies non essentiels et de supprimer les cookies de votre appareil à tout moment via les paramètres de votre navigateur.'
        },
        {
          heading: 'Contact',
          content: 'Pour toute question concernant la présente politique, contactez-nous par téléphone ou à l\'adresse e-mail indiquée dans le pied de page.'
        }
      ]
    }
  };

  const content = cookieContent[locale];

  return (
    <div className="min-h-screen bg-white text-foreground">
      <Header />
      <main>
        <PageHero eyebrow={c.footer.cookies} title={content.title} text={content.intro} />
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
