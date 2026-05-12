"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "./Icons";

export default function MobileCTA() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`mobile-cta transition-all duration-500 ${
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6 pointer-events-none"
      }`}
    >
      <a
        href="#demo"
        className="btn-primary w-full justify-center shadow-[0_24px_60px_-20px_rgba(16,242,156,0.6)]"
      >
        Start Free Demo
        <ArrowRight width={16} height={16} />
      </a>
    </div>
  );
}
