# Ay Boşlukta TR

Ay Boşlukta (Void of Course Moon) saatlerini gösteren, Türkçe, koyu temalı bir astroloji takvimi. Next.js, TypeScript ve Tailwind CSS ile geliştirildi.

**Canlı site:** [https://ay-boslukta-tr.vercel.app]  
**Instagram:** [@aybosluktaTR](https://www.instagram.com/aybosluktaTR)

> Bu depo, projenin herkese açık demo sürümüdür. Yalnızca Ocak 2027 örnek verisi içerir. Tam veri seti ve günlük yorumlar bu depoda yer almaz.

## Özellikler

- **Bugünün durumu:** Ay şu an boşlukta mı, başlangıç ve bitiş saatleri, ay evresi görseli
- **Canlı geri sayım şeridi:** Ay Boşlukta'ya veya bitişine kalan süre
- **Aylık takvim:** Boşluk günleri işaretli, gece yarısını aşan dönemler "ertesi gün" / "devam" / "tüm gün" olarak gösterilir
- **Aylık liste ve gün sayfaları:** Her ayın ve her günün kendi adresi, saatler, Ay'ın geçeceği burç ve günlük yorum
- **SEO:** Kanonik adresler, sitemap, robots.txt, yapılandırılmış veri (JSON-LD), verisi olmayan sayfalar için `noindex`
- **Veri doğrulama aracı:** Çakışan, ters ya da şüpheli derecede uzun kayıtları yakalar
- **Veritabanı yok:** Tüm içerik tek bir JSON dosyasında, Git geçmişi yedek görevi görür

## Teknik kararlar

| Karar | Gerekçe |
|---|---|
| Next.js (App Router) | Sayfalar sunucuda üretilir, arama motorları içeriği tam görür |
| Tarih ve saat | Tüm saatler `+03:00` ile tam zaman damgası olarak saklanır. Gece yarısını aşan kayıtlar tek kayıttır, takvimde günlere bölünerek gösterilir |
| JSON veri dosyası | Ziyaretçi için giriş ya da yönetici paneli yok, saldırı yüzeyi küçük, maliyet sıfır |
| Ay evresi | Küçük bir formülle hesaplanır, harici servis kullanılmaz |
| Yayın | Vercel (ücretsiz plan) |

## Veri yapısı

`src/data/calendar.json`

```json
{
  "voidPeriods": [
    {
      "id": "2027-01-08",
      "start": "2027-01-08T08:11:00+03:00",
      "end": "2027-01-09T01:11:00+03:00",
      "title": null,
      "nextSign": "Kova",
      "status": "published"
    }
  ],
  "dailyNotes": [
    { "date": "2027-01-08", "text": { "tr": "..." }, "status": "published" }
  ],
  "months": [{ "month": "2027-01", "status": "published" }]
}
```

## Çalıştırma

```bash
npm install
npm run dev        # http://localhost:3000
npm run validate   # veri doğrulama
npm run build      # yayın için derleme
```

Yerelde test için adresin sonuna `?tarih=2027-01-08T10:00` ekleyerek sitenin "şimdi" olarak başka bir anı kullanmasını sağlayabilirsin.

## Klasör yapısı

```
src/
  app/            sayfalar (ana sayfa, takvim, gün, bilgi sayfaları, sitemap, robots)
  components/     takvim, liste, ay evresi, geri sayım, ortak sayfa çerçevesi
  data/           calendar.json
  lib/            tarih/saat mantığı, tipler, burç metinleri
scripts/          veri doğrulama
```

## Geliştirme notu

Proje, yapay zekâ (Claude) desteğiyle geliştirildi. Ürün kararları, veri modeli, gereksinimler ve içerik yönlendirmesi bana aittir.

## Önemli not

Astroloji bilimsel olarak kanıtlanmış bir yöntem değildir. Sitedeki içerikler bilgilendirme ve ilham amaçlıdır.

---

## English summary

**Ay Boşlukta TR** is a Turkish-language web app that shows Void of Course Moon periods in a monthly calendar, with a live countdown, per-day pages, and daily astrological notes. Built with Next.js (App Router), TypeScript, and Tailwind CSS, deployed on Vercel.

Highlights: timezone-safe data model (ISO timestamps with a fixed UTC+3 offset, midnight-spanning periods split per day at render time), a data validation script, SEO groundwork (canonical URLs, sitemap, JSON-LD, `noindex` for unpublished months), and a database-free content workflow based on a single versioned JSON file. This public repository contains sample data for January 2027 only.
