"use client";

import { useState } from "react";

/** Wraps auto-moving content with a pause/play toggle (WCAG 2.2.2), usable on touch too. */
export default function Pausable({ className, label, children }: { className?: string; label: string; children: React.ReactNode }) {
  const [paused, setPaused] = useState(false);

  return (
    <div className={className} data-paused={paused}>
      {children}
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? `Play ${label}` : `Pause ${label}`}
        className="absolute bottom-4 right-4 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-night/70 text-white backdrop-blur transition-colors hover:border-gold hover:text-gold"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
          {paused ? <path d="M7 4.5v15l13-7.5z" /> : <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />}
        </svg>
      </button>
    </div>
  );
}
