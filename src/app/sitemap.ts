import type { MetadataRoute } from "next";
import data from "@/data/calendar.json";
import { dateKey } from "@/lib/calendar";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const urls = ["", "/ay-boslukta-nedir", "/hakkinda", "/gizlilik"].map(
    (p) => ({ url: `${SITE_URL}${p}` })
  );

  // Yalnızca verisi yayınlanmış aylar ve o ayların günleri eklenir.
  for (const m of data.months) {
    if (m.status !== "published") continue;
    const [y, mo] = m.month.split("-").map(Number);
    urls.push({ url: `${SITE_URL}/takvim/${y}/${String(mo).padStart(2, "0")}` });
    const total = new Date(Date.UTC(y, mo, 0)).getUTCDate();
    for (let d = 1; d <= total; d++) {
      urls.push({ url: `${SITE_URL}/takvim/${dateKey(y, mo, d).split("-").join("/")}` });
    }
  }
  return urls;
}
