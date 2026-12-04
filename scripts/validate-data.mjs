import { readFileSync } from "node:fs";

const SIGNS = ["Koç","Boğa","İkizler","Yengeç","Aslan","Başak","Terazi","Akrep","Yay","Oğlak","Kova","Balık"];
const data = JSON.parse(readFileSync("src/data/calendar.json", "utf8"));
const errors = [];
const warnings = [];
const ids = new Set();
const perDay = {};
const months = new Set(data.months.map((m) => m.month));
const periods = [...data.voidPeriods].sort((a, b) => new Date(a.start) - new Date(b.start));

periods.forEach((p, i) => {
  const s = new Date(p.start);
  const e = new Date(p.end);
  if (isNaN(s) || isNaN(e)) { errors.push(`${p.id}: geçersiz tarih`); return; }
  if (!p.start.endsWith("+03:00") || !p.end.endsWith("+03:00"))
    errors.push(`${p.id}: saatler +03:00 ile bitmeli`);
  if (e <= s) errors.push(`${p.id}: bitiş, başlangıçtan önce veya aynı`);
  if (p.id.slice(0, 10) !== p.start.slice(0, 10))
    errors.push(`${p.id}: id başlangıç tarihiyle başlamalı`);
  if (ids.has(p.id)) errors.push(`${p.id}: aynı id birden fazla`);
  ids.add(p.id);
  const day = p.start.slice(0, 10);
  perDay[day] = (perDay[day] ?? 0) + 1;
  if (p.nextSign && !SIGNS.includes(p.nextSign))
    errors.push(`${p.id}: bilinmeyen burç "${p.nextSign}"`);
  const hours = (e - s) / 36e5;
  if (hours > 30) warnings.push(`${p.id}: ${hours.toFixed(1)} saat sürüyor, kaynağı kontrol et`);
  if (!months.has(p.start.slice(0, 7)))
    warnings.push(`${p.id}: bu ay "months" listesinde yok`);
  const next = periods[i + 1];
  if (next && new Date(next.start) < e) errors.push(`${p.id} ile ${next.id} çakışıyor`);
});

Object.entries(perDay).forEach(([d, n]) => {
  if (n > 1) warnings.push(`${d}: aynı gün ${n} dönem başlıyor (olabilir, kaynağa bak)`);
});

console.log(`${periods.length} kayıt kontrol edildi.`);
warnings.forEach((w) => console.log("UYARI:", w));
errors.forEach((x) => console.log("HATA:", x));
if (errors.length) process.exit(1);
console.log("Hata yok.");
