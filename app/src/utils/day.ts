import type { Check } from "../types/Check";

const TIME_ZONE = "Europe/Copenhagen";

// en-CA formats dates as YYYY-MM-DD.
const dayKeyFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

const longDayFormatter = new Intl.DateTimeFormat("da-DK", {
  timeZone: "UTC",
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

const timeFormatter = new Intl.DateTimeFormat("da-DK", {
  timeZone: TIME_ZONE,
  hour: "2-digit",
  minute: "2-digit",
});

const relativeFormatter = new Intl.RelativeTimeFormat("da", {
  numeric: "auto",
});

/** The farm-local day of `date` as YYYY-MM-DD. */
export const toDayKey = (date: Date) => dayKeyFormatter.format(date);

export const todayKey = () => toDayKey(new Date());

/** A day key as a UTC-midnight Date, so it formats to the same calendar day. */
const dayKeyToDate = (dayKey: string) => new Date(`${dayKey}T00:00:00Z`);

/** "Torsdag · 26. november 2026" */
export const formatDayLong = (dayKey: string) => {
  const parts = longDayFormatter.formatToParts(dayKeyToDate(dayKey));
  const weekday = parts.find((part) => part.type === "weekday")?.value ?? "";
  const rest = parts
    .filter((part) => part.type !== "weekday")
    .map((part) => part.value)
    .join("")
    .replace(/^[\s,]+/, "");
  return `${weekday.charAt(0).toUpperCase()}${weekday.slice(1)} · ${rest}`;
};

/** "07.42" */
export const formatTime = (iso: string) => timeFormatter.format(new Date(iso));

/** "i dag", "i går" or "26. nov." for a day key. */
export const formatDayShort = (dayKey: string) => {
  const today = todayKey();
  if (dayKey === today) return "i dag";
  const yesterday = toDayKey(new Date(Date.now() - 24 * 60 * 60 * 1000));
  if (dayKey === yesterday) return "i går";
  return new Intl.DateTimeFormat("da-DK", {
    timeZone: "UTC",
    day: "numeric",
    month: "short",
  }).format(dayKeyToDate(dayKey));
};

/** "for 24 minutter siden", "i går, 17.42", ... */
export const formatRelative = (iso: string, now = Date.now()) => {
  const date = new Date(iso);
  const minutes = Math.round((date.getTime() - now) / 60_000);
  if (minutes > -1) return "lige nu";
  if (minutes > -60) return relativeFormatter.format(minutes, "minute");
  const hours = Math.round(minutes / 60);
  if (toDayKey(date) === toDayKey(new Date(now)))
    return relativeFormatter.format(hours, "hour");
  return `${formatDayShort(toDayKey(date))}, ${formatTime(iso)}`;
};

/**
 * The latest check per area. Expects checks ordered newest first, as every
 * checks query returns them.
 */
export const latestCheckByArea = (checks: Check[]) => {
  const latest = new Map<string, Check>();
  for (const check of checks) {
    if (!latest.has(check.areaId)) latest.set(check.areaId, check);
  }
  return latest;
};
