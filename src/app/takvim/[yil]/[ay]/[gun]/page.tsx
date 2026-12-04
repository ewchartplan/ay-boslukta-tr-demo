import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteShell from "@/components/SiteShell";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";
import { SIGNS } from "@/lib/signs";
import {
  MIN_YEAR, MONTHS, addDays, dateKey, dayLabel, dayStatus, isMonthPublished, keyOf, noteForDay,
  pad, segmentsForDay, timeOf, weekdayName,
} from "@/lib/calendar";

export const dynamic = "force-dynamic";

type Params = Promise<{ yil: string; ay: string; gun: string }>;

function parse(yil: string, ay: string, gun: string) {
  if (
    !/^\d{4}$/.test(yil) ||
    !/^(0[1-9]|1[0-2])$/.test(ay) ||
    !/^(0[1-9]|[12]\d|3[01])$/.test(gun)
  )
    return null;
  const year = Number(yil);
  const month = Number(ay);
  const day = Number(gun);
  if (year < MIN_YEAR || year > 2040) return null;
  if (day > new Date(Date.UTC(year, month, 0)).getUTCDate()) return null;
  return { year, month, day, key: dateKey(year, month, day) };
}

const href = (key: string) => `/takvim/${key.split("-").join("/")}`;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { yil, ay, gun } = await params;
  const p = parse(yil, ay, gun);
  if (!p) return {};
  const segs = segmentsForDay(p.key);
  const label = `${p.day} ${MONTHS[p.month - 1]} ${p.year}`;
  const desc = segs.length
    ? `${label} Ay Boşlukta saatleri: ${segs
        .map((s) => `${timeOf(s.period.start)} - ${timeOf(s.period.end)}`)
        .join(", ")}.`
    : `${label} Ay Boşlukta durumu ve günlük astrolojik yorum.`;
  const published = isMonthPublished(`${p.year}-${pad(p.month)}`);
  return {
    title: `${label} Ay Boşlukta Saatleri`,
    description: desc,
    alternates: { canonical: href(p.key) },
    robots: published ? undefined : { index: false, follow: true },
  };
}

export default async function DayPage({ params }: { params: Params }) {
  const { yil, ay, gun } = await params;
  const p = parse(yil, ay, gun);
  if (!p) notFound();

  const status = dayStatus(p.key);
  const segs = segmentsForDay(p.key);
  const note = noteForDay(p.key);
  const todayKey = keyOf(new Date());
  const monthHref = `/takvim/${p.year}/${pad(p.month)}`;

  const chip =
    status === "pending"
      ? "Veri bekleniyor"
      : status === "none"
      ? "Ay Boşlukta değil"
      : "Ay Boşlukta var";

  return (
    <SiteShell>
      <main className="mx-auto max-w-[720px] pt-10">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: `${MONTHS[p.month - 1]} ${p.year}`, item: `${SITE_URL}${monthHref}` },
              { "@type": "ListItem", position: 3, name: `${p.day} ${MONTHS[p.month - 1]}`, item: `${SITE_URL}${href(p.key)}` },
            ],
          }}
        />
        <Link href={monthHref} className="text-sm text-muted hover:text-silver">
          ← {MONTHS[p.month - 1]} {p.year} takvimi
        </Link>

        <div className="mt-8 text-[13px] uppercase tracking-[0.18em] text-muted">
          {weekdayName(p.key)}
          {p.key === todayKey && " · Bugün"}
        </div>
        <h1 className="my-4 font-serif text-[44px] font-medium leading-[1.05] text-[#f1f3f8] md:text-[60px]">
          {p.day} {MONTHS[p.month - 1]} {p.year}
        </h1>

        <div className="inline-flex items-center gap-2.5 rounded-full border border-silver px-[18px] py-2 text-sm text-silver">
          <span className="h-2 w-2 rounded-full bg-silver" />
          {chip}
        </div>

        {status === "pending" && (
          <p className="mt-8 text-muted">
            Bu günün verileri henüz girilmedi. Yakında eklenecek.
          </p>
        )}
        {status === "none" && (
          <p className="mt-8 text-muted">Bu gün Ay Boşlukta dönemi yok.</p>
        )}

        {segs.map((s) => {
          const startDay = keyOf(new Date(s.period.start));
          const endDay = keyOf(new Date(s.period.end));
          return (
            <div key={s.period.id} className="mt-8 rounded-2xl border border-line bg-card p-6 md:p-8">
              {s.kind === "continues" && (
                <p className="mb-5 text-[#c3c9d8]">
                  {endDay !== p.key
                    ? `Önceki günden devam ediyor ve bugün boyunca sürüyor. Bitiş: ${dayLabel(endDay)} ${timeOf(s.period.end)}.`
                    : `Önceki günden devam ediyor. Bitiş: ${timeOf(s.period.end)}.`}
                </p>
              )}
              <div className="flex gap-10">
                <div>
                  <div className="text-xs uppercase tracking-[0.14em] text-muted">Başlangıç</div>
                  <div className="mt-1 font-serif text-4xl text-[#f1f3f8] md:text-[44px]">
                    {timeOf(s.period.start)}
                  </div>
                  {startDay !== p.key && (
                    <div className="text-[13px] text-muted">{dayLabel(startDay)}</div>
                  )}
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.14em] text-muted">Bitiş</div>
                  <div className="mt-1 font-serif text-4xl text-[#f1f3f8] md:text-[44px]">
                    {timeOf(s.period.end)}
                  </div>
                  {endDay !== p.key && (
                    <div className="text-[13px] text-muted">{dayLabel(endDay)}</div>
                  )}
                </div>
              </div>
              {s.period.title && (
                <p className="mt-5 text-[#c3c9d8]">{s.period.title}</p>
              )}
              {s.period.nextSign && SIGNS[s.period.nextSign] && (
                <div className="mt-6 border-t border-line pt-5">
                  <div className="text-sm text-silver">Ay {s.period.nextSign} burcuna geçiyor</div>
                  <p className="mt-2 leading-[1.7] text-[#c3c9d8]">
                    <span className="text-muted">Ay {SIGNS[s.period.nextSign].at}yken: </span>
                    {SIGNS[s.period.nextSign].text}
                  </p>
                </div>
              )}
            </div>
          );
        })}

        <section className="mt-8">
          <h2 className="text-xs uppercase tracking-[0.14em] text-muted">Günün yorumu</h2>
          <p className="mt-3 max-w-[560px] leading-[1.7] text-[#c3c9d8]">
            {note ?? "Bu günün yorumu yakında eklenecek."}
          </p>
        </section>

        <nav className="mt-12 flex justify-between border-t border-line pt-6 text-sm">
          <Link href={href(addDays(p.key, -1))} className="flex min-h-11 items-center text-muted hover:text-silver">
            ← Önceki gün
          </Link>
          <Link href={href(addDays(p.key, 1))} className="flex min-h-11 items-center text-muted hover:text-silver">
            Sonraki gün →
          </Link>
        </nav>
      </main>
    </SiteShell>
  );
}
