import { useLayoutEffect } from "react";

/** Detect budget devices once: few CPU cores, low RAM or data-saver. */
const detectLowEnd = () => {
  if (typeof navigator === "undefined") return false;
  const n = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  return (
    (n.hardwareConcurrency ?? 8) <= 4 ||
    (n.deviceMemory ?? 8) <= 4 ||
    !!n.connection?.saveData ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
};

/**
 * Global liquid-glass backdrop + refraction filter.
 * On budget devices it adds `lite-glass` to <html>: static backdrop, lighter
 * blur and no animated SVG distortion, so scrolling stays smooth.
 */
const LiquidGlassLayer = () => {
  useLayoutEffect(() => {
    document.documentElement.classList.toggle("lite-glass", detectLowEnd());
  }, []);

  return (
    <div aria-hidden="true" className="liquid-ambient">
      <div className="liquid-ambient__pattern islamic-pattern" />
    </div>
  );
};

export default LiquidGlassLayer;
