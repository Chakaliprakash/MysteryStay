import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-16 left-0 right-0 h-[0.2rem] z-50 origin-left bg-gradient-to-r from-[#C6A66B] via-[#DFCA9E] to-[#C6A66B] pointer-events-none"
    />
  );
};

export default ScrollProgress;
