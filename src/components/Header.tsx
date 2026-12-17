import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { localizedPath, localeCopy, locales, routeKeyFromPath, useLocale, type Locale } from '@/lib/locale';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const locale = useLocale();
  const c = localeCopy(locale);
  const currentKey = routeKeyFromPath(location.pathname);
  const solidAtTop = currentKey === 'privacy';
  const serviceSectionActive = currentKey === 'services' || currentKey === 'mortgages';

  useEffect(() => {
    setOpen(false);
    setLangOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const switchPath = (target: Locale) => {
    const query = currentKey === 'services' ? location.search : '';
    return `${localizedPath(target, currentKey)}${query}`;
  };

  return (
    <header className={`lmp-header ${(scrolled || solidAtTop) ? 'is-scrolled' : ''}`}>
      <div className="lmp-header-shell">
        <Link
          to={localizedPath(locale, 'home')}
          aria-label="MV Consulenze - Home"
          className="lmp-brand"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <Image src="/mv-consulenze-logo.png" alt="MV Consulenze" className="lmp-brand-logo" loading="eager" />
        </Link>

        <nav className="lmp-nav" aria-label="Main navigation">
          <Link to={localizedPath(locale, 'home')} className={`lmp-nav-link ${currentKey === 'home' ? 'is-active' : ''}`}>
            {c.nav.home}
          </Link>
          <Link to={localizedPath(locale, 'about')} className={`lmp-nav-link ${currentKey === 'about' ? 'is-active' : ''}`}>
            {c.nav.about}
          </Link>

          <div
            className="lmp-services-menu"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              className={`lmp-nav-link lmp-services-trigger ${serviceSectionActive ? 'is-active' : ''}`}
              onClick={() => setServicesOpen((value) => !value)}
              aria-expanded={servicesOpen}
              aria-haspopup="menu"
            >
              {c.nav.services}
              <ChevronDown className={`lmp-services-chevron ${servicesOpen ? 'is-open' : ''}`} />
            </button>
            {servicesOpen && (
              <div className="lmp-services-dropdown" role="menu">
                <Link to={localizedPath(locale, 'services')} className={currentKey === 'services' ? 'is-active' : ''} role="menuitem">
                  <span>{c.nav.insurance}</span>
                  <span className="lmp-dropdown-arrow">↗</span>
                </Link>
                <Link to={localizedPath(locale, 'mortgages')} className={currentKey === 'mortgages' ? 'is-active' : ''} role="menuitem">
                  <span>{c.nav.mortgages}</span>
                  <span className="lmp-dropdown-arrow">↗</span>
                </Link>
              </div>
            )}
          </div>
        </nav>

        <div className="lmp-header-actions">
          <div className="lmp-language">
            <button
              type="button"
              className="lmp-language-button"
              onClick={() => setLangOpen(v => !v)}
              aria-expanded={langOpen}
              aria-label={c.nav.language}
            >
              {locale.toUpperCase()} <ChevronDown className={`w-3 h-3 ${langOpen ? 'rotate-180' : ''}`} />
            </button>
            {langOpen && (
              <div className="lmp-language-menu">
                {locales.map(lang => (
                  <Link key={lang} to={switchPath(lang)} hrefLang={lang} lang={lang} className={lang === locale ? 'is-active' : ''}>{lang.toUpperCase()}</Link>
                ))}
              </div>
            )}
          </div>

          <Link to={localizedPath(locale, 'contacts')} className={`lmp-contact-nav ${currentKey === 'contacts' ? 'is-active' : ''}`}>
            {c.nav.contacts}
          </Link>

          <button
            onClick={() => setOpen(!open)}
            className="lmp-menu-button"
            aria-label={open ? c.nav.menuClose : c.nav.menuOpen}
            aria-expanded={open}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {open && (
          <nav className="lmp-mobile-nav" aria-label="Mobile navigation">
            <Link to={localizedPath(locale, 'home')} className="lmp-mobile-link">{c.nav.home}</Link>
            <Link to={localizedPath(locale, 'about')} className="lmp-mobile-link">{c.nav.about}</Link>
            <div className="lmp-mobile-service-group">
              <button type="button" className="lmp-mobile-link lmp-mobile-service-trigger" onClick={() => setServicesOpen(v => !v)}>
                {c.nav.services}<ChevronDown className={`w-4 h-4 ${servicesOpen ? 'rotate-180' : ''}`} />
              </button>
              {servicesOpen && (
                <div className="lmp-mobile-service-submenu">
                  <Link to={localizedPath(locale, 'services')}>{c.nav.insurance}</Link>
                  <Link to={localizedPath(locale, 'mortgages')}>{c.nav.mortgages}</Link>
                </div>
              )}
            </div>
            <Link to={localizedPath(locale, 'contacts')} className="lmp-mobile-link">{c.nav.contacts}</Link>
            <div className="lmp-mobile-languages">
              {locales.map(lang => (
                <Link key={lang} to={switchPath(lang)} hrefLang={lang} lang={lang} className={lang === locale ? 'is-active' : ''}>{lang.toUpperCase()}</Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
