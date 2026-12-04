// Adres önceliği: NEXT_PUBLIC_SITE_URL, yoksa Vercel'in verdiği adres, yoksa yerel.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (vercel ? `https://${vercel}` : "http://localhost:3000")
).replace(/\/$/, "");

export const SITE_NAME = "Ay Boşlukta TR";

// Gerçek domain bağlanınca Vercel ayarlarında ALLOW_INDEXING=true yapılacak.
export const ALLOW_INDEXING = process.env.ALLOW_INDEXING === "true";
