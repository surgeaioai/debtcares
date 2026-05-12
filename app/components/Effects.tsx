"use client";

import { useEffect } from "react";

/**
 * Cursor glow follower + scroll-reveal observer.
 * Mounts once at the root of the page.
 */
export default function Effects() {
  useEffect(() => {
    // ----- Cursor glow follower -----
    const glow = document.createElement("div");
    glow.className = "cursor-glow";
    glow.style.opacity = "0";
    document.body.appendChild(glow);

    let raf = 0;
    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let cx = tx;
    let cy = ty;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      glow.style.opacity = "1";
    };
    const tick = () => {
      cx += (tx - cx) * 0.12;
      cy += (ty - cy) * 0.12;
      glow.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(tick);

    // Disable on touch
    const isTouch = matchMedia("(pointer: coarse)").matches;
    if (isTouch) glow.style.display = "none";

    // ----- Scroll reveal -----
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const delay = el.dataset.revealDelay ?? "0";
            el.style.transitionDelay = `${delay}ms`;
            el.setAttribute("data-reveal", "in");
            io.unobserve(el);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      io.disconnect();
      glow.remove();
    };
  }, []);

  return null;
}
