"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { greetings } from "@/lib/content";
import { prefersReducedMotion } from "@/lib/ready";

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const curve = useRef<SVGPathElement>(null);
  const [i, setI] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const finish = () => {
      document.documentElement.classList.remove("is-loading");
      window.__ready = true;
      window.dispatchEvent(new Event("preloader:done"));
      setDone(true);
    };

    let seen = false;
    try { seen = sessionStorage.getItem("seen-intro") === "1"; } catch {}
    const quick = seen || prefersReducedMotion();

    if (quick) {
      gsap.to(root.current, { opacity: 0, duration: 0.3, onComplete: finish });
      return;
    }

    const step = 230;
    let n = 0;
    const timer = window.setInterval(() => {
      n += 1;
      if (n < greetings.length) setI(n);
      else window.clearInterval(timer);
    }, step);

    const total = greetings.length * step + 250;
    const exit = window.setTimeout(() => {
      try { sessionStorage.setItem("seen-intro", "1"); } catch {}
      const tl = gsap.timeline({ onComplete: finish });
      tl.to(".pl-word", { opacity: 0, y: -20, duration: 0.35, ease: "power2.in" })
        .to(root.current, { yPercent: -100, duration: 1, ease: "expo.inOut" }, "<0.1")
        .to(curve.current, { attr: { d: "M0 0 L1440 0 L1440 0 Q720 0 0 0 Z" }, duration: 1, ease: "expo.inOut" }, "<");
    }, total);

    return () => { window.clearInterval(timer); window.clearTimeout(exit); };
  }, []);

  if (done) return null;

  return (
    <div ref={root} className="fixed inset-0 z-[100] bg-coal text-bone" aria-hidden="true">
      <div className="absolute inset-0 grid place-items-center">
        <p className="pl-word display text-[clamp(44px,9vw,128px)] flex items-center gap-4" style={{ textTransform: "none", letterSpacing: "-0.04em" }}>
          <span className="inline-block h-3 w-3 rounded-full bg-volt md:h-4 md:w-4" />
          {greetings[i]}
        </p>
      </div>
      <svg className="absolute left-0 top-full w-full" viewBox="0 0 1440 120" preserveAspectRatio="none" style={{ height: "10vh" }}>
        <path ref={curve} d="M0 0 L1440 0 L1440 0 Q720 120 0 0 Z" fill="#17181a" />
      </svg>
    </div>
  );
}
