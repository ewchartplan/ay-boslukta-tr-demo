import type { Metadata } from "next";
import InfoPage, { H2, P } from "@/components/InfoPage";

export const metadata: Metadata = {
  alternates: { canonical: "/hakkinda" },
  title: "Hakkında",
  description:
    "Ay Boşlukta TR nedir, saatler ve yorumlar nasıl hazırlanıyor? Proje hakkında kısa bilgi.",
};

export default function Page() {
  return (
    <InfoPage
      title="Hakkında"
      intro="Ay Boşlukta saatlerini sade ve okunaklı bir takvimde toplayan bağımsız bir proje."
    >
      <H2>Proje</H2>
      <P>
        Ay Boşlukta TR, Ay Boşlukta dönemlerinin başlangıç ve bitiş saatlerini
        her gün kolayca görebilmen için hazırlandı. Takvimdeki tüm saatler ve
        günlük yorumlar elle hazırlanır ve yayınlanır.
      </P>

      <H2>Saatler</H2>
      <P>
        Saatler Türkiye saatine (UTC+3) göredir. Kullanılan astroloji
        yaklaşımına göre farklı kaynaklarda küçük farklar olabilir.
      </P>

      <H2>Instagram</H2>
      <P>
        Günlük içerikleri ve takvim paylaşımlarını Instagram'da @aybosluktaTR
        hesabından takip edebilirsin.
      </P>

      <H2>Sorumluluk notu</H2>
      <P>
        Astroloji bilimsel olarak kanıtlanmış bir yöntem değildir. Sitedeki
        içerikler bilgilendirme ve ilham amaçlıdır, profesyonel tavsiye yerine
        geçmez.
      </P>
    </InfoPage>
  );
}
