import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

/**
 * Wraps children in a scroll-driven parallax container.
 * @param {number} offset - Maximum vertical pixel shift across the scroll range (positive moves down, negative moves up).
 * @param {string} className - Optional CSS class name.
 * @param {object} style - Optional inline styles.
 */
export default function Parallax({
  children,
  offset = 50,
  className = '',
  style = {},
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const rawY = useTransform(scrollYProgress, [0, 1], [-offset, offset]);
  const y = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.4 });

  return (
    <motion.div ref={ref} className={className} style={{ ...style, y }}>
      {children}
    </motion.div>
  );
}
