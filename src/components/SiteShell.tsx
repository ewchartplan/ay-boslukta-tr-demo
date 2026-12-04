import Link from "next/link";
import VoidCountdown from "@/components/VoidCountdown";
import { compactPeriods, istanbulParts, pad } from "@/lib/calendar";

const linkClass = "flex min-h-11 items-center text-muted hover:text-silver";

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const now = istanbulParts(new Date());
  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_80%_0%,#1b1438_0%,transparent_55%)] bg-no-repeat">
      <VoidCountdown periods={compactPeriods()} />
      <div className="mx-auto max-w-[1120px] px-6">
        <header className="flex flex-wrap items-center justify-between gap-x-6 border-b border-line py-5 md:py-7">
          <Link href="/" className="font-serif text-[26px] tracking-wide text-silver">
            Ay Boşlukta TR
          </Link>
          <nav className="flex flex-wrap gap-x-6 text-sm">
            <Link href={`/takvim/${now.year}/${pad(now.month)}`} className={linkClass}>
              Takvim
            </Link>
            <Link href="/ay-boslukta-nedir" className={linkClass}>
              Ay Boşlukta Nedir?
            </Link>
            <Link href="/hakkinda" className={linkClass}>
              Hakkında
            </Link>
          </nav>
        </header>
        {children}
        <footer className="mt-20 flex flex-wrap justify-between gap-3 border-t border-line py-8 text-[13px] text-muted">
          <span>© {now.year} Ay Boşlukta TR · @aybosluktaTR</span>
          <span className="flex gap-5">
            <Link href="/hakkinda" className="hover:text-silver">Hakkında</Link>
            <Link href="/gizlilik" className="hover:text-silver">Gizlilik</Link>
          </span>
        </footer>
      </div>
    </div>
  );
}
