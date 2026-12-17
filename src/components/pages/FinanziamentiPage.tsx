import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import { Image } from '@/components/ui/image';
import { getFinancingPoints, localizedPath, localeCopy, useLocale } from '@/lib/locale';

export default function FinanziamentiPage() {
  const locale = useLocale();
  const c = localeCopy(locale);
  const points = getFinancingPoints(locale);
  const contactRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: contactRef, offset: ['start start', 'end start'] });
  const contactY = useTransform(scrollYProgress, [0, 1], [-12, 18]);
  
  return (
    <div className="min-h-screen bg-white text-[#071B3F]">
      <Header />
      <main>
        <PageHero eyebrow={c.mortgages.eyebrow} title={c.mortgages.title} text={c.mortgages.lead} />
        <section className="lmp-section">
          <div className="lmp-container lmp-intro-grid">
            <Reveal><div className="lmp-swissfex-panel"><p className="lmp-eyebrow">{c.mortgages.partner}</p><Image src="/partners/swissfex.svg" alt="SwissFEX" className="w-full max-w-[440px] h-auto" /></div></Reveal>
            <Reveal delay={100} className="lmp-intro-copy">
              <p className="lmp-eyebrow">{c.mortgages.market}</p><h2 className="lmp-section-title">{c.mortgages.compare}</h2><p className="lmp-body-copy">{c.mortgages.body}</p>
              <div className="lmp-check-list">{points.map(point => <div key={point}><Check className="w-4 h-4" /><span>{point}</span></div>)}</div>
            </Reveal>
          </div>
        </section>
        <section className="lmp-numbers-section">
          <div className="lmp-container"><Reveal className="max-w-4xl"><p className="lmp-eyebrow">{c.mortgages.operations}</p><h2 className="lmp-section-title">{c.mortgages.operationsTitle}</h2><p className="lmp-body-copy mt-6">{c.mortgages.operationsBody}</p><Link to={localizedPath(locale,'contacts')} className="lmp-dark-button mt-9">{c.mortgages.contact} <ArrowRight className="w-4 h-4" /></Link></Reveal></div>
        </section>
        <section className="lmp-section bg-muted">
          <div className="lmp-container max-w-4xl">
            <Reveal>
              <div className="bg-white p-6 rounded-lg border border-border">
                <p className="lmp-eyebrow mb-3">{c.mortgages.disclaimerLabel}</p>
                <p className="lmp-body-copy text-sm">{c.mortgages.disclaimer}</p>
              </div>
            </Reveal>
          </div>
        </section>
        <section ref={contactRef} className="lmp-contact-band">
          <motion.div className="lmp-contact-band-bg" style={reduce ? undefined : { y: contactY }} />
          <div className="lmp-contact-band-overlay" />
          <div className="lmp-container lmp-contact-band-content">
            <Reveal><p className="lmp-eyebrow lmp-eyebrow-light">{c.home.ctaEyebrow}</p><h2 className="lmp-section-title !text-white">{c.home.ctaTitle}</h2><Link to={localizedPath(locale,'contacts')} className="lmp-outline-button mt-8">{c.home.cta} <ArrowRight className="w-4 h-4" /></Link></Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
