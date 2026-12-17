import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function Reveal({ children, className = '', delay = 0, distance = 38 }: { children: React.ReactNode; className?: string; delay?: number; distance?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`${className} mb-8`}
      initial={reduce ? false : { opacity: 0, y: distance, filter: 'blur(4px)' }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.16, margin: '0px 0px -7% 0px' }}
      transition={{ duration: 1.02, delay: delay / 1000, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
