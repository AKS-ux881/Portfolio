declare global {
  interface Window {
    __ready?: boolean;
    __lenis?: import("lenis").default;
  }
}

/** Run cb once the preloader has finished (or immediately if it already has). */
export function onReady(cb: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  if (window.__ready) {
    cb();
    return () => {};
  }
  const handler = () => cb();
  window.addEventListener("preloader:done", handler, { once: true });
  return () => window.removeEventListener("preloader:done", handler);
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
