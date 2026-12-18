import { ArrowRight, MapPin, Phone, Mail } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Reveal from '@/components/Reveal';
import { company } from '@/lib/siteContent';
import { localeCopy, useLocale } from '@/lib/locale';
import { Image } from '@/components/ui/image';

export default function ContattiPage() {
  const locale = useLocale();
  const c = localeCopy(locale);

  const channels = [
    { icon: Phone, label: c.contacts.phoneLabel, value: company.phone, href: company.phoneHref, cta: c.contacts.callCta, external: false },
    { icon: Mail, label: c.contacts.emailLabel, value: company.email, href: company.emailHref, cta: c.contacts.emailCta, external: false },
    { icon: MapPin, label: c.contacts.addressLabel, value: `${company.addressLine1}, ${company.addressLine2}`, href: company.mapHref, cta: c.contacts.mapCta, external: true },
  ];

  return (
    <div className="min-h-screen bg-white text-[#252d3a]">
      <Header />
      <main className="lmp-contact-page">
        <section className="lmp-contact-hero">
          <div className="lmp-contact-hero-bg" aria-hidden="true" />
          <div className="lmp-contact-hero-overlay" aria-hidden="true" />
          <div className="lmp-container lmp-contact-hero-content">
            <div className="lmp-contact-hero-title-wrap mv-rise">
              <p className="lmp-eyebrow lmp-eyebrow-light">{c.contacts.eyebrow}</p>
              <h1 className="lmp-contact-company">{c.nav.contacts}</h1>
            </div>
          </div>
        </section>

        <section className="lmp-contact-details-section">
          <div className="lmp-container lmp-contact-details-grid">
            <Reveal className="lmp-contact-details-heading">
              <p className="lmp-eyebrow">MV Consulenze</p>
              <h2>{company.name}</h2>
            </Reveal>
            <Reveal delay={80} className="lmp-contact-details-list">
              <a href={company.mapHref} target="_blank" rel="noreferrer" className="lmp-contact-detail-item">
                <MapPin className="w-5 h-5" />
                <span>{company.addressLine1}<br />{company.addressLine2}</span>
              </a>
              <a href={company.phoneHref} className="lmp-contact-detail-item">
                <Phone className="w-5 h-5" />
                <span>{company.phone}</span>
              </a>
              <a href={company.emailHref} className="lmp-contact-detail-item">
                <Mail className="w-5 h-5" />
                <span>{company.email}</span>
              </a>
            </Reveal>
          </div>
        </section>

        <section className="lmp-contact-form-section">
          <div className="lmp-contact-split">
            <Reveal className="lmp-contact-form-panel">
              <div className="lmp-contact-form-copy">
                <p className="lmp-eyebrow">{c.contacts.directEyebrow}</p>
                <h2>{c.contacts.directTitle}</h2>
                <p>{c.contacts.directLead}</p>
              </div>
              <div className="lmp-contact-channels">
                {channels.map(({ icon: Icon, label, value, href, cta, external }) => (
                  <a
                    key={label}
                    href={href}
                    className="lmp-contact-channel"
                    {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  >
                    <Icon className="lmp-contact-channel-icon" strokeWidth={1.4} />
                    <span className="lmp-contact-channel-text">
                      <span className="lmp-contact-channel-label">{label}</span>
                      <span className="lmp-contact-channel-value">{value}</span>
                    </span>
                    <span className="lmp-contact-channel-cta">{cta} <ArrowRight className="w-4 h-4" /></span>
                  </a>
                ))}
              </div>
            </Reveal>
            <Reveal delay={100} className="lmp-contact-photo-panel">
              <Image src="/contact-office.webp" alt={c.contacts.officeAlt} className="lmp-contact-office-image" />
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
