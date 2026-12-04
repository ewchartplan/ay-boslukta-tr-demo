import type { Metadata } from "next";
import InfoPage, { H2, P } from "@/components/InfoPage";

export const metadata: Metadata = {
  alternates: { canonical: "/gizlilik" },
  title: "Gizlilik Politikası",
  description: "Ay Boşlukta TR hangi verileri topluyor ve nasıl kullanıyor?",
};

export default function Page() {
  return (
    <InfoPage title="Gizlilik Politikası">
      <H2>Üyelik ve kişisel veriler</H2>
      <P>
        Sitede üyelik, giriş ya da form yoktur. Ziyaretçilerden ad, e-posta gibi
        kişisel bilgi istenmez ve saklanmaz.
      </P>

      <H2>Çerezler</H2>
      <P>
        Site şu anda çerez kullanmamaktadır. İleride çerez kullanmayan,
        gizlilik dostu bir ziyaretçi istatistiği aracı eklenirse bu sayfa
        güncellenecektir.
      </P>

      <H2>Barındırma</H2>
      <P>
        Site üçüncü taraf bir barındırma hizmetinde yayınlanır. Bu tür
        hizmetler, sitenin çalışması için gerekli teknik kayıtları (örneğin IP
        adresi) kısa süreyle tutabilir.
      </P>

      <H2>Dış bağlantılar</H2>
      <P>
        Site, Instagram gibi dış platformlara bağlantılar içerebilir. Bu
        platformların gizlilik uygulamalarından Ay Boşlukta TR sorumlu değildir.
      </P>

      <H2>Güncellemeler</H2>
      <P>Bu metin değiştirildiğinde bu sayfada yayınlanır.</P>
    </InfoPage>
  );
}
