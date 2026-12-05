"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Cursor() {
  const root = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    document.body.classList.add("has-cursor");
    const el = root.current!;
    gsap.set(el, { xPercent: 0, opacity: 0 });
    const qx = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3" });
    const qy = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3" });

    const move = (e: MouseEvent) => {
      el.style.opacity = "1";
      qx(e.clientX);
      qy(e.clientY);
    };
    const over = (e: MouseEvent) => {
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor], a, button");
      el.classList.remove("is-view", "is-link");
      if (!t) return;
      const kind = t.dataset.cursor;
      if (kind === "view") {
        el.classList.add("is-view");
        if (label.current) label.current.textContent = t.dataset.cursorLabel || "View";
      } else {
        el.classList.add("is-link");
      }
    };
    const leave = () => { el.style.opacity = "0"; };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    document.addEventListener("mouseleave", leave);
    return () => {
      document.body.classList.remove("has-cursor");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      document.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <div ref={root} className="cursor" aria-hidden="true" style={{ opacity: 0 }}>
      <div className="cursor-dot"><span ref={label} className="cursor-label">View</span></div>
    </div>
  );
}
