"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { menu, site } from "@/lib/content";
import Magnetic from "./Magnetic";

export function useClock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () =>
      setT(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: site.timezone }).format(new Date()));
    f();
    const id = window.setInterval(f, 15000);
    return () => window.clearInterval(id);
  }, []);
  return t;
}

export function goTo(href: string) {
  const el = document.querySelector(href);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el as HTMLElement, { offset: 0, duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth" });
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const time = useClock();

  useEffect(() => {
    const p = panel.current!;
    if (open) {
      window.__lenis?.stop();
      gsap.set(p, { display: "flex" });
      gsap.fromTo(p, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.9, ease: "expo.inOut" });
      gsap.fromTo(".menu-link > span", { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.07, ease: "expo.out", delay: 0.35 });
    } else {
      window.__lenis?.start();
      gsap.to(p, { clipPath: "inset(0 0 100% 0)", duration: 0.7, ease: "expo.inOut", onComplete: () => { gsap.set(p, { display: "none" }); } });
    }
  }, [open]);

  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);

  return (
    <>
      <header className="pad fixed inset-x-0 top-0 z-50 flex items-center justify-between py-5 text-bone mix-blend-difference">
        <a href="#top" onClick={(e) => { e.preventDefault(); setOpen(false); goTo("#top"); }} className="flex items-baseline gap-2 text-[15px] font-medium">
          <span className="text-[11px] leading-none">©</span>
          <span className="u-link"><span className="hidden sm:inline">Code by </span>{site.name}</span>
        </a>
        <div className="flex items-center gap-8">
          <span className="mono hidden text-xs text-bone/70 md:block">{site.location} · {time} IST</span>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="menu-panel"
            className="mono rounded-full border border-bone/60 px-5 py-2 text-xs uppercase tracking-wider transition-colors hover:bg-bone hover:text-ink"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      <div
        id="menu-panel"
        ref={panel}
        style={{ display: "none", clipPath: "inset(0 0 100% 0)" }}
        className="pad fixed inset-0 z-40 flex-col justify-between bg-coal pb-10 pt-28 text-bone"
      >
        <nav className="flex flex-col gap-1">
          {menu.map((m, idx) => (
            <a
              key={m.href}
              href={m.href}
              onClick={(e) => {
                e.preventDefault();
                setOpen(false);
                window.setTimeout(() => goTo(m.href), 450);
              }}
              className="menu-link mask group"
            >
              <span className="display flex items-baseline gap-4 text-[clamp(44px,9.5vw,130px)] transition-colors group-hover:text-volt">
                <span className="mono text-xs font-normal tracking-normal text-mute" style={{ textTransform: "none" }}>0{idx + 1}</span>
                {m.label}
              </span>
            </a>
          ))}
        </nav>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="mono text-xs text-mute">
            <p className="mb-2 uppercase">Socials</p>
            <div className="flex gap-5 text-bone">
              <a className="u-link" href={site.github} target="_blank" rel="noreferrer">GitHub</a>
              <a className="u-link" href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </div>
          <Magnetic>
            <a href={`mailto:${site.email}`} className="mono rounded-full bg-volt px-6 py-3 text-xs uppercase text-ink">Get in touch</a>
          </Magnetic>
        </div>
      </div>
    </>
  );
}
