"use client";

import { useState } from "react";
import { CONTACT } from "@/lib/data";

type State = "idle" | "sending" | "done" | "invalid" | "error" | "offline";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const MESSAGES: Record<Exclude<State, "idle" | "sending">, string> = {
  done: "Thank you — you're on the list. See you at the shala.",
  invalid: "Please enter a valid email address, like name@example.com.",
  error: "Something went wrong. Please try again in a moment.",
  offline: "Sign-ups open soon. Meanwhile, email us and we'll add you.",
};

export default function Subscribe() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<State>("idle");

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!EMAIL.test(email.trim())) return setState("invalid");
    setState("sending");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setState("done");
        setEmail("");
      } else if (data.error === "invalid-email") setState("invalid");
      else if (data.error === "not-configured") setState("offline");
      else setState("error");
    } catch {
      setState("error");
    }
  };

  const message = state === "idle" || state === "sending" ? "" : MESSAGES[state];
  const isError = state === "invalid" || state === "error";

  return (
    <form onSubmit={subscribe} noValidate>
      <label htmlFor="sub-email" className="block text-lg leading-snug text-white">
        Hear first about upcoming programs and special prices.
      </label>
      <div
        className={`mt-3 flex overflow-hidden rounded-full border bg-white/5 focus-within:border-gold ${
          isError ? "border-gold-soft" : "border-white/20"
        }`}
      >
        <input
          id="sub-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (state !== "sending") setState("idle");
          }}
          placeholder="your@email.com"
          size={1}
          aria-invalid={state === "invalid"}
          aria-describedby="sub-msg"
          className="w-full min-w-0 flex-1 bg-transparent px-5 py-3 text-white outline-none placeholder:text-white/55"
        />
        <button type="submit" disabled={state === "sending"} className="btn btn-gold m-1 py-2.5! disabled:opacity-70">
          {state === "sending" ? "…" : "Yeay"}
        </button>
      </div>
      <p id="sub-msg" role="status" aria-live="polite" className={`mt-2 min-h-5 text-sm ${isError ? "text-gold-soft" : "text-white/80"}`}>
        {message}
        {state === "offline" && (
          <>
            {" "}
            <a href={`mailto:${CONTACT.email}?subject=Subscribe&body=${encodeURIComponent(`Please add ${email} to the mailing list.`)}`} className="tap underline">
              Email us
            </a>
          </>
        )}
      </p>
    </form>
  );
}
