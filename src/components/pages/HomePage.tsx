import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, CheckCircle2, Landmark, ShieldCheck, Users } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Image } from '@/components/ui/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PartnerMarquee from '@/components/PartnerMarquee';
import Reveal from '@/components/Reveal';
import AnimatedCounter from '@/components/AnimatedCounter';
import ParallaxMedia from '@/components/ParallaxMedia';
import { partners } from '@/lib/siteContent';
import { withBase } from '@/lib/base';
import { srcSetWithBase } from '@/components/ui/image';
import { localizedPath, localeCopy, useLocale } from '@/lib/locale';

const philosophyIcons = [ShieldCheck, Users, CheckCircle2, Building2, Landmark, ArrowRight];

export default function HomePage() {
  const locale = useLocale();
  const c = localeCopy(locale);
  const heroRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 68]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1.015, 1.06]);
  const heroOpacity = useTransform(scrollYProgress, [0, .92], [1, .72]);
  const heroCopyY = useTransform(scrollYProgress, [0, .82], [0, -52]);
  const contactY = useTransform(scrollYProgress, [0, 1], [-12, 18]);

  return (
    <div className="min-h-screen bg-white text-[#202a39]">
      <Header />
      <main>
        <section ref={heroRef} className="lmp-home-hero">
          {/* Entrance zoom is pure CSS (mv-hero-zoom): the photo shows as soon as it arrives, before JavaScript. */}
          <motion.img
            className="lmp-home-video mv-hero-zoom"
            src={withBase('/images/hero-home-1600.webp')}
            srcSet={srcSetWithBase('/images/hero-home-640.webp 640w, /images/hero-home-1024.webp 1024w, /images/hero-home-1600.webp 1600w')}
            sizes="100vw"
            alt={c.home.heroAlt}
            decoding="async"
            {...{ fetchpriority: 'high' }}
            style={reduce ? undefined : { y: heroY, scale: heroScale, opacity: heroOpacity }}
          />
          <div className="lmp-home-overlay" />
          <motion.div className="lmp-container lmp-home-hero-content relative" style={reduce ? undefined : { y: heroCopyY }}>
            <div className="lmp-home-title-block" />
            <div className="lmp-home-company-title mv-rise" style={{ animationDelay: '.4s' }}>
              <h1>MV Consulenze<br />Assicurative</h1>
            </div>
            <div className="lmp-home-company-meta mv-rise" style={{ animationDelay: '.4s' }}>
              <p>
                {c.home.heroMeta[0]}<br />
                {c.home.heroMeta[1]}<br />
                {c.home.heroMeta[2]}
              </p>
            </div>
          </motion.div>
        </section>

        <section className="lmp-home-slogan" aria-label={c.home.slogan}>
          <div className="lmp-container">

          </div>
        </section>

        <section id="intro" className="lmp-section lmp-intro-section">
          <div className="lmp-container lmp-intro-grid">
            <Reveal>
              <ParallaxMedia className="lmp-image-panel-wrap" amount={58}>
                <Image src="/images/home-intro-1200.webp" srcSet="/images/home-intro-640.webp 640w, /images/home-intro-1200.webp 1200w" sizes="(max-width: 900px) 100vw, 45vw" alt={c.home.introAlt} className="w-full h-full object-cover rounded-lg" />
              </ParallaxMedia>
            </Reveal>
            <Reveal delay={120} className="lmp-intro-copy">
              <h2 className="lmp-section-title">{c.home.introTitle}</h2>

              <p className="lmp-body-copy">{c.home.introP1}</p>
              <p className="lmp-body-copy mt-5">{c.home.introP2}</p>
              <Link to={localizedPath(locale,'about')} className="lmp-inline-link">{c.home.discover} <ArrowRight className="w-4 h-4" /></Link>
            </Reveal>
          </div>
        </section>

        <section className="lmp-numbers-section">
          <div className="lmp-container">
            <Reveal className="lmp-numbers-head">
              <p className="lmp-eyebrow">{c.home.numbersEyebrow}</p>
              <h2 className="lmp-section-title">{c.home.numbersTitle}</h2>
              <p className="lmp-body-copy mt-6">{c.home.numbersBody}</p>
            </Reveal>
            <div className="lmp-numbers-grid">
              <Reveal className="lmp-number-card"><strong><AnimatedCounter value={30} suffix="+" duration={1800} /></strong><span>{c.home.years}</span></Reveal>
              <Reveal className="lmp-number-card" delay={90}><strong><AnimatedCounter value={partners.length} duration={1800} /></strong><span>{c.home.partners}</span></Reveal>
              <Reveal className="lmp-number-card" delay={180}><strong><AnimatedCounter value={1000} suffix="+" duration={2200} /></strong><span>{c.home.clients}</span></Reveal>
            </div>
          </div>
        </section>

        <section className="lmp-section lmp-services-showcase">
          <div className="lmp-container">
            <Reveal className="max-w-4xl">
              <p className="lmp-eyebrow">{c.home.servicesEyebrow}</p>
              <h2 className="lmp-section-title">{c.home.servicesTitle}</h2>
            </Reveal>
            <div className="lmp-showcase-grid">
              <Reveal>
                <Link to={localizedPath(locale,'services')} className="lmp-showcase-card lmp-showcase-assicurazioni">
                  <div className="lmp-showcase-overlay" />
                  <div className="lmp-showcase-content"><h3>{c.home.insurance}</h3><p>{c.home.insuranceSub}</p><span>{c.home.discoverService} <ArrowRight className="w-4 h-4" /></span></div>
                </Link>
              </Reveal>
              <Reveal delay={110}>
                <Link to={localizedPath(locale,'mortgages')} className="lmp-showcase-card lmp-showcase-crediti">
                  <div className="lmp-showcase-overlay" />
                  <div className="lmp-showcase-content"><h3>{c.home.mortgages}</h3><p>{c.home.mortgagesSub}</p><span>{c.home.discoverService} <ArrowRight className="w-4 h-4" /></span></div>
                </Link>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="lmp-philosophy-section">
          <div className="lmp-philosophy-pattern" aria-hidden="true" />
          <div className="lmp-container lmp-philosophy-inner">
            <Reveal className="lmp-philosophy-head">
              <p className="lmp-eyebrow lmp-eyebrow-light">{c.home.approachEyebrow}</p>
              <h2 className="lmp-section-title !text-white">{c.home.approachTitle}</h2>
            </Reveal>
            <div className="lmp-philosophy-grid">
              {c.home.philosophy.map((item, index) => {
                const Icon = philosophyIcons[index];
                return (
                  <Reveal key={item[0]} delay={(index % 3) * 80} className="lmp-philosophy-card">
                    <Icon className="w-7 h-7 lmp-philosophy-icon" strokeWidth={1.15} />
                    <h3>{item[0]}</h3><p>{item[1]}</p>
                  </Reveal>
                );
              })}
            </div>
            <Reveal className="lmp-philosophy-cta-wrap" delay={120}>
              <Link to={localizedPath(locale,'contacts')} className="lmp-gold-button">{c.home.cta} <ArrowRight className="w-4 h-4" /></Link>
            </Reveal>
          </div>
        </section>

        <section className="lmp-partner-section">
          <div className="lmp-container">
            <Reveal className="text-center mx-auto"><h2 className="lmp-partner-title">{c.home.partnersHeading}</h2></Reveal>
          </div>
          <div className="mt-10"><PartnerMarquee /></div>
        </section>

        <section className="lmp-contact-band">
          <motion.div className="lmp-contact-band-bg" style={reduce ? undefined : { y: contactY }} />
          <div className="lmp-contact-band-overlay" />
          <div className="lmp-container lmp-contact-band-content opacity-[1]">
            <Reveal><p className="lmp-eyebrow lmp-eyebrow-light">{c.home.ctaEyebrow}</p><h2 className="lmp-section-title !text-white">{c.home.ctaTitle}</h2><Link to={localizedPath(locale,'contacts')} className="lmp-outline-button mt-8">{c.home.cta} <ArrowRight className="w-4 h-4" /></Link></Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
