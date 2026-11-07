import React from 'react';
import { motion } from 'framer-motion';
import { EASING, staggerContainer, staggerCard } from '../../lib/animationVariants';

/**
 * Universal ScrollReveal component wrapper
 */
export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  y = 30,
  x = 0,
  scale = 1,
  duration = 0.65,
  viewportMargin = '-40px',
  once = true,
  ...props
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y,
        x,
        scale: scale !== 1 ? scale : undefined,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
      }}
      viewport={{ once, margin: viewportMargin }}
      transition={{
        duration,
        delay,
        ease: EASING,
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * StaggerGrid wrapper: Staggers entrance of its children when scrolled into view
 */
export function ScrollStaggerGrid({
  children,
  className = '',
  stagger = 0.1,
  delay = 0.05,
  viewportMargin = '-40px',
  once = true,
  ...props
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: viewportMargin }}
      variants={staggerContainer(stagger, delay)}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * StaggerItem: child inside ScrollStaggerGrid
 */
export function ScrollStaggerItem({ children, className = '', ...props }) {
  return (
    <motion.div variants={staggerCard} className={className} {...props}>
      {children}
    </motion.div>
  );
}
