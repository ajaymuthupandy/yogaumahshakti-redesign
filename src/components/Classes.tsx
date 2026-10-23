"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CLASSES, SCHEDULE, slotFor, waLink } from "@/lib/data";
import { useBaliToday } from "@/lib/bali";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Live list of today's classes at the shala (Bali time). */
function TodayCard() {
  const today = useBaliToday();
  const day = SCHEDULE.find((d) => d.day === (today ?? "Mon"))!;

  return (
    <div
      className={`relative w-full overflow-hidden bg-mist p-5 transition-opacity duration-700 lg:p-[clamp(1rem,2.4vh,1.5rem)] ${today ? "opacity-100" : "opacity-0"}`}
    >
      <Image
        src="/images/mandala.svg"
        alt=""
        width={180}
        height={180}
        aria-hidden
        className="spin-slow pointer-events-none absolute -right-12 -top-12 opacity-[0.12]"
      />
      <div className="relative flex items-baseline justify-between gap-4">
        <p className="text-xl leading-none text-ink md:text-2xl">Today at the shala</p>
        <p className="text-lg italic leading-none text-gold">{day.full}</p>
      </div>
      <ul className="relative mt-[1.8vh] border-t border-line">
        {day.slots.map((s) => (
          <li key={s.name + s.time} className="grid grid-cols-[auto_1fr] items-baseline gap-x-4 border-b border-line py-3 lg:py-[1.2vh]">
            <span className="tnum text-sm text-gold">{s.time.split(" – ")[0]}</span>
            <span>
              <span className="block text-lg leading-tight text-ink">{s.name}</span>
              <span className="block text-sm text-mute">{s.teacher}</span>
            </span>
          </li>
        ))}
      </ul>
      <div className="relative mt-[1.8vh] flex items-center justify-between gap-4">
        <a href="#schedule" className="tap link-gold meta whitespace-nowrap pb-1">
          <span className="lg:hidden">Full week</span>
          <span className="hidden lg:inline">See the full week</span> →
        </a>
        <span className="meta whitespace-nowrap text-mute lg:hidden">Swipe →</span>
      </div>
    </div>
  );
}

export default function Classes() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth;
        gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            refreshPriority: 1,
          },
        });
        gsap.to(".cls-progress", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${distance()}`, scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="classes" data-nav="light" className="relative h-svh min-h-[560px] overflow-hidden bg-white">
      <div
        ref={track}
        className="no-scrollbar flex h-full snap-x snap-mandatory scroll-px-5 items-stretch gap-4 overflow-x-auto px-5 md:scroll-px-10 pb-12 pt-[calc(var(--nav-h)+1.5rem)] md:px-10 lg:snap-none lg:overflow-visible lg:pb-[8vh] lg:pl-[max(2.5rem,calc((100vw-1360px)/2+2.5rem))] lg:pt-[calc(var(--nav-h)+3vh)]"
      >
        {/* Intro panel */}
        <div className="flex w-[82vw] shrink-0 snap-start flex-col justify-between pr-4 sm:w-[60vw] lg:w-[34vw] lg:pr-12">
          <h2 className="text-[clamp(3rem,min(6.4vw,10vh),6.5rem)] font-normal leading-[1.04] text-ink">
            Find your <em className="block pl-[1.25em] text-gold">practice</em>
          </h2>
          <div className="flex min-h-0 flex-1 items-center py-[4vh]">
            <TodayCard />
          </div>
          <div>
            <p className="max-w-sm text-xl leading-snug">
              Twelve drop-in classes, from a gentle first flow to flying in silk hammocks.
            </p>
            <div className="mt-[3vh] flex items-end gap-6 border-t border-line pt-[2.5vh]">
              <div>
                <p className="tnum text-5xl leading-none text-gold">90k</p>
                <p className="meta mt-2 text-mute">IDR per class</p>
              </div>
              <div>
                <p className="tnum text-5xl leading-none text-ink">12</p>
                <p className="meta mt-2 text-mute">Weekly classes</p>
              </div>
            </div>
          </div>
        </div>

        {CLASSES.map((c) => {
          const slot = slotFor(c.name);
          return (
            <article
              key={c.name}
              className="surface-dark group relative w-[72vw] shrink-0 snap-start overflow-hidden bg-night sm:w-[44vw] lg:w-[24vw] lg:min-w-[300px]"
            >
              <div className="relative h-full">
                <Image
                  src={`/images/${c.img}`}
                  alt={`${c.name} class at Umah Shakti`}
                  fill
                  sizes="(min-width:1024px) 26vw, 72vw"
                  className="object-cover transition-transform duration-[1.4s] ease-silk group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_40%,rgba(10,8,5,0.85)_100%)]" />
                <span className="meta absolute right-5 top-5 bg-white/90 px-3 py-1.5 text-ink">IDR {c.price}</span>
                <div className="over-photo absolute inset-x-5 bottom-5 text-white">
                  <h3 className="text-[clamp(1.6rem,2.2vw,2.2rem)] font-normal leading-none">{c.name}</h3>
                  {slot && (
                    <p className="mt-3 flex items-center gap-3 text-sm text-white/85">
                      <span className="h-px w-6 bg-gold transition-all duration-700 ease-silk group-hover:w-12" />
                      {slot.day} · {slot.time.split(" – ")[0]}
                    </p>
                  )}
                </div>
              </div>
            </article>
          );
        })}

        {/* Closing panel */}
        <a
          href={waLink("Hi Umah Shakti! Which class would you recommend for me?")}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex w-[72vw] shrink-0 snap-start flex-col items-center justify-center gap-6 bg-gold p-10 text-center text-ink sm:w-[44vw] lg:w-[24vw] lg:min-w-[300px]"
        >
          <Image src="/images/mandala.svg" alt="" width={96} height={96} className="spin-mid brightness-0 invert" />
          <p className="text-3xl leading-tight">Not sure where to begin?</p>
          <span className="btn btn-line text-ink group-hover:border-ink! group-hover:bg-ink! group-hover:text-white!">Ask us</span>
        </a>

        {/* Ends the scroll with the same margin it starts with (padding alone isn't scrollable here). */}
        <div aria-hidden className="hidden shrink-0 lg:block lg:w-[max(1.5rem,calc((100vw-1360px)/2+1.5rem))]" />
      </div>

      <div className="absolute inset-x-10 bottom-[4vh] hidden h-px bg-line lg:block">
        <div className="cls-progress h-full origin-left scale-x-0 bg-gold" />
      </div>
    </section>
  );
}
