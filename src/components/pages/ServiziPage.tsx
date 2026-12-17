import { useEffect, useMemo, useState, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Building2, UserRound, ArrowRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import { getBusinessServices, getPrivateServices, localeCopy, useLocale, localizedPath } from '@/lib/locale';

type Mode = 'privati' | 'aziende';

export default function ServiziPage() {
  const locale = useLocale();
  const c = localeCopy(locale);
  const [searchParams, setSearchParams] = useSearchParams();
  const fromQuery = searchParams.get('tipo');
  const [mode, setMode] = useState<Mode | null>(null);
  // Read ?tipo= after hydration so the pre-rendered HTML always matches.
  useEffect(() => {
    if (fromQuery === 'aziende' || fromQuery === 'privati') setMode(fromQuery);
  }, [fromQuery]);
  const privateServices = useMemo(() => getPrivateServices(locale), [locale]);
  const businessServices = useMemo(() => getBusinessServices(locale), [locale]);
  const services = useMemo(() => mode === 'privati' ? privateServices : mode === 'aziende' ? businessServices : [], [mode, privateServices, businessServices]);
  const contactRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: contactRef, offset: ['start start', 'end start'] });
  const contactY = useTransform(scrollYProgress, [0, 1], [-12, 18]);

  const selectMode = (next: Mode) => {
    setMode(next);
    setSearchParams({ tipo: next });
    window.requestAnimationFrame(() => document.getElementById('elenco-servizi')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  return (
    <div className="min-h-screen bg-white text-[#071B3F]">
      <Header />
      <main>
        <PageHero eyebrow={c.services.eyebrow} title={c.services.title} />
        <section className="lmp-section">
          <div className="lmp-container">
            <Reveal className="max-w-4xl"><p className="lmp-eyebrow">{c.services.sectionEyebrow}</p><h2 className="lmp-section-title">{c.services.choose}</h2></Reveal>
            <div className="lmp-profile-grid">
              <Reveal className="w-full h-full">
                <button type="button" onClick={() => selectMode('privati')} className={`lmp-profile-card ${mode === 'privati' ? 'is-active' : ''}`} aria-pressed={mode === 'privati'}>
                  <UserRound className="w-10 h-10" strokeWidth={1.25} /><span>{c.services.private}</span><ArrowGlyph />
                </button>
              </Reveal>
              <Reveal delay={80} className="w-full h-full">
                <button type="button" onClick={() => selectMode('aziende')} className={`lmp-profile-card ${mode === 'aziende' ? 'is-active' : ''}`} aria-pressed={mode === 'aziende'}>
                  <Building2 className="w-10 h-10" strokeWidth={1.25} /><span>{c.services.business}</span><ArrowGlyph />
                </button>
              </Reveal>
            </div>
            {mode && (
              <div id="elenco-servizi" className="lmp-services-list scroll-mt-32">
                <Reveal><div className="lmp-services-list-head"><p className="lmp-eyebrow">{mode === 'privati' ? c.services.private : c.services.business}</p><h2>{mode === 'privati' ? c.services.privateTitle : c.services.businessTitle}</h2></div></Reveal>
                {services.map((service, index) => {
                  const Icon = service.icon;
                  return (
                    <Reveal key={service.title} delay={(index % 4) * 35}>
                      <details className="lmp-accordion-row">
                        <summary><span className="lmp-accordion-title"><Icon className="w-5 h-5" /><strong>{service.title}</strong></span><span className="lmp-accordion-plus">+</span></summary>
                        <p>{service.description}</p>
                      </details>
                    </Reveal>
                  );
                })}
              </div>
            )}
          </div>
        </section>
        <section ref={contactRef} className="lmp-contact-band">
          <motion.div className="lmp-contact-band-bg" style={reduce ? undefined : { y: contactY }} />
          <div className="lmp-contact-band-overlay opacity-[0.2]" />
          <div className="lmp-container lmp-contact-band-content">
            <Reveal><p className="lmp-eyebrow lmp-eyebrow-light">{c.home.ctaEyebrow}</p><h2 className="lmp-section-title !text-white">{c.home.ctaTitle}</h2><Link to={localizedPath(locale,'contacts')} className="lmp-outline-button mt-8">{c.home.cta} <ArrowRight className="w-4 h-4" /></Link></Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
function ArrowGlyph(){return <span className="lmp-profile-arrow" aria-hidden="true">↗</span>}
