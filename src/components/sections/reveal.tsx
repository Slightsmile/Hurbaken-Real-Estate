"use client";

import { motion, useReducedMotion, useInView } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

/**
 * Subtle fade-and-rise reveal on scroll.
 *
 * Deliberately defensive: if the IntersectionObserver never reports the
 * element as in view (programmatic scrolling, odd viewports, interrupted
 * animations), a short safety timer forces it visible. Content is never
 * left hidden. Respects prefers-reduced-motion.
 */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [forced, setForced] = useState(false);

  useEffect(() => {
    // Safety net — never leave content invisible.
    const timer = window.setTimeout(() => setForced(true), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const visible = inView || forced;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={false}
      animate={
        visible
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 16 }
      }
      transition={{ duration: 0.6, delay: visible ? delay : 0, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
