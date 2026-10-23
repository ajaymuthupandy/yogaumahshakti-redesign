"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { CONTACT } from "@/lib/data";
import { lockScroll } from "@/lib/lenis";

const EXPLORE = [
  { label: "Yoga Studio", img: "yoga-studio.jpg" },
  { label: "Our Team", img: "umah-shakti-team.jpg" },
  { label: "Accessories", img: "accessories.jpg" },
  { label: "Kantin", img: "kantin.jpg" },
];

export default function Shala() {
  const [play, setPlay] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    lockScroll(play);
    // While the video is open, everything else on the page is inert (unreachable by Tab or screen readers).
    document.querySelectorAll<HTMLElement>("body > *:not([data-video-dialog])").forEach((el) => {
      el.inert = play;
    });
    if (play) {
      wasOpen.current = true;
      closeBtn.current?.focus();
    } else if (wasOpen.current) {
      // Hand focus back to the button that opened the video.
      trigger.current?.focus({ preventScroll: true });
    }
    const onKey = (e: KeyboardEvent) => {
      if (play && e.key === "Escape") setPlay(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [play]);

  return (
    <section id="shala" data-nav="dark" className="grid bg-night pt-[var(--nav-h)] text-white lg:grid-cols-2 fit:h-svh">
      {/* Video poster */}
      <button
        ref={trigger}
        type="button"
        onClick={() => setPlay(true)}
        aria-label="Play: One minute with us"
        className="group relative min-h-[56vh] overflow-hidden text-left lg:min-h-[80vh] fit:min-h-0"
      >
        <div data-parallax="4" className="absolute -inset-y-[5%] inset-x-0">
          <Image
            src="/images/our-shala.jpg"
            alt="The open wooden shala surrounded by garden"
            fill
            sizes="(min-width:1024px) 50vw, 100vw"
            className="object-cover transition-transform duration-[1.6s] ease-silk group-hover:scale-105"
          />
        </div>
        <div className="absolute inset-0 bg-black/35 transition-colors duration-700 group-hover:bg-black/20" />
        <span className="absolute left-1/2 top-1/2 grid h-40 w-40 -translate-x-1/2 -translate-y-1/2 place-items-center md:h-48 md:w-48">
          <svg viewBox="0 0 200 200" className="spin-mid absolute inset-0 h-full w-full" aria-hidden>
            <defs>
              <path id="ring" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
            </defs>
            <text className="fill-white text-[13.5px] uppercase tracking-[0.24em]">
              <textPath href="#ring">One minute with us · One minute with us ·</textPath>
            </text>
          </svg>
          <span className="grid h-20 w-20 place-items-center rounded-full bg-gold transition-transform duration-500 ease-silk group-hover:scale-110 md:h-24 md:w-24">
            <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-ink" aria-hidden>
              <path d="M7 4.5v15l13-7.5z" />
            </svg>
          </span>
        </span>
      </button>

      {/* Copy + explore */}
      <div className="flex min-h-0 flex-col gap-8 px-5 py-12 md:px-14 xl:px-20 fit:gap-[4vh] fit:py-[clamp(1.5rem,4vh,3rem)]">
        <div data-reveal>
          <h2 className="text-[clamp(2.5rem,min(4.4vw,7.5vh),4.4rem)] font-normal leading-[1.04]">
            Relaxing your mind with <em className="text-gold">Umah Shakti</em>
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/75">
            Our shala is a wooden deck at the heart of a Balinese family compound, beside the family temple and wrapped in
            garden — away from the tourist trail, close to real island life.
          </p>
          <a href={CONTACT.maps} target="_blank" rel="noopener noreferrer" className="tap link-gold meta mt-5 inline-block pb-1">
            Directions to our shala →
          </a>
        </div>

        <div className="grid grid-cols-2 gap-3 fit:min-h-0 fit:flex-1 fit:grid-rows-2" data-stagger>
          {EXPLORE.map((e) => (
            <figure key={e.label} className="group relative aspect-[4/3] overflow-hidden fit:aspect-auto">
              <Image
                src={`/images/${e.img}`}
                alt={e.label}
                fill
                sizes="(min-width:1024px) 22vw, 50vw"
                className="object-cover transition-transform duration-1000 ease-silk group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(0,0,0,0.75))]" />
              <figcaption className="over-photo absolute bottom-3 left-4 text-lg font-medium md:text-xl">{e.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      {play &&
        createPortal(
        <div
          ref={dialog}
          data-video-dialog
          role="dialog"
          aria-modal="true"
          aria-label="One minute with us"
          className="fixed inset-0 z-[70] grid place-items-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setPlay(false)}
        >
          {/* Focus guards: Tab past either end (including out of the video) wraps back to Close. */}
          <span tabIndex={0} aria-hidden onFocus={() => closeBtn.current?.focus()} />
          <button
            ref={closeBtn}
            type="button"
            onClick={() => setPlay(false)}
            aria-label="Close video"
            className="meta absolute right-3 top-3 inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full px-4 text-white/85 transition-colors hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
          >
            Close <span aria-hidden>✕</span>
          </button>
          <div className="aspect-video w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <iframe
              className="h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${CONTACT.youtubeId}?autoplay=1&rel=0`}
              title="One minute with Umah Shakti"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          </div>
          <span tabIndex={0} aria-hidden onFocus={() => closeBtn.current?.focus()} />
        </div>,
          document.body,
        )}
    </section>
  );
}
