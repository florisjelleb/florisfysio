import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { SectionProps } from '../../types';

export const Section: React.FC<SectionProps> = ({ children, className = "", id = "", delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section 
      id={id} 
      ref={ref} 
      className={`relative w-full ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: delay }}
      >
        {children}
      </motion.div>
    </section>
  );
};