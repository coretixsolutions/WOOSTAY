"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { motionTokens } from "@/lib/motion-tokens";

export function TextReveal({
  text,
  mode = "word",
  className,
  stagger = 0.045,
}: {
  text: string;
  mode?: "word" | "char";
  className?: string;
  stagger?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduced = useReducedMotion();

  if (reduced) {
    return <span className={className}>{text}</span>;
  }

  const units = mode === "char" ? text.split("") : text.split(" ");
  return (
    <span ref={ref} className={className} aria-label={text}>
      {units.map((unit, i) => {
        const value = mode === "char" ? unit : `${unit}\u00A0`;
        if (unit === " " || unit === "") return null;
        return (
          <motion.span
            key={`${unit}-${i}`}
            className="inline-block"
            initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
            animate={
              inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined
            }
            transition={{
              duration: motionTokens.duration.normal,
              delay: i * stagger,
              ease: motionTokens.easing.smooth,
            }}
          >
            {value}
          </motion.span>
        );
      })}
    </span>
  );
}
