import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteShell from "@/components/SiteShell";
import MonthCalendar from "@/components/MonthCalendar";
import MonthList from "@/components/MonthList";
import JsonLd from "@/components/JsonLd";
import { MIN_YEAR, MONTHS, isMonthPublished, keyOf, pad } from "@/lib/calendar";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

type Params = Promise<{ yil: string; ay: string }>;

function parse(yil: string, ay: string) {
  if (!/^\d{4}$/.test(yil) || !/^(0[1-9]|1[0-2])$/.test(ay)) return null;
  const year = Number(yil);
  if (year < MIN_YEAR || year > 2040) return null;
  return { year, month: Number(ay) };
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { yil, ay } = await params;
  const p = parse(yil, ay);
  if (!p) return {};
  const published = isMonthPublished(`${p.year}-${pad(p.month)}`);
  return {
    title: `${MONTHS[p.month - 1]} ${p.year} Ay Boşlukta Takvimi`,
    description: `${MONTHS[p.month - 1]} ${p.year} Ay Boşlukta başlangıç ve bitiş saatleri.`,
    alternates: { canonical: `/takvim/${p.year}/${pad(p.month)}` },
    robots: published ? undefined : { index: false, follow: true },
  };
}

export default async function MonthPage({ params }: { params: Params }) {
  const { yil, ay } = await params;
  const p = parse(yil, ay);
  if (!p) notFound();

  return (
    <SiteShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: `${SITE_URL}/` },
            {
              "@type": "ListItem",
              position: 2,
              name: `${MONTHS[p.month - 1]} ${p.year}`,
              item: `${SITE_URL}/takvim/${p.year}/${pad(p.month)}`,
            },
          ],
        }}
      />
      <main className="pt-6">
        <MonthCalendar year={p.year} month={p.month} todayKey={keyOf(new Date())} />
        <MonthList year={p.year} month={p.month} />
      </main>
    </SiteShell>
  );
}
