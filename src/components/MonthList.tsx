import Link from "next/link";
import {
  MONTHS, dateKey, dayLabel, isMonthPublished, keyOf, pad,
  periodsForMonth, timeOf, weekdayName,
} from "@/lib/calendar";

export default function MonthList({ year, month }: { year: number; month: number }) {
  if (!isMonthPublished(`${year}-${pad(month)}`)) return null;
  const items = periodsForMonth(year, month);
  const monthPrefix = `${year}-${pad(month)}`;

  return (
    <section aria-label="Ay Boşlukta günleri" className="mt-12">
      <h2 className="font-serif text-3xl font-medium text-[#f1f3f8]">
        {MONTHS[month - 1]} {year} Ay Boşlukta günleri
      </h2>
      {items.length === 0 ? (
        <p className="mt-5 text-muted">Bu ay Ay Boşlukta dönemi yok.</p>
      ) : (
        <ol className="mt-5 divide-y divide-line border-y border-line">
          {items.map((p) => {
            const sKey = keyOf(new Date(p.start));
            const eKey = keyOf(new Date(p.end));
            const inMonth = sKey.startsWith(monthPrefix);
            const target = inMonth ? sKey : dateKey(year, month, 1);
            return (
              <li key={p.id}>
                <Link
                  href={`/takvim/${target.split("-").join("/")}`}
                  className="flex flex-col gap-1 py-4 hover:bg-card sm:flex-row sm:items-center sm:justify-between sm:px-3"
                >
                  <span className="text-[#e6e9f0]">
                    {inMonth ? (
                      <>
                        {dayLabel(sKey)} <span className="text-muted">{weekdayName(sKey)}</span>
                      </>
                    ) : (
                      <span className="text-muted">Önceki aydan devam</span>
                    )}
                  </span>
                  <span className="text-[#c3c9d8]">
                    {inMonth ? timeOf(p.start) : `${dayLabel(sKey)} ${timeOf(p.start)}`} →{" "}
                    {eKey !== sKey ? `${dayLabel(eKey)} ` : ""}
                    {timeOf(p.end)}
                    {p.nextSign && (
                      <span className="ml-3 text-sm text-muted">→ {p.nextSign}</span>
                    )}
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
