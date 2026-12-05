"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { about } from "@/lib/content";

export default function About() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".w",
        { opacity: 0.14 },
        {
          opacity: 1, stagger: 0.06, ease: "none",
          scrollTrigger: { trigger: ".about-text", start: "top 80%", end: "bottom 45%", scrub: true },
        }
      );
      gsap.from(".fact", {
        opacity: 0, y: 30, stagger: 0.1, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: ".facts", start: "top 85%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={root} className="pad py-[clamp(96px,16vw,220px)]">
      <p className="mono mb-10 text-xs uppercase text-mute">( {about.eyebrow} )</p>
      <p className="about-text max-w-[26ch] text-[clamp(28px,4.6vw,72px)] font-medium leading-[1.08] tracking-tight md:max-w-[34ch]">
        {about.text.split(" ").map((w, i) => (
          <span key={i} className="w inline-block pr-[0.26em]">{w}</span>
        ))}
      </p>
      <dl className="facts mt-20 grid gap-0 border-t border-bone/15 md:grid-cols-2">
        {about.facts.map((f) => (
          <div key={f.k} className="fact grid grid-cols-[140px_1fr] gap-4 border-b border-bone/15 py-5">
            <dt className="mono text-xs uppercase text-mute">{f.k}</dt>
            <dd className="text-base md:text-lg">{f.v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
