"use client";

import { useState } from "react";
import Image from "next/image";
import { PROGRAMS, waLink } from "@/lib/data";

export default function Programs() {
  const [active, setActive] = useState(0);
  const current = PROGRAMS[active];

  return (
    <section id="programs" data-nav="light" className="sec bg-white fit:h-svh">
      <div className="wrap grid h-full gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Heading + preview of the program under the pointer */}
        <div className="flex min-h-0 flex-col gap-6 lg:col-span-5" data-reveal>
          <h2 className="text-[clamp(2.75rem,min(5.6vw,9vh),5.75rem)] font-normal leading-[1.04] text-ink">
            Retreats <em className="text-gold">&amp;</em> immersions
          </h2>
          <p className="max-w-sm text-lg leading-snug">
            Workshops, immersions and Balinese ceremonies, hosted at our shala. New dates open through the year.
          </p>
          <div className="relative aspect-[16/10] overflow-hidden bg-night fit:aspect-auto fit:min-h-0 fit:flex-1">
            {PROGRAMS.map((p, i) => (
              <Image
                key={p.img}
                src={`/images/${p.img}`}
                alt={i === active ? p.name : ""}
                fill
                sizes="(min-width:1024px) 38vw, 100vw"
                className={`object-cover transition-[opacity,transform] duration-700 ease-silk ${
                  i === active ? "scale-100 opacity-100" : "scale-105 opacity-0"
                }`}
              />
            ))}
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(10,8,5,0.75))]" />
            <p className="over-photo absolute bottom-4 left-5 right-5 text-white">
              <span className="block text-lg leading-tight">{current.name}</span>
              <span className="meta mt-1 block text-white/90">
                {current.length} · {current.place}
              </span>
            </p>
          </div>
        </div>

        {/* Compact list: rows share the full height */}
        <ul className="flex flex-col border-b border-line lg:col-span-7">
          {PROGRAMS.map((p, i) => (
            <li key={p.name} className="flex-1">
              <a
                href={waLink(`Hi Umah Shakti! I'm interested in: ${p.name}. When is the next date?`)}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`group grid h-full grid-cols-[1fr_auto] items-center gap-x-4 border-t border-line px-1 py-3 transition-colors fit:py-[clamp(0.3rem,1vh,0.75rem)] duration-500 md:px-4 ${
                  i === active ? "bg-gold-pale/70" : ""
                }`}
              >
                <span className="min-w-0">
                  <span
                    className={`block text-[clamp(1.05rem,min(1.75vw,2.8vh),1.65rem)] leading-tight text-ink transition-transform duration-500 ease-silk ${
                      i === active ? "md:translate-x-2" : ""
                    }`}
                  >
                    {p.name}
                  </span>
                  <span className="block text-[0.82rem] leading-snug text-mute">
                    {p.length} · {p.place}
                  </span>
                </span>
                <span className="tnum text-right text-ink">
                  <span className="text-sm text-mute">IDR </span>
                  {p.price}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
