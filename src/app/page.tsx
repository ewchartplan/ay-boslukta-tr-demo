import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import JsonLd from "@/components/JsonLd";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import MoonPhase from "@/components/MoonPhase";
import MonthCalendar from "@/components/MonthCalendar";
import MonthList from "@/components/MonthList";
import {
  dayLabel, istanbulParts, keyOf, moonPhase, noteForDay,
  timeOf, todayStatus, weekdayName,
} from "@/lib/calendar";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: "Ay Boşlukta Takvimi ve Saatleri | Ay Boşlukta TR" },
  description:
    "Bugün Ay Boşlukta mı? Başlangıç ve bitiş saatleri, günlük astrolojik yorum ve aylık Ay Boşlukta takvimi.",
  alternates: { canonical: "/" },
};

const HEADLINES = {
  active: "Ay şu anda boşlukta.",
  upcoming: "Bugün Ay Boşlukta olacak.",
  ended: "Ay Boşluktan çıktı.",
  none: "Bugün Ay Boşlukta değil.",
  pending: "Bu tarihin verisi henüz girilmedi.",
};
const CHIPS = {
  active: "Ay Boşlukta · devam ediyor",
  upcoming: "Ay Boşlukta · bugün başlıyor",
  ended: "Ay Boşlukta · sona erdi",
  none: "Ay Boşlukta değil",
  pending: "Veri bekleniyor",
};

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ tarih?: string }>;
}) {
  const sp = await searchParams;
  let now = new Date();
  if (process.env.NODE_ENV !== "production" && sp.tarih) {
    const m = /^(\d{4}-\d{2}-\d{2})(?:T(\d{2}:\d{2}))?$/.exec(sp.tarih);
    if (m) {
      const test = new Date(`${m[1]}T${m[2] ?? "12:00"}:00+03:00`);
      if (!isNaN(test.getTime())) now = test;
    }
  }

  const status = todayStatus(now);
  const key = status.key;
  const parts = istanbulParts(now);
  const moon = moonPhase(now);
  const note = noteForDay(key);

  const period = "period" in status ? status.period : null;
  const startDay = period ? keyOf(new Date(period.start)) : null;
  const endDay = period ? keyOf(new Date(period.end)) : null;

  return (
    <SiteShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: SITE_NAME,
          url: SITE_URL,
          inLanguage: "tr",
        }}
      />
      <main>
        <section className="grid items-center gap-10 py-10 md:grid-cols-[1.2fr_0.8fr] md:gap-14 md:py-[72px]">
          <div>
            <div className="text-[13px] uppercase tracking-[0.18em] text-muted">
              {dayLabel(key)} {parts.year} · {weekdayName(key)}
            </div>
            <h1 className="my-4 mb-7 font-serif text-[44px] font-medium leading-[1.05] text-[#f1f3f8] md:text-[64px]">
              {HEADLINES[status.state]}
            </h1>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-silver px-[18px] py-2 text-sm text-silver">
              <span className="h-2 w-2 rounded-full bg-silver" />
              {CHIPS[status.state]}
            </div>

            {period && (
              <div className="my-7 flex gap-8 md:gap-10">
                <div>
                  <div className="text-xs uppercase tracking-[0.14em] text-muted">Başlangıç</div>
                  <div className="mt-1 font-serif text-4xl text-[#f1f3f8] md:text-[44px]">
                    {timeOf(period.start)}
                  </div>
                  {startDay !== key && <div className="text-[13px] text-muted">{dayLabel(startDay!)}</div>}
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.14em] text-muted">Bitiş</div>
                  <div className="mt-1 font-serif text-4xl text-[#f1f3f8] md:text-[44px]">
                    {timeOf(period.end)}
                  </div>
                  {endDay !== key && <div className="text-[13px] text-muted">{dayLabel(endDay!)}</div>}
                </div>
              </div>
            )}

            <p className="mt-7 max-w-[520px] border-t border-line pt-6 leading-[1.7] text-[#c3c9d8]">
              {note ?? "Bugünün yorumu yakında eklenecek."}
            </p>
          </div>
          <MoonPhase p={moon.p} name={moon.name} />
        </section>

        <MonthCalendar year={parts.year} month={parts.month} todayKey={key} />
        <MonthList year={parts.year} month={parts.month} />
      </main>
    </SiteShell>
  );
}
