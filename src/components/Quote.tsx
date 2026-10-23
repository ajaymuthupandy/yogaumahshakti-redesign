"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const QUOTE =
  "Yoga practice gives us chances to experience many different meanings of yoga. In our practice we concentrate on the body, the breath and the mind.";

export default function Quote() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(
        ".q-word",
        { opacity: 0.6 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: "none",
          scrollTrigger: { trigger: ".q-text", start: "top 90%", end: "bottom 72%", scrub: true },
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} data-nav="light" className="relative bg-white py-12 md:py-16">
      <div className="wrap">
        <figure className="relative overflow-hidden bg-mist px-6 py-12 md:px-20 md:py-16">
          <Image
            src="/images/mandala.svg"
            alt=""
            width={360}
            height={360}
            aria-hidden
            className="spin-slow pointer-events-none absolute -left-24 -top-24 w-72 opacity-[0.08] md:w-[360px]"
          />
          <div className="relative grid items-end gap-8 md:grid-cols-[1fr_auto] md:gap-16">
            <blockquote className="q-text text-[clamp(1.55rem,3.1vw,2.75rem)] leading-[1.22] text-ink">
              <span className="text-gold">“</span>
              {QUOTE.split(" ").map((w, i) => (
                <span key={i} className="q-word">
                  {w}{" "}
                </span>
              ))}
              <span className="text-gold">”</span>
            </blockquote>
            <figcaption className="flex items-center gap-4 md:flex-col md:items-end">
              <span className="h-px w-16 bg-gold md:w-24" />
              <span className="meta text-mute">Krishnamacharya</span>
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}
