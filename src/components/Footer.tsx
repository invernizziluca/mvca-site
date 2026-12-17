import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { company } from '@/lib/siteContent';
import { localizedPath, localeCopy, useLocale } from '@/lib/locale';

export default function Footer() {
  const locale = useLocale();
  const c = localeCopy(locale);
  return (
    <footer className="lmp-footer">
      <div className="lmp-container">
        <div className="lmp-footer-main">
          <div className="lmp-footer-brand">
            <Link to={localizedPath(locale,'home')} aria-label="MV Consulenze - Home" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <Image src="/mv-consulenze-logo.png" alt="MV Consulenze" className="lmp-footer-logo" />
            </Link>
            <p>{c.footer.intro}</p>
          </div>
          <div>
            <p className="lmp-footer-label">{c.footer.nav}</p>
            <nav className="lmp-footer-links">
              <Link to={localizedPath(locale,'services')}>{c.nav.services}</Link>
              <Link to={localizedPath(locale,'mortgages')}>{c.nav.mortgages}</Link>
              <Link to={localizedPath(locale,'about')}>{c.nav.about}</Link>
              <Link to={localizedPath(locale,'contacts')}>{c.nav.contacts}</Link>
            </nav>
          </div>
          <div>
            <p className="lmp-footer-label">MV Consulenze</p>
            <div className="lmp-footer-links">
              <a href={company.mapHref} target="_blank" rel="noreferrer" className="flex gap-2"><MapPin className="w-4 h-4 mt-0.5 shrink-0"/><span>{company.addressLine1}<br/>{company.addressLine2}</span></a>
              <a href={company.phoneHref} className="flex items-center gap-2"><Phone className="w-4 h-4"/>{company.phone}</a>
              <a href={company.emailHref} className="flex items-center gap-2"><Mail className="w-4 h-4"/>{company.email}</a>
              <div className="lmp-finma-wrap">
                <div className="lmp-finma-logo-wrap" aria-label="FINMA">
                  <Image src="/finma-logo-white-source.png" alt="FINMA" className="lmp-finma-logo-white" />
                </div>
                <p className="lmp-finma-legal">
                  {c.footer.finmaCompany}<br />
                  {c.footer.finmaManager}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="lmp-footer-bottom">
          <div>
            <nav className="lmp-footer-legal" aria-label={c.footer.nav}>
              <Link to={localizedPath(locale,'privacy')}>{c.footer.privacy}</Link>
              <Link to={localizedPath(locale,'cookies')}>{c.footer.cookies}</Link>
              <Link to={localizedPath(locale,'legal-info')}>{c.footer.legalInfo}</Link>
              <Link to={localizedPath(locale,'client-info')}>{c.footer.clientInfo}</Link>
            </nav>
          </div>
          <div>
            <p>© {new Date().getFullYear()} {company.name}. {c.footer.rights}</p>
            <div><a href="https://invernizziluca.github.io/" target="_blank" rel="noreferrer">Designed by Luca Invernizzi</a></div>
          </div>
        </div>
      </div>
    </footer>
  );
}
