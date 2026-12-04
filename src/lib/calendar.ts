import data from "@/data/calendar.json";
import type { CalendarData, VoidPeriod } from "./types";

const calendar = data as unknown as CalendarData;

export const MONTHS = [
  "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
  "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık",
];
export const WEEKDAYS_SHORT = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];
export const WEEKDAYS_LONG = [
  "Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi",
];

// Türkiye sabit UTC+3 kullanır. Tüm tarih işlemleri bu farkla yapılır.
const OFFSET_MS = 3 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

export const pad = (n: number) => String(n).padStart(2, "0");

export function istanbulParts(d: Date) {
  const t = new Date(d.getTime() + OFFSET_MS);
  return {
    year: t.getUTCFullYear(),
    month: t.getUTCMonth() + 1,
    day: t.getUTCDate(),
    hour: t.getUTCHours(),
    minute: t.getUTCMinutes(),
  };
}

export const dateKey = (y: number, m: number, d: number) =>
  `${y}-${pad(m)}-${pad(d)}`;

export function keyOf(d: Date) {
  const p = istanbulParts(d);
  return dateKey(p.year, p.month, p.day);
}

export function timeOf(iso: string) {
  const p = istanbulParts(new Date(iso));
  return `${pad(p.hour)}:${pad(p.minute)}`;
}

export function dayLabel(key: string) {
  const [, m, d] = key.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]}`;
}

export function weekdayName(key: string) {
  const [y, m, d] = key.split("-").map(Number);
  return WEEKDAYS_LONG[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
}

export function isMonthPublished(ym: string) {
  return calendar.months.some((m) => m.month === ym && m.status === "published");
}

export type Segment = {
  period: VoidPeriod;
  kind: "start" | "continues";
  overnight: boolean;
};

// Verilen güne denk gelen Ay Boşlukta parçaları.
// Gece yarısını aşan kayıt, başladığı güne "start", ertesi güne "continues" olarak yazılır.
export function segmentsForDay(key: string): Segment[] {
  const dayStart = new Date(`${key}T00:00:00+03:00`).getTime();
  const dayEnd = dayStart + DAY_MS;
  const out: Segment[] = [];
  for (const p of calendar.voidPeriods) {
    if (p.status !== "published") continue;
    const s = new Date(p.start).getTime();
    const e = new Date(p.end).getTime();
    if (s < dayEnd && e > dayStart) {
      out.push({
        period: p,
        kind: s >= dayStart ? "start" : "continues",
        overnight: keyOf(new Date(p.end)) !== keyOf(new Date(p.start)),
      });
    }
  }
  return out.sort(
    (a, b) =>
      new Date(a.period.start).getTime() - new Date(b.period.start).getTime()
  );
}

export type DayStatus = "pending" | "none" | "void";

// pending: ay henüz yayınlanmadı ("henüz girilmedi")
// none: ay yayında ama o gün Ay Boşlukta yok
export function dayStatus(key: string): DayStatus {
  if (!isMonthPublished(key.slice(0, 7))) return "pending";
  return segmentsForDay(key).length ? "void" : "none";
}

export function noteForDay(key: string): string | null {
  const n = calendar.dailyNotes.find(
    (x) => x.date === key && x.status === "published"
  );
  return n ? n.text.tr : null;
}

export type TodayStatus =
  | { state: "pending"; key: string }
  | { state: "none"; key: string }
  | {
      state: "active" | "upcoming" | "ended";
      key: string;
      period: VoidPeriod;
    };

export function todayStatus(now: Date): TodayStatus {
  const key = keyOf(now);
  if (dayStatus(key) === "pending") return { state: "pending", key };
  const segs = segmentsForDay(key);
  if (!segs.length) return { state: "none", key };
  const t = now.getTime();
  const active = segs.find(
    (s) =>
      new Date(s.period.start).getTime() <= t &&
      t < new Date(s.period.end).getTime()
  );
  if (active) return { state: "active", key, period: active.period };
  const upcoming = segs.find((s) => new Date(s.period.start).getTime() > t);
  if (upcoming) return { state: "upcoming", key, period: upcoming.period };
  return { state: "ended", key, period: segs[segs.length - 1].period };
}

// Ay evresi: bilinen bir yeni ay anından (6 Ocak 2000) sinodik ay süresiyle hesaplanır.
const SYNODIC = 29.530588853;
const REF_NEW_MOON = Date.UTC(2000, 0, 6, 18, 14);

export function moonPhase(d: Date) {
  const age =
    ((((d.getTime() - REF_NEW_MOON) / DAY_MS) % SYNODIC) + SYNODIC) % SYNODIC;
  const p = age / SYNODIC;
  let name = "Yeni Ay";
  if (age >= 1.85 && age < 5.54) name = "Büyüyen Hilal";
  else if (age < 9.23) name = "İlk Dördün";
  else if (age < 12.91) name = "Büyüyen Şişkin Ay";
  else if (age < 16.61) name = "Dolunay";
  else if (age < 20.3) name = "Küçülen Şişkin Ay";
  else if (age < 23.99) name = "Son Dördün";
  else if (age < 27.68) name = "Küçülen Hilal";
  return { p, name };
}

export function addDays(key: string, n: number) {
  const [y, m, d] = key.split("-").map(Number);
  const t = new Date(Date.UTC(y, m - 1, d) + n * DAY_MS);
  return dateKey(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate());
}

export const MIN_YEAR = 2026;

export function periodsForMonth(year: number, month: number) {
  const start = new Date(`${dateKey(year, month, 1)}T00:00:00+03:00`).getTime();
  const nextKey = month === 12 ? dateKey(year + 1, 1, 1) : dateKey(year, month + 1, 1);
  const end = new Date(`${nextKey}T00:00:00+03:00`).getTime();
  return calendar.voidPeriods
    .filter(
      (p) =>
        p.status === "published" &&
        new Date(p.start).getTime() < end &&
        new Date(p.end).getTime() > start
    )
    .sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());
}

// Tarayıcıdaki geri sayım şeridi için sade liste: [başlangıç ms, bitiş ms, sonraki burç]
export function compactPeriods(): [number, number, string][] {
  return calendar.voidPeriods
    .filter((p) => p.status === "published")
    .map((p): [number, number, string] => [
      new Date(p.start).getTime(),
      new Date(p.end).getTime(),
      p.nextSign ?? "",
    ])
    .sort((a, b) => a[0] - b[0]);
}
