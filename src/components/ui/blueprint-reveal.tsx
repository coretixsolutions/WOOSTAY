"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** direction of the final photographic reveal */
  direction?: "left" | "right" | "up" | "down";
  delay?: number;
};

/**
 * BlueprintReveal — an architectural-inspired reveal.
 *
 * A fine-line geometric composition (guide grid + corner brackets) appears
 * first, then a directional mask reveals the photograph, and the guide lines
 * fade away leaving the final image. Subtle, editorial, restrained.
 */
export function BlueprintReveal({
  children,
  className,
  direction = "left",
  delay = 0,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduced = useReducedMotion();

  const clipFrom =
    direction === "left"
      ? "inset(0 100% 0 0)"
      : direction === "right"
        ? "inset(0 0 0 100%)"
        : direction === "up"
          ? "inset(100% 0 0 0)"
          : "inset(0 0 100% 0)";

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={`relative overflow-hidden ${className ?? ""}`}>
      {/* guide grid layer */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2]"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: [0, 0.55, 0] } : { opacity: 0 }}
        transition={{ duration: 1.6, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          {/* outer frame */}
          <motion.rect
            x="6"
            y="6"
            width="88"
            height="88"
            fill="none"
            stroke="rgba(201,169,110,0.55)"
            strokeWidth="0.25"
            initial={{ pathLength: 0 }}
            animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
          />
          {/* corner brackets */}
          {[
            [6, 6, 1, 1],
            [94, 6, -1, 1],
            [6, 94, 1, -1],
            [94, 94, -1, -1],
          ].map(([cx, cy, sx, sy], i) => (
            <motion.path
              key={i}
              d={`M ${cx} ${cy} L ${cx + sx * 6} ${cy} M ${cx} ${cy} L ${cx} ${cy + sy * 6}`}
              fill="none"
              stroke="rgba(201,169,110,0.7)"
              strokeWidth="0.35"
              initial={{ pathLength: 0 }}
              animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{
                duration: 0.6,
                delay: delay + 0.15 + i * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          ))}
          {/* guide grid */}
          {[25, 50, 75].map((v, i) => (
            <g key={i}>
              <motion.line
                x1={v}
                y1="8"
                x2={v}
                y2="92"
                stroke="rgba(201,169,110,0.18)"
                strokeWidth="0.15"
                initial={{ pathLength: 0 }}
                animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
                transition={{
                  duration: 0.7,
                  delay: delay + 0.3 + i * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
              <motion.line
                x1="8"
                y1={v}
                x2="92"
                y2={v}
                stroke="rgba(201,169,110,0.18)"
                strokeWidth="0.15"
                initial={{ pathLength: 0 }}
                animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
                transition={{
                  duration: 0.7,
                  delay: delay + 0.3 + i * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </g>
          ))}
        </svg>
      </motion.div>

      {/* photograph reveal */}
      <motion.div
        initial={{ clipPath: clipFrom, opacity: 0.5 }}
        animate={
          inView
            ? { clipPath: "inset(0 0% 0 0)", opacity: 1 }
            : { clipPath: clipFrom, opacity: 0.5 }
        }
        transition={{
          duration: 1.1,
          delay: delay + 0.45,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export default BlueprintReveal;
