import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export default function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start','end start'] });
  const y = useTransform(scrollYProgress,[0,1],[0,58]);
  const scale = useTransform(scrollYProgress,[0,1],[1.015,1.06]);
  const copyY = useTransform(scrollYProgress,[0,.85],[0,-34]);
  return (
    <section ref={ref} className="ref-page-hero">
      {/* Entrance animations are pure CSS (mv-hero-zoom / mv-rise): visible before JavaScript loads. */}
      <motion.div className="ref-page-hero-image mv-hero-zoom" style={reduce ? undefined : { y, scale }} />
      <div className="ref-page-hero-overlay" />
      <motion.div className="lmp-container ref-page-hero-content" style={reduce ? undefined : { y: copyY }}>
        <div className="max-w-5xl mv-rise" style={{ animationDelay: '.18s' }}>
          <p className="ref-kicker ref-kicker-light">{eyebrow}</p>
          <h1>{title}</h1>
          {text && <p>{text}</p>}
        </div>
      </motion.div>
    </section>
  );
}
