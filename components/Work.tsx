"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects, site, type Project } from "@/lib/content";
import ProjectArt from "./ProjectArt";
import Magnetic from "./Magnetic";

function Card({ p }: { p: Project }) {
  const mail = `mailto:${site.email}?subject=${encodeURIComponent(`${p.title} — ${p.cta}`)}`;
  return (
    <article className="card border-t border-bone/15 pt-6" data-project={p.id}>
      <div className="mb-5 flex items-center justify-between mono text-xs uppercase text-mute">
        <span>( {p.index} / {String(projects.length).padStart(2, "0")} )</span>
        <span>{p.kind} · {p.year}</span>
      </div>

      <a
        href={p.url ?? mail}
        {...(p.url ? { target: "_blank", rel: "noreferrer" } : {})}
        data-cursor="view"
        data-cursor-label={p.url ? "Open" : "Request"}
        aria-label={p.url ? `${p.title}: ${p.urlLabel}` : `${p.title}: ${p.cta}`}
        className="card-media group relative block aspect-[16/10] overflow-hidden bg-coal md:aspect-[16/8]"
        style={{ clipPath: "inset(0 0 0 0)" }}
      >
        <div className="card-art absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-105">
          <ProjectArt kind={p.art} />
        </div>
        {/* optional real photo: public/projects/<id>.jpg */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/projects/${p.id}.jpg`}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          style={{ opacity: 0, transition: "opacity .4s" }}
          onLoad={(e) => { (e.currentTarget as HTMLImageElement).style.opacity = "1"; }}
          onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
        />
        <span className="display pointer-events-none absolute bottom-3 left-5 text-[clamp(80px,16vw,240px)] leading-none text-bone/10">{p.index}</span>
      </a>

      <div className="mt-8 grid gap-10 md:grid-cols-[1.1fr_1fr]">
        <div>
          <h3 className="display text-[clamp(48px,9vw,140px)]">{p.title}</h3>
          <p className="mono mt-4 inline-flex items-center gap-2 rounded-full border border-bone/25 px-3 py-1 text-[11px] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-volt" />{p.status}
          </p>
        </div>
        <div className="flex flex-col gap-8">
          <p className="text-lg leading-snug text-bone/85 md:text-xl">{p.summary}</p>
          <dl className="grid gap-4 border-y border-bone/15 py-5 text-base leading-snug">
            <div className="grid grid-cols-[88px_1fr] gap-3">
              <dt className="mono pt-0.5 text-[11px] uppercase text-mute">My role</dt>
              <dd className="text-bone/85">{p.role}</dd>
            </div>
            <div className="grid grid-cols-[88px_1fr] gap-3">
              <dt className="mono pt-0.5 text-[11px] uppercase text-mute">Challenge</dt>
              <dd className="text-bone/85">{p.challenge}</dd>
            </div>
          </dl>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3">
            {p.stats.map((s) => (
              <li key={s.l}>
                <p className="display text-[clamp(32px,4vw,56px)] text-volt">{s.v}</p>
                <p className="mono mt-1 text-[11px] uppercase leading-tight text-mute">{s.l}</p>
              </li>
            ))}
          </ul>
          <ul className="flex flex-wrap gap-2">
            {p.stack.map((s) => (<li key={s} className="mono rounded-full bg-bone/8 px-3 py-1 text-xs" style={{ background: "rgba(239,236,228,.08)" }}>{s}</li>))}
          </ul>
          <div className="flex flex-wrap items-center gap-5 border-t border-bone/15 pt-5">
            <Magnetic strength={0.25}>
              {p.url ? (
                <a href={p.url} target="_blank" rel="noreferrer" className="mono rounded-full bg-bone px-5 py-3 text-xs uppercase text-ink transition-colors hover:bg-volt">{p.urlLabel} ↗</a>
              ) : (
                <a href={mail} className="mono rounded-full bg-bone px-5 py-3 text-xs uppercase text-ink transition-colors hover:bg-volt">{p.cta} ↗</a>
              )}
            </Magnetic>
            {p.url && (
              <a href={mail} className="mono u-link text-xs uppercase">{p.cta}</a>
            )}
            <p className="mono max-w-[34ch] text-[11px] uppercase leading-snug text-mute">{p.note}</p>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".card").forEach((c) => {
        gsap.fromTo(
          c.querySelector(".card-media"),
          { clipPath: "inset(14% 6% 14% 6%)" },
          { clipPath: "inset(0% 0% 0% 0%)", ease: "none",
            scrollTrigger: { trigger: c, start: "top 85%", end: "top 25%", scrub: true } }
        );
        gsap.fromTo(
          c.querySelector(".card-art"),
          { yPercent: -6 },
          { yPercent: 6, ease: "none", scrollTrigger: { trigger: c, start: "top bottom", end: "bottom top", scrub: true } }
        );
        gsap.from(c.querySelectorAll("h3, p, ul, .mono"), {
          opacity: 0, y: 36, duration: 1, stagger: 0.04, ease: "power3.out",
          scrollTrigger: { trigger: c.querySelector("h3"), start: "top 88%" },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="work" ref={root} className="pad pb-[clamp(80px,12vw,180px)]">
      <div className="mb-16 flex items-end justify-between gap-6">
        <h2 className="display text-[clamp(56px,13vw,220px)]">Selected<br />work</h2>
        <p className="mono hidden max-w-[28ch] pb-2 text-right text-xs uppercase leading-relaxed text-mute md:block">
          Teasers only. Proprietary details shared on request.
        </p>
      </div>
      <div className="flex flex-col gap-28 md:gap-40">
        {projects.map((p) => (<Card key={p.id} p={p} />))}
      </div>
    </section>
  );
}
