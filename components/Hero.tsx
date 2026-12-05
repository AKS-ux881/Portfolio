"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { heroLine, site } from "@/lib/content";
import { onReady } from "@/lib/ready";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.set(".h-line > span", { yPercent: 115 });
      gsap.set(".h-fade", { opacity: 0, y: 24 });

      const off = onReady(() => {
        gsap.to(".h-line > span", { yPercent: 0, duration: 1.3, stagger: 0.12, ease: "expo.out" });
        gsap.to(".h-fade", { opacity: 1, y: 0, duration: 1, stagger: 0.1, delay: 0.5, ease: "power3.out" });
      });

      gsap.to(".h-name", {
        yPercent: -14, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".h-badge", {
        rotate: 180, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      return off;
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="top" ref={root} className="pad relative flex min-h-[100svh] flex-col justify-end pb-10 pt-28">
      <div className="h-fade mono mb-6 flex items-center gap-3 text-xs uppercase text-mute">
        <span className="inline-block h-2 w-2 rounded-full bg-volt" />
        {site.role}
      </div>

      <h1 className="h-name display text-[clamp(39px,9.9vw,195px)]">
        <span className="mask"><span className="h-line">{site.firstName}</span></span>
        <span className="mask"><span className="h-line">{site.restName}</span></span>
      </h1>

      <div className="mt-10 grid items-end gap-8 md:grid-cols-[1fr_auto] md:gap-16">
        <p className="h-fade max-w-xl text-lg leading-snug text-bone/80 md:text-xl">{heroLine}</p>
        <div className="h-fade flex items-center gap-8">
          <svg className="h-badge hidden h-28 w-28 md:block" viewBox="0 0 120 120" aria-hidden="true">
            <defs><path id="circ" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
            <text className="mono" fill="#efece4" fontSize="10.5" letterSpacing="2.4">
              <textPath href="#circ">SCROLL · HARDWARE · WEB · SCROLL · </textPath>
            </text>
            <circle cx="60" cy="60" r="4" fill="#d6ff3f" />
          </svg>
          <div className="mono text-right text-xs uppercase text-mute">
            <p>Based in {site.location}</p>
            <p className="text-bone">Open to internships</p>
          </div>
        </div>
      </div>
    </section>
  );
}
