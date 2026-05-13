"use client";

import { Mail, Shield, Wallet } from "./Icons";

export default function ChaosSection() {
  return (
    <section className="relative overflow-hidden py-10 lg:py-12 bg-bg" id="chaos">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center" data-reveal>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-ink h-display">
          Systems that never spoke
        </h2>
        <p className="mt-4 text-lg text-ink-dim max-w-2xl mx-auto">
          This is what juggling five different credit cards, collections, and loan payments looks like.
        </p>
      </div>

      <div className="relative mx-auto mt-10 lg:mt-12 w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex justify-center" data-reveal>
        <img 
          src="/section.png" 
          alt="Systems that never spoke" 
          className="w-full h-auto object-contain drop-shadow-2xl"
        />
      </div>
    </section>
  );
}
