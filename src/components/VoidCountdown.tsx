"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type P = [number, number, string];

const MONTHS = [
  "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
  "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık",
];
const p2 = (n: number) => String(n).padStart(2, "0");

// Türkiye saati (UTC+3) bileşenleri
function ist(ms: number) {
  const t = new Date(ms + 3 * 3600 * 1000);
  return {
    y: t.getUTCFullYear(),
    m: t.getUTCMonth() + 1,
    d: t.getUTCDate(),
    hh: p2(t.getUTCHours()),
    mm: p2(t.getUTCMinutes()),
  };
}

function duration(ms: number) {
  const total = Math.max(1, Math.ceil(ms / 60000));
  const d = Math.floor(total / 1440);
  const h = Math.floor((total % 1440) / 60);
  const m = total % 60;
  if (d > 0) return h > 0 ? `${d} gün ${h} sa` : `${d} gün`;
  if (h > 0) return `${h} sa ${m} dk`;
  return `${m} dk`;
}

function stamp(ms: number, nowMs: number) {
  const a = ist(ms);
  const b = ist(nowMs);
  const sameDay = a.y === b.y && a.m === b.m && a.d === b.d;
  return sameDay
    ? `${a.hh}:${a.mm}`
    : `${a.d} ${MONTHS[a.m - 1]} ${a.hh}:${a.mm}`;
}

export default function VoidCountdown({ periods }: { periods: P[] }) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    let offset = 0;
    // Yerel testte adrese ?tarih=2027-01-08T10:00 yazınca o an "şimdi" sayılır.
    if (process.env.NODE_ENV !== "production") {
      const t = new URLSearchParams(window.location.search).get("tarih");
      const m = t ? /^(\d{4}-\d{2}-\d{2})(?:T(\d{2}:\d{2}))?$/.exec(t) : null;
      if (m) {
        const fake = new Date(`${m[1]}T${m[2] ?? "12:00"}:00+03:00`).getTime();
        if (!isNaN(fake)) offset = fake - Date.now();
      }
    }
    const tick = () => setNow(Date.now() + offset);
    tick();
    const id = setInterval(tick, 5000);
    return () => clearInterval(id);
  }, []);

  if (now === null) {
    return <div className="h-10 border-b border-line" aria-hidden="true" />;
  }

  const active = periods.find(([s, e]) => s <= now && now < e);
  const upcoming = active ? undefined : periods.find(([s]) => s > now);
  if (!active && !upcoming) return null;

  const target = active ?? upcoming!;
  const day = ist(active ? now : target[0]);
  const href = `/takvim/${day.y}/${p2(day.m)}/${p2(day.d)}`;

  const label = active
    ? "Ay Boşlukta · bitişine kalan süre"
    : "Ay Boşlukta'ya kalan süre";
  const value = duration((active ? target[1] : target[0]) - now);
  const extra = active
    ? `Bitiş ${stamp(target[1], now)}${target[2] ? ` · ${target[2]} burcuna geçiyor` : ""}`
    : `Başlangıç ${stamp(target[0], now)}`;

  return (
    <div className="border-b border-line bg-violet/60">
      <Link
        href={href}
        className="mx-auto flex min-h-10 max-w-[1120px] flex-wrap items-center justify-center gap-x-4 gap-y-0.5 px-6 py-2 text-[13px] text-[#c3c9d8] hover:text-silver"
      >
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-silver" />
          {label}
        </span>
        <span className="font-serif text-lg text-[#f1f3f8]">{value}</span>
        <span className="text-muted">{extra}</span>
      </Link>
    </div>
  );
}
