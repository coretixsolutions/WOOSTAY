"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";

type Props = {
  children: React.ReactNode;
  className?: string;
  /** stagger delay between children in seconds */
  stagger?: number;
  /** initial y offset */
  y?: number;
  once?: boolean;
};

export function StaggeredReveal({
  children,
  className,
  stagger = 0.08,
  y = 24,
  once = true,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once, margin: "-10% 0px" });
  const reduced = useReducedMotion();
  const items = Array.isArray(children) ? children : [children];

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      {items.map((child, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
          transition={{
            duration: 0.7,
            delay: i * stagger,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
}

export default StaggeredReveal;
