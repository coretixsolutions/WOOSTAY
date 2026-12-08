export const motionConfig = {
  isLowEnd() {
    return (
      typeof navigator !== "undefined" &&
      (navigator.hardwareConcurrency ?? 8) <= 4
    );
  },
  prefersReduced() {
    return (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  },
  shouldAnimate({ essential = false } = {}) {
    if (this.prefersReduced()) return false;
    if (!essential && this.isLowEnd()) return false;
    return true;
  },
};
