"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { recognition } from "@/lib/content";

export default function Recognition() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".rc-row", {
        opacity: 0, y: 30, stagger: 0.1, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: ".rc-list", start: "top 88%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="pad pb-[clamp(64px,10vw,140px)]">
      <p className="mono mb-8 text-xs uppercase text-mute">( {recognition.eyebrow} )</p>
      <ul className="rc-list border-t border-bone/15">
        {recognition.items.map((r) => (
          <li
            key={r.event}
            className="rc-row group grid gap-1 border-b border-bone/15 py-6 transition-colors hover:bg-bone/[0.03] md:grid-cols-[1fr_1.2fr_1fr] md:items-baseline md:gap-8"
          >
            <span className="display text-[clamp(28px,4vw,56px)] text-volt">{r.rank}</span>
            <span className="text-xl font-medium md:text-2xl">{r.event}</span>
            <span className="mono text-xs uppercase text-mute md:text-right">{r.level}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
