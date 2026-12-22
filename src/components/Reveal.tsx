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
      ? { opacity: 0, x: -32, y: 0, scale: 1 }
      : direction === 'right'
        ? { opacity: 0, x: 32, y: 0, scale: 1 }
        : direction === 'depth'
          ? { opacity: 0, x: 0, y: 28, scale: 0.96 }
          : { opacity: 0, x: 0, y: 26, scale: 1 };

  return (
    <motion.div
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.65,
        delay: delayMs / 1000,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
