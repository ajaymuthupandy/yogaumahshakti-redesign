"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { NAV, CONTACT, waLink } from "@/lib/data";
import { lockScroll } from "@/lib/lenis";

type Tone = "hero" | "light" | "mist" | "dark";

// The bar takes the exact colour of the section beneath it, so it never reads as a layer on top.
const TONES: Record<Tone, { bar: string; link: string; active: string; btn: string; icon: string; whiteLogo: boolean }> = {
  hero: { bar: "bg-transparent", link: "text-white/85 hover:text-white", active: "text-gold-soft!", btn: "btn-line text-white", icon: "text-white", whiteLogo: true },
  light: { bar: "bg-white", link: "text-ink/85 hover:text-gold-deep", active: "text-gold-ink!", btn: "btn-gold", icon: "text-ink", whiteLogo: false },
  mist: { bar: "bg-mist", link: "text-ink/85 hover:text-gold-deep", active: "text-gold-ink!", btn: "btn-gold", icon: "text-ink", whiteLogo: false },
  dark: { bar: "bg-night", link: "text-white/80 hover:text-white", active: "text-gold!", btn: "btn-gold", icon: "text-white", whiteLogo: false },
};

export default function Nav() {
  const [tone, setTone] = useState<Tone>("hero");
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      // Probe the middle of the bar: --nav-h is in rem, so half of it in px is rem × 8.
      const probe = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-h")) || 4) * 8;
      // Last match wins, so a nested zone (e.g. the skyline strip) beats its parent.
      let hit: HTMLElement | null = null;
      document.querySelectorAll<HTMLElement>("[data-nav]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= probe && r.bottom > probe) hit = el;
      });
      const el = hit as HTMLElement | null;
      setTone(((el?.dataset.nav as Tone) ?? "light") || "light");
      setActive(el?.id ?? "");
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    lockScroll(open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const t = TONES[tone];

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 h-[var(--nav-h)] transition-colors duration-300 ${t.bar}`}>
        <div className="wrap flex h-full items-center justify-between gap-6">
          <a href="#top" aria-label="Umah Shakti Yoga, back to top" className="tap relative block h-9 w-[142px] md:h-10 md:w-[158px]">
            <Image
              src="/images/logo-umah-shakti-white.svg"
              alt="Umah Shakti"
              fill
              preload
              className={`object-contain object-left transition-opacity duration-300 ${t.whiteLogo ? "opacity-100" : "opacity-0"}`}
            />
            <Image
              src="/images/logo-umah-shakti.svg"
              alt=""
              fill
              className={`object-contain object-left transition-opacity duration-300 ${t.whiteLogo ? "opacity-0" : "opacity-100"}`}
            />
          </a>

          <nav className="hidden items-center gap-6 lg:flex xl:gap-9" aria-label="Primary">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                aria-current={active === n.id ? "location" : undefined}
                className={`navtype relative transition-colors duration-300 after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-left after:bg-gold after:transition-transform after:duration-500 ${
                  active === n.id ? `${t.active} after:scale-x-100` : "after:scale-x-0 hover:after:scale-x-100"
                } ${t.link}`}
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {/* Booking starts by picking a class, so this goes to the schedule. */}
            <a href="#schedule" className={`btn hidden px-5! py-2.5! lg:inline-flex ${t.btn}`}>
              <span className="xl:hidden">Book</span>
              <span className="hidden xl:inline">Book a class</span>
            </a>
            <a
              href={waLink("Hi Umah Shakti!")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with us on WhatsApp"
              className="tap grid h-10 w-10 place-items-center rounded-full bg-gold lg:hidden"
            >
              <Image src="/images/whatsapp-logo.svg" alt="" width={18} height={18} className="brightness-0" />
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className={`flex h-11 w-11 flex-col items-center justify-center gap-1.5 lg:hidden ${t.icon}`}
            >
              <span className="h-px w-6 bg-current" />
              <span className="h-px w-4 self-end bg-current" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[60] flex flex-col overflow-hidden bg-night text-white transition-[clip-path] duration-700 ease-silk lg:hidden ${
          open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"
        }`}
        aria-hidden={!open}
      >
        <div className="wrap flex h-[var(--nav-h)] shrink-0 items-center justify-between">
          <Image src="/images/logo-umah-shakti.svg" alt="Umah Shakti" width={142} height={36} />
          <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="relative h-11 w-11">
            <span className="absolute left-1/2 top-1/2 h-px w-6 -translate-x-1/2 rotate-45 bg-white" />
            <span className="absolute left-1/2 top-1/2 h-px w-6 -translate-x-1/2 -rotate-45 bg-white" />
          </button>
        </div>
        <nav className="wrap flex flex-1 flex-col justify-center gap-1" aria-label="Mobile">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              onClick={() => setOpen(false)}
              className="group flex items-baseline border-b border-white/10 py-3 text-[clamp(2rem,9vw,3.25rem)] leading-none"
            >
              <span className={`transition-colors group-hover:text-gold ${active === n.id ? "text-gold" : ""}`}>{n.label}</span>
            </a>
          ))}
        </nav>
        <div className="wrap flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-white/75">
          <a href={`mailto:${CONTACT.email}`} className="tap">
            {CONTACT.email}
          </a>
          <a href={CONTACT.whatsapp} className="tap text-gold">
            <span className="font-extrabold">+</span>
            {CONTACT.phone.slice(1)}
          </a>
        </div>
        <Image
          src="/images/mandala.svg"
          alt=""
          width={420}
          height={420}
          className="spin-slow pointer-events-none absolute -bottom-32 -right-32 opacity-10"
        />
      </div>
    </>
  );
}
