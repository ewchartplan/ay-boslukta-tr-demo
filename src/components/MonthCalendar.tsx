import Link from "next/link";
import {
  MONTHS, WEEKDAYS_SHORT, dateKey, dayStatus, isMonthPublished,
  MIN_YEAR, keyOf, pad, segmentsForDay, timeOf,
} from "@/lib/calendar";

export default function MonthCalendar({
  year, month, todayKey,
}: { year: number; month: number; todayKey: string }) {
  const offset = (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() + 6) % 7;
  const total = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const prev = month === 1 ? { y: year - 1, m: 12 } : { y: year, m: month - 1 };
  const next = month === 12 ? { y: year + 1, m: 1 } : { y: year, m: month + 1 };
  const href = (t: { y: number; m: number }) => `/takvim/${t.y}/${pad(t.m)}`;
  const published = isMonthPublished(`${year}-${pad(month)}`);
  const atStart = year <= MIN_YEAR && month === 1;

  const cells = [];
  for (let i = 0; i < offset; i++) cells.push(<div key={`e${i}`} />);
  for (let d = 1; d <= total; d++) {
    const key = dateKey(year, month, d);
    const segs = segmentsForDay(key);
    const status = dayStatus(key);
    const hasStart = segs.some((s) => s.kind === "start");

    let tone = "border-line bg-card";
    if (status === "pending") tone = "border-line bg-card opacity-50";
    else if (hasStart) tone = "border-silver bg-[#141b38]";
    else if (segs.length) tone = "border-dashed border-[#5b6486] bg-card";
    const today = key === todayKey ? " outline outline-1 outline-offset-2 outline-silver" : "";

    cells.push(
      <Link
        key={key}
        href={`/takvim/${year}/${pad(month)}/${pad(d)}`}
        aria-label={`${d} ${MONTHS[month - 1]}${segs.length ? ", Ay Boşlukta var" : ""}`}
        className={`flex min-h-14 flex-col justify-between rounded-[10px] border p-1.5 transition-colors hover:border-silver sm:min-h-[84px] sm:p-2.5 ${tone}${today}`}
      >
        <span className="text-[15px] text-[#c3c9d8]">{d}</span>
        <div>
          {segs.map((s) => (
            <span
              key={s.period.id}
              className={`block text-[10px] leading-tight sm:text-xs ${hasStart ? "text-[#e6e9f0]" : "text-muted"}`}
            >
              {s.kind === "continues" ? (
                <>
                  <em className="block not-italic">devam</em>
                  <span className="block">
                    {keyOf(new Date(s.period.end)) !== key
                      ? "tüm gün"
                      : `→ ${timeOf(s.period.end)}`}
                  </span>
                </>
              ) : (
                <>
                  <span className="block">
                    {timeOf(s.period.start)} → {timeOf(s.period.end)}
                  </span>
                  {s.overnight && (
                    <em className="block text-[9px] not-italic text-muted sm:text-[11px]">
                      ertesi gün
                    </em>
                  )}
                </>
              )}
            </span>
          ))}
        </div>
      </Link>
    );
  }

  return (
    <section aria-label="Aylık takvim">
      <div className="my-6 flex items-center justify-between">
        <Link
          href={href(prev)}
          aria-label="Önceki ay"
          aria-disabled={atStart}
          tabIndex={atStart ? -1 : undefined}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#2a3156] text-silver hover:border-silver"
        >
          ←
        </Link>
        <h2 className="font-serif text-4xl font-medium text-[#f1f3f8]">
          {MONTHS[month - 1]} {year}
        </h2>
        <Link
          href={href(next)}
          aria-label="Sonraki ay"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#2a3156] text-silver hover:border-silver"
        >
          →
        </Link>
      </div>

      {!published && (
        <p className="mb-4 text-sm text-muted">
          Bu ay için veriler henüz girilmedi. Yakında eklenecek.
        </p>
      )}

      <div className="grid grid-cols-7 gap-1.5">
        {WEEKDAYS_SHORT.map((w) => (
          <div key={w} className="py-2 text-center text-xs uppercase tracking-[0.12em] text-muted">
            {w}
          </div>
        ))}
        {cells}
      </div>

      <div className="my-5 flex flex-wrap gap-6 text-[13px] text-muted">
        <span><i className="mr-2 inline-block h-3.5 w-3.5 rounded border border-silver bg-[#141b38] align-[-2px]" />Ay Boşlukta başlangıç günü (başlangıç → bitiş)</span>
        <span><i className="mr-2 inline-block h-3.5 w-3.5 rounded border border-dashed border-[#5b6486] align-[-2px]" />Önceki günden devam eden boşluk</span>
        <span><i className="mr-2 inline-block h-3.5 w-3.5 rounded border border-silver outline outline-1 outline-offset-2 outline-silver align-[-2px]" />Bugün</span>
      </div>
    </section>
  );
}
