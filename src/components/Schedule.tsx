"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { CLASSES, SCHEDULE, priceFor, waLink, type Day } from "@/lib/data";
import { useBaliToday } from "@/lib/bali";

export default function Schedule() {
  const today = useBaliToday();
  const [chosen, setPick] = useState<Day | null>(null);
  const pick = chosen ?? today ?? "Mon";

  const picked = SCHEDULE.find((d) => d.day === pick)!;
  const tabs = useRef<HTMLDivElement>(null);

  // Keep the selected day chip in view (scrolls only the chip row, never the page).
  useEffect(() => {
    const row = tabs.current;
    const chip = row?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!row || !chip) return;
    row.scrollTo({ left: chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2, behavior: chosen ? "smooth" : "auto" });
  }, [pick, chosen]);

  return (
    <section id="schedule" data-nav="mist" className="sec flex min-h-svh flex-col bg-mist fit:h-svh">
      <div className="wrap flex flex-1 flex-col fit:min-h-0">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between" data-reveal>
          <h2 className="text-[clamp(2.75rem,min(5.6vw,9vh),5.5rem)] font-normal leading-[1.04] text-ink">
            The week at <em className="text-gold">the shala</em>
          </h2>
          <div className="flex flex-col gap-4 md:items-end md:text-right">
            <p className="max-w-xs text-lg leading-snug">Mornings at 08.30, evenings at 18.00. Reserve your mat ahead.</p>
            <a
              href={waLink("Hi Umah Shakti! I'd like to reserve a mat.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold self-start md:self-end"
            >
              Reserve a mat
            </a>
          </div>
        </div>

        {/* Mobile: day tabs */}
        <div ref={tabs} className="no-scrollbar -mx-5 mt-8 flex gap-2 overflow-x-auto px-5 md:hidden" role="tablist">
          {SCHEDULE.map((d) => (
            <button
              key={d.day}
              role="tab"
              aria-selected={pick === d.day}
              onClick={() => setPick(d.day)}
              className={`relative min-w-14 shrink-0 rounded-full border px-4 py-2.5 text-base transition-colors ${
                pick === d.day ? "border-gold bg-gold text-ink" : "border-line bg-white text-ink"
              }`}
            >
              {d.day}
              {today === d.day && <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-ink" />}
            </button>
          ))}
        </div>
        <div className="mt-4 flex flex-1 flex-col gap-3 md:hidden">
          {picked.slots.map((s) => (
            <SlotCard key={s.name + s.time} {...s} />
          ))}
        </div>

        {/* Desktop: full week, stretched to fill the screen */}
        <div className="mt-10 hidden min-h-[340px] flex-1 grid-cols-7 gap-px overflow-hidden bg-line md:grid fit:mt-[4vh]" data-stagger>
          {SCHEDULE.map((d) => {
            const isToday = today === d.day;
            return (
              <div key={d.day} className={`flex flex-col ${isToday ? "surface-dark bg-ink text-white" : "bg-white"}`}>
                <div className="flex items-baseline justify-between px-4 pb-3 pt-5 lg:px-5">
                  <span className={`text-2xl italic lg:text-3xl ${isToday ? "text-gold" : "text-ink"}`}>{d.day}</span>
                  {isToday && <span className="meta text-gold">Today</span>}
                </div>
                <div className="flex flex-1 flex-col">
                  {d.slots.map((s) => (
                    <div
                      key={s.name + s.time}
                      className={`flex flex-1 flex-col justify-center border-t px-4 py-5 lg:px-5 ${isToday ? "border-white/10" : "border-line"}`}
                    >
                      <p className="tnum text-[0.95rem] text-gold">{s.time}</p>
                      <p className={`mt-2 text-balance text-xl leading-tight lg:text-[1.4rem] ${isToday ? "text-white" : "text-ink"}`}>{s.name}</p>
                      <p className={`mt-1.5 text-[0.95rem] ${isToday ? "text-white/75" : "text-mute"}`}>{s.teacher}</p>
                      <p className={`meta tnum mt-3 ${isToday ? "text-white/60" : "text-mute"}`}>IDR {priceFor(s.name)}</p>
                    </div>
                  ))}
                  {d.slots.length === 1 && (
                    <div className={`flex flex-1 flex-col items-center justify-center gap-2 border-t px-4 py-5 ${isToday ? "border-white/10" : "border-line"}`}>
                      <Image src="/images/mandala.svg" alt="" width={36} height={36} className="opacity-40" />
                      <p className="text-[0.95rem] italic text-mute">No evening class</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function SlotCard({ time, name, teacher }: { time: string; name: string; teacher: string }) {
  const img = CLASSES.find((c) => c.name === name)?.img;
  return (
    <div className="surface-dark over-photo relative flex min-h-[150px] flex-1 flex-col justify-end overflow-hidden bg-night p-5 text-white">
      {img && <Image src={`/images/${img}`} alt="" fill sizes="100vw" className="object-cover" />}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.05)_30%,rgba(10,8,5,0.82))]" />
      <div className="relative flex items-end justify-between gap-4">
        <div>
          <p className="text-2xl leading-tight">{name}</p>
          <p className="mt-1 text-sm text-white/85">{teacher}</p>
        </div>
        <p className="tnum shrink-0 text-right text-sm text-gold-soft">{time}</p>
      </div>
    </div>
  );
}
