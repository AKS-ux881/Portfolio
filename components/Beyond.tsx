"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { beyond } from "@/lib/content";

export default function Beyond() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".bd", {
        opacity: 0, y: 50, stagger: 0.12, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: ".bd-grid", start: "top 85%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="pad py-[clamp(64px,10vw,140px)]">
      <p className="mono mb-10 text-xs uppercase text-mute">( Beyond the code )</p>
      <div className="bd-grid grid gap-px bg-bone/15 md:grid-cols-3">
        {beyond.map((b) => (
          <div key={b.title} className="bd group bg-ink p-8 transition-colors duration-500 hover:bg-volt hover:text-ink md:p-10">
            <p className="mono mb-16 text-xs uppercase text-mute transition-colors group-hover:text-ink/70">{b.tag}</p>
            <h3 className="display mb-4 text-[clamp(32px,4vw,56px)]">{b.title}</h3>
            <p className="max-w-[44ch] text-base leading-snug text-bone/75 transition-colors group-hover:text-ink/80 md:text-lg">{b.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
