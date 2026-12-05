"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experience as ex, site } from "@/lib/content";
import Magnetic from "./Magnetic";

export default function Experience() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".ex-in", {
        opacity: 0, y: 40, stagger: 0.08, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: ".ex-wrap", start: "top 85%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const mail = `mailto:${site.email}?subject=${encodeURIComponent("Ilevia internship documents")}`;

  return (
    <section id="experience" ref={root} className="pad py-[clamp(80px,12vw,180px)]">
      <h2 className="display mb-14 text-[clamp(56px,13vw,220px)]">Experience</h2>

      <div className="ex-wrap border-t border-bone/15 pt-8">
        <div className="ex-in mono mb-6 flex flex-wrap items-center justify-between gap-2 text-xs uppercase text-mute">
          <span>{ex.dates}</span>
          <span>{ex.place}</span>
        </div>

        <div className="grid gap-10 md:grid-cols-[1.1fr_1fr] md:gap-16">
          <div className="ex-in">
            <h3 className="display text-[clamp(40px,7vw,104px)]">{ex.company}</h3>
            <p className="mono mt-4 inline-flex items-center gap-2 rounded-full border border-bone/25 px-3 py-1 text-[11px] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-volt" />{ex.role}
            </p>
            <p className="mt-8 max-w-[44ch] text-lg leading-snug text-bone/85 md:text-xl">{ex.summary}</p>
          </div>

          <ul className="flex flex-col">
            {ex.points.map((p, i) => (
              <li key={p} className="ex-in grid grid-cols-[36px_1fr] gap-3 border-b border-bone/15 py-4 text-base leading-snug text-bone/85 first:pt-0 md:text-lg">
                <span className="mono pt-1 text-xs text-volt">0{i + 1}</span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        <figure className="ex-in mt-16 grid gap-6 bg-coal p-8 md:grid-cols-2 md:gap-12 md:p-12">
          {ex.quotes.map((q) => (
            <blockquote key={q} className="text-xl font-medium leading-snug tracking-tight md:text-2xl">
              <span className="display mr-1 text-volt" style={{ fontSize: "1.6em", lineHeight: 0 }}>“</span>
              {q}”
            </blockquote>
          ))}
          <figcaption className="mono text-xs uppercase text-mute md:col-span-2">— {ex.quoteBy}</figcaption>
        </figure>

        <div className="ex-in mt-8 flex flex-wrap items-center gap-5">
          <Magnetic strength={0.25}>
            <a href={mail} className="mono rounded-full bg-bone px-5 py-3 text-xs uppercase text-ink transition-colors hover:bg-volt">Request documents ↗</a>
          </Magnetic>
          <p className="mono max-w-[44ch] text-[11px] uppercase leading-snug text-mute">{ex.onRequest}</p>
        </div>
      </div>
    </section>
  );
}
