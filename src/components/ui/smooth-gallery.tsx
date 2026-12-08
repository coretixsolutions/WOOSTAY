"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";

type Item = { src: string; alt: string };

type Props = {
  items: Item[];
  className?: string;
  aspect?: string;
};

export function SmoothGallery({
  items,
  className,
  aspect = "aspect-[16/10]",
}: Props) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  if (!items.length) return null;

  function go(next: number) {
    setDirection(next > index ? 1 : -1);
    setIndex((next + items.length) % items.length);
  }

  return (
    <div className={`relative overflow-hidden rounded-2xl ${className ?? ""}`}>
      <div className={`relative w-full ${aspect}`}>
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={index}
            custom={direction}
            className="absolute inset-0"
            initial={{ opacity: 0, x: direction * 40, scale: 1.02 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: direction * -40, scale: 1.02 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src={items[index].src}
              alt={items[index].alt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-2">
        {items.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => go(i)}
            aria-label={`Show image ${i + 1}`}
            className={`h-2 rounded-full transition-all ${
              i === index ? "bg-ivory w-6" : "bg-ivory/50 w-2"
            }`}
          />
        ))}
      </div>
      <button
        type="button"
        onClick={() => go(index - 1)}
        aria-label="Previous image"
        className="bg-midnight/40 text-ivory absolute top-1/2 left-3 -translate-y-1/2 rounded-full px-3 py-2 backdrop-blur"
      >
        ‹
      </button>
      <button
        type="button"
        onClick={() => go(index + 1)}
        aria-label="Next image"
        className="bg-midnight/40 text-ivory absolute top-1/2 right-3 -translate-y-1/2 rounded-full px-3 py-2 backdrop-blur"
      >
        ›
      </button>
    </div>
  );
}

export default SmoothGallery;
