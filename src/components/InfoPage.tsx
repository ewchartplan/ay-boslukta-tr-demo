import SiteShell from "@/components/SiteShell";

export function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-3 mt-12 font-serif text-3xl font-medium text-[#f1f3f8]">
      {children}
    </h2>
  );
}

export function P({ children }: { children: React.ReactNode }) {
  return <p className="mb-4 leading-[1.8] text-[#c3c9d8]">{children}</p>;
}

export default function InfoPage({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <SiteShell>
      <main className="mx-auto max-w-[720px] pt-12">
        <h1 className="font-serif text-[44px] font-medium leading-[1.1] text-[#f1f3f8] md:text-[56px]">
          {title}
        </h1>
        {intro && (
          <p className="mt-5 text-lg leading-[1.7] text-muted">{intro}</p>
        )}
        <div className="mt-8">{children}</div>
      </main>
    </SiteShell>
  );
}
