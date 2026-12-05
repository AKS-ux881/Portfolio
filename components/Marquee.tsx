"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { marqueeA, marqueeB } from "@/lib/content";

function Row({ items, dir, outline }: { items: string[]; dir: 1 | -1; outline?: boolean }) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = track.current!;
    let x = 0;
    let boost = 0;
    const base = 60 * dir; // px per second
    const half = () => el.scrollWidth / 2;

    const tick = () => {
      const dt = gsap.ticker.deltaRatio() / 60;
      boost += (0 - boost) * 0.06;
      x -= (base + boost * dir) * dt;
      const h = half();
      if (h > 0) x = gsap.utils.wrap(-h, 0, x);
      el.style.transform = `translate3d(${x}px,0,0)`;
    };
    gsap.ticker.add(tick);
    const st = ScrollTrigger.create({
      onUpdate: (self) => { boost = gsap.utils.clamp(-900, 900, self.getVelocity() * 0.35); },
    });
    return () => { gsap.ticker.remove(tick); st.kill(); };
  }, [dir]);

  const content = [...items, ...items];
  return (
    <div className="overflow-hidden py-2">
      <div ref={track} className="marquee-track">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {content.map((t, i) => (
              <span
                key={`${k}-${i}`}
                className="display flex items-center gap-8 pr-8 text-[clamp(48px,9vw,150px)]"
                style={outline ? { color: "transparent", WebkitTextStroke: "1.5px #efece4" } : undefined}
              >
                {t}
                <span className="inline-block h-[0.18em] w-[0.18em] rounded-full bg-volt" style={{ WebkitTextStroke: 0 }} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Marquee() {
  return (
    <section aria-label="Skills and focus areas" className="border-y border-bone/10 py-6">
      <Row items={marqueeA} dir={1} />
      <Row items={marqueeB} dir={-1} outline />
    </section>
  );
}
