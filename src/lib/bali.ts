import { useSyncExternalStore } from "react";
import { SCHEDULE, type Day } from "@/lib/data";

const DAYS = SCHEDULE.map((d) => d.day);

/** Weekday in Bali (WITA), so "today" matches the shala, not the visitor. */
function baliToday(): Day {
  const d = new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: "Asia/Makassar" }).format(new Date());
  return (DAYS.includes(d as Day) ? d : "Mon") as Day;
}

const noop = () => () => {};

/** Today's weekday in Bali; null during server render so static HTML never shows the wrong day. */
export function useBaliToday() {
  return useSyncExternalStore<Day | null>(noop, baliToday, () => null);
}
