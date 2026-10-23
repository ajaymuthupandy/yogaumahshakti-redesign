"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { waLink } from "@/lib/data";

gsap.registerPlugin(useGSAP);

const WORDS = ["Umah", "Shakti"];

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(".hero-media", { scale: 1.06, duration: 2.4, ease: "power3.out" })
        .from(".hero-char", { yPercent: 110, duration: 1.5, stagger: 0.045 }, 0.25)
        .from(".hero-rule", { scaleX: 0, duration: 1.6, ease: "power3.inOut" }, 0.7)
        .from(".hero-fade", { y: 24, autoAlpha: 0, duration: 1.2, stagger: 0.1 }, 0.9);

      // Gentle exit as the page scrolls on.
      gsap.to(".hero-copy", {
        yPercent: -14,
        autoAlpha: 0.25,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="top" data-nav="hero" className="relative h-svh min-h-[600px] overflow-hidden bg-night text-white">
      <div className="hero-media absolute inset-0">
        <Image
          src="/images/beginner-yoga-sanur.jpg"
          alt="A beginner yoga class meditating at the Umah Shakti shala in Sanur"
          fill
          preload
          sizes="100vw"
          className="drift object-cover object-[60%_35%]"
        />
      </div>
      {/* Shade: darkest behind the copy on the left, plus top (for the nav) and bottom */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,9,6,0.82)_0%,rgba(12,9,6,0.6)_42%,rgba(12,9,6,0.28)_75%,rgba(12,9,6,0.2)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.45)_0%,transparent_22%,transparent_70%,rgba(0,0,0,0.5)_100%)]" />

      <div className="hero-copy wrap relative flex h-full flex-col justify-center pb-[5vh] pt-[var(--nav-h)]">
        {/* Lower optical size + medium weight keeps Bodoni's hairlines visible at display size */}
        <h1 className="text-[min(23vw,14vh)] font-medium md:text-[clamp(4rem,min(13vw,21vh),12rem)] leading-[0.86] tracking-[-0.015em] [font-variation-settings:'opsz'_28] [text-shadow:0_2px_30px_rgba(0,0,0,0.35)]">
          {/* Real name for screen readers; the per-letter animation spans are hidden from them. */}
          <span className="sr-only">Umah Shakti</span>
          {WORDS.map((w, wi) => (
            <span key={w} aria-hidden className={`block overflow-hidden pb-[0.07em] ${wi === 1 ? "italic text-gold" : ""}`}>
              {w.split("").map((c, i) => (
                <span key={i} className="hero-char inline-block">
                  {c}
                </span>
              ))}
            </span>
          ))}
        </h1>

        <div className="hero-rule mt-[4vh] h-px origin-left bg-white/30" />

        <div className="mt-[3vh] flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
          <div className="hero-fade">
            <p className="max-w-lg text-xl leading-snug text-white md:text-2xl">
              A home to practise yoga in a Balinese family compound in <em className="text-gold-soft">Sanur, Bali</em>.
            </p>
            <p className="meta mt-3 text-white/70">Drop-in from IDR 90.000 · Yoga Alliance RYS 200</p>
          </div>
          <div className="hero-fade grid gap-3 sm:flex sm:flex-wrap">
            <a href="#schedule" className="btn btn-gold justify-center">
              See the schedule
            </a>
            <a
              href={waLink("Hi Umah Shakti! I'd like to book a class.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-line justify-center text-white"
            >
              Book on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
