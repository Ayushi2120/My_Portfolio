import { type ReactNode } from 'react';
import { motion } from 'framer-motion';

export type RevealDirection = 'up' | 'left' | 'right' | 'depth';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  direction?: RevealDirection;
}

export function Reveal({
  children,
  className = '',
  delayMs = 0,
  direction = 'up',
}: RevealProps) {
  const initial =
    direction === 'left'
      ? { opacity: 0, x: -18, y: 0, scale: 1 }
      : direction === 'right'
        ? { opacity: 0, x: 18, y: 0, scale: 1 }
        : direction === 'depth'
          ? { opacity: 0, x: 0, y: 14, scale: 0.98 }
          : { opacity: 0, x: 0, y: 14, scale: 1 };

  return (
    <motion.div
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.48,
        delay: Math.min(delayMs, 240) / 1000,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
