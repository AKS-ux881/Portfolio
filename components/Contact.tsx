"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { site } from "@/lib/content";
import Magnetic from "./Magnetic";
import { goTo, useClock } from "./Header";

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const time = useClock();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".c-line > span", {
        yPercent: 115, duration: 1.2, stagger: 0.1, ease: "expo.out",
        scrollTrigger: { trigger: ".c-title", start: "top 85%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={root} className="pad relative bg-bone pb-8 pt-[clamp(80px,12vw,180px)] text-ink">
      <p className="mono mb-8 text-xs uppercase text-ink/60">( Contact )</p>
      <div>
        <h2 className="c-title display text-[clamp(56px,14.5vw,260px)]">
          <span className="mask"><span className="c-line">Let&apos;s work</span></span>
          <span className="mask"><span className="c-line">together</span></span>
        </h2>
        {/* Own row, right-aligned: sits in normal flow so it can never overlap the heading */}
        <div className="mt-10 flex justify-end md:mt-14">
          <Magnetic strength={0.4}>
            <a
              href={`mailto:${site.email}`}
              className="mono grid h-36 w-36 place-items-center rounded-full bg-ink text-center text-xs uppercase text-bone transition-colors hover:bg-volt hover:text-ink md:h-44 md:w-44"
            >
              Get in<br />touch
            </a>
          </Magnetic>
        </div>
      </div>

      <div className="mt-16 flex flex-wrap gap-3">
        <a href={`mailto:${site.email}`} className="mono rounded-full border border-ink/40 px-5 py-3 text-xs hover:bg-ink hover:text-bone">{site.email}</a>
        {site.resume && (
          <a href={site.resume} className="mono rounded-full border border-ink/40 px-5 py-3 text-xs hover:bg-ink hover:text-bone">Résumé (PDF) ↓</a>
        )}
      </div>

      <footer className="mono mt-24 grid gap-8 border-t border-ink/20 pt-6 text-xs uppercase md:grid-cols-4">
        <div><p className="mb-2 text-ink/50">Version</p><p>2026 © Edition</p></div>
        <div><p className="mb-2 text-ink/50">Local time</p><p>{time || "--:--"} IST · {site.location}</p></div>
        <div>
          <p className="mb-2 text-ink/50">Socials</p>
          <p className="flex gap-4">
            <a className="u-link" href={site.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="u-link" href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </p>
        </div>
        <div className="md:text-right">
          <a href="#top" className="u-link" onClick={(e) => { e.preventDefault(); goTo("#top"); }}>Back to top ↑</a>
        </div>
      </footer>
    </section>
  );
}
