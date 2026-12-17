import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export default function ParallaxMedia({ children, className = '', amount = 70 }: { children: React.ReactNode; className?: string; amount?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [-amount, amount]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1.02]);
  return (
    <div ref={ref} className={`lmp-motion-media ${className}`}>
      <motion.div className="lmp-motion-media-inner" style={reduce ? undefined : { y, scale }}>
        {children}
      </motion.div>
    </div>
  );
}
