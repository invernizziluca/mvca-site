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
      <motion.div
        className="ref-page-hero-image"
        initial={reduce ? false : { scale: 1.1, opacity: .45 }}
        animate={reduce ? undefined : { scale: 1.02, opacity: 1 }}
        transition={{ duration: 1.45, ease: [0.16, 1, 0.3, 1] }}
        style={reduce ? undefined : { y, scale }}
      />
      <div className="ref-page-hero-overlay" />
      <motion.div className="lmp-container ref-page-hero-content" style={reduce ? undefined : { y: copyY }}>
        <motion.div
          className="max-w-5xl"
          initial={reduce ? false : { opacity: 0, y: 48 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 1.05, delay: .18, ease: [0.16,1,0.3,1] }}
        >
          <p className="ref-kicker ref-kicker-light">{eyebrow}</p>
          <h1>{title}</h1>
          {text && <p>{text}</p>}
        </motion.div>
      </motion.div>
    </section>
  );
}
