"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** "clip" uses a horizontal wipe; "fade" uses opacity + scale */
  variant?: "clip" | "fade" | "mask";
};

export function CinematicReveal({
  children,
  className,
  delay = 0,
  variant = "clip",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-12% 0px" });
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  if (variant === "clip") {
    return (
      <div ref={ref} className={`overflow-hidden ${className ?? ""}`}>
        <motion.div
          initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0.6 }}
          animate={
            inView
              ? { clipPath: "inset(0 0% 0 0)", opacity: 1 }
              : { clipPath: "inset(0 100% 0 0)", opacity: 0.6 }
          }
          transition={{
            duration: 1.05,
            delay,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {children}
        </motion.div>
      </div>
    );
  }

  if (variant === "mask") {
    return (
      <motion.div
        ref={ref}
        className={className}
        initial={{ opacity: 0, filter: "blur(14px)", scale: 1.02 }}
        animate={
          inView
            ? { opacity: 1, filter: "blur(0px)", scale: 1 }
            : { opacity: 0, filter: "blur(14px)", scale: 1.02 }
        }
        transition={{ duration: 1.0, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 30, scale: 0.98 }}
      animate={
        inView
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y: 30, scale: 0.98 }
      }
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default CinematicReveal;
