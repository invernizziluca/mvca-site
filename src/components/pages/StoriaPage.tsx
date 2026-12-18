import { Link } from 'react-router-dom';
import { ArrowRight, Award, CheckCircle, Briefcase } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import ParallaxMedia from '@/components/ParallaxMedia';
import { Image } from '@/components/ui/image';
import { localizedPath, localeCopy, useLocale } from '@/lib/locale';

const certIcons = [Award, CheckCircle, Briefcase];

export default function StoriaPage() {
  const locale = useLocale();
  const c = localeCopy(locale);
  const contactRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: contactRef, offset: ['start start', 'end start'] });
  const contactY = useTransform(scrollYProgress, [0, 1], [-12, 18]);
  
  return (
    <div className="min-h-screen bg-white text-[#202a39]">
      <Header />
      <main>
        <PageHero eyebrow={c.about.eyebrow} title={c.about.title} />
        <section className="lmp-section lmp-about-opening">
          <div className="lmp-container lmp-about-intro">
            <Reveal><p className="lmp-eyebrow">{c.about.introEyebrow}</p><h2 className="lmp-section-title">{c.about.introTitle}</h2></Reveal>
            <Reveal delay={100}><p className="lmp-body-copy lmp-about-lead">{c.about.introBody}</p></Reveal>
          </div>
        </section>
        <section className="lmp-timeline-section">
          <div className="lmp-timeline-scroll">
            <div className="lmp-container lmp-timeline-grid">
              {c.about.stages.map((stage,index)=><Reveal key={stage[1]} delay={index*70} className="lmp-timeline-card"><span>{stage[0]}</span><h3>{stage[1]}</h3><p>{stage[2]}</p></Reveal>)}
            </div>
          </div>
        </section>
        <section className="lmp-founder-section">
          <div className="lmp-founder-split">
            <Reveal className="lmp-founder-copy-panel">
              <p className="lmp-eyebrow lmp-eyebrow-light">{c.about.founder}</p>
              <h2 className="lmp-founder-name">Christian Vitali</h2>
              <p className="lmp-founder-role">{c.about.role}</p>
              <div className="lmp-founder-body"><p>{c.about.bio1}</p><p>{c.about.bio2}</p></div>
              
              {/* Certifications and credentials */}
              <div className="mt-8 space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-primary-foreground">{c.about.certTitle}</h3>
                <div className="space-y-3">
                  {c.about.certs.map(([name, detail], index) => {
                    const Icon = certIcons[index];
                    return (
                      <div key={name} className="flex items-start gap-3">
                        <Icon className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-medium text-primary-foreground">{name}</p>
                          <p className="text-sm text-white/60">{detail}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <Link to={localizedPath(locale,'contacts')} className="lmp-founder-link">{c.about.contact} <ArrowRight className="w-4 h-4" /></Link>
            </Reveal>
            <Reveal delay={90} className="lmp-founder-media">
              <ParallaxMedia className="lmp-founder-image-wrap" amount={28}><Image src="/images/christian-vitali-1400.webp" srcSet="/images/christian-vitali-700.webp 700w, /images/christian-vitali-1400.webp 1400w" sizes="(max-width: 1100px) 100vw, 50vw" alt="Christian Vitali" className="lmp-founder-image" /></ParallaxMedia>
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
