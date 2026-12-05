"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { skills } from "@/lib/content";

export default function Skills() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".sk-row", {
        opacity: 0, y: 40, stagger: 0.1, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: ".sk-list", start: "top 85%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={root} className="pad py-[clamp(80px,12vw,180px)]">
      <h2 className="display mb-14 text-[clamp(56px,13vw,220px)]">Toolbox</h2>
      <p className="mono mb-6 flex items-center gap-2 text-xs uppercase text-mute">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-volt" /> Core strengths, backed by the projects above
      </p>
      <div className="sk-list border-t border-bone/15">
        {skills.map((s, i) => (
          <div key={s.group} className="sk-row group grid gap-4 border-b border-bone/15 py-8 transition-colors hover:bg-bone/[0.03] md:grid-cols-[320px_1fr] md:gap-10">
            <h3 className="flex items-baseline gap-4 text-2xl font-medium md:text-3xl">
              <span className="mono text-xs text-mute">0{i + 1}</span>{s.group}
            </h3>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-lg text-bone/80">
              {s.primary.map((it) => (
                <li key={it} className="flex items-center gap-2 font-medium text-bone">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-volt" />{it}
                </li>
              ))}
              {s.items.map((it) => (<li key={it} className="transition-colors group-hover:text-bone">{it}</li>))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
