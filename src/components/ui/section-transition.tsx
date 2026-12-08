"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";

type Props = {
  className?: string;
  variant?: "line" | "fade" | "diamond";
};

export function SectionTransition({ className, variant = "line" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={`bg-border h-px ${className ?? ""}`} />;
  }

  if (variant === "diamond") {
    return (
      <div
        ref={ref}
        className={`flex items-center justify-center py-10 ${className ?? ""}`}
      >
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={
            inView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }
          }
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="bg-champagne/60 h-px w-24 origin-center"
        />
        <motion.div
          initial={{ scale: 0, rotate: 45 }}
          animate={inView ? { scale: 1, rotate: 45 } : { scale: 0, rotate: 45 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="bg-champagne mx-4 h-2 w-2"
        />
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={
            inView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }
          }
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="bg-champagne/60 h-px w-24 origin-center"
        />
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={`flex items-center justify-center py-8 ${className ?? ""}`}
    >
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={inView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="via-champagne/50 h-px w-full max-w-3xl origin-center bg-gradient-to-r from-transparent to-transparent"
      />
    </div>
  );
}

export default SectionTransition;
