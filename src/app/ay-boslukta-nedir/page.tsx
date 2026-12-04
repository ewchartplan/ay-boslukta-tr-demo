import type { Metadata } from "next";
import Link from "next/link";
import InfoPage, { H2, P } from "@/components/InfoPage";

export const metadata: Metadata = {
  alternates: { canonical: "/ay-boslukta-nedir" },
  title: "Ay Boşlukta Nedir? Anlamı, Süresi ve Yorumları",
  description:
    "Ay Boşlukta (Void of Course Moon) nedir, nasıl hesaplanır, farklı astrologlar nasıl yorumlar? Bu saatlerde neler ertelenir, neler yapılabilir?",
};

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mb-4 list-disc space-y-2 pl-6 leading-[1.8] text-[#c3c9d8]">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

export default function Page() {
  return (
    <InfoPage
      title="Ay Boşlukta Nedir?"
      intro="Ay'ın bir burçtan çıkmadan önce yeni bir açı yapmadığı, astrolojide özel anlam yüklenen kısa ya da uzun aralık."
    >
      <H2>Kısaca tanım</H2>
      <P>
        Ay yaklaşık iki buçuk günde bir burç değiştirir. Bu süre içinde diğer
        gezegenlerle belirli açılar kurar. Ay'ın bulunduğu burçta yaptığı son
        açıdan sonraki burca geçtiği ana kadar geçen süreye Ay Boşlukta (Void of
        Course Moon) denir. Bu aralıkta Ay yeni bir bağlantı kurmadan burcundan
        çıkmaya hazırlanır. Bu yüzden Ay Boşlukta'nın bitişi, Ay'ın yeni burca
        geçiş anıyla aynıdır.
      </P>

      <H2>Nasıl hesaplanır, saatler neden farklı olabilir?</H2>
      <P>
        Hangi açıların sayılacağı ekolden ekole değişir. Geleneksel yaklaşım
        kavuşum, sekstil, kare, üçgen ve karşıt açılarını hesaba katar. Bazı
        astrologlar dış gezegenleri de saymak ister, bazıları saymaz. Bu yüzden
        farklı kaynaklarda saatler dakikalarca, bazen daha fazla ayrışabilir.
        Bu sitedeki saatler Türkiye saatine (UTC+3) göredir.
      </P>

      <H2>Ne kadar sürer?</H2>
      <P>
        Süre çok değişkendir. Bazen on beş dakika, bazen bir buçuk gün sürebilir.
        Bir dönem gece yarısını aşıp iki güne, hatta daha fazlasına yayılabilir.
        Takvimde bu günler “ertesi gün”, “devam” ve “tüm gün” etiketleriyle
        gösterilir.
      </P>

      <H2>Farklı astrologlar, farklı vurgular</H2>
      <P>
        Ay Boşlukta konusunda astrologlar arasında ortak bir görüş vardır:
        bu saatler yeni bir şeye başlamak için ideal değildir. Ne kadar kesin ve
        geniş bir uyarı yapıldığı ise değişir.
      </P>
      <P>
        <strong className="font-medium text-silver">Katı yaklaşım.</strong>{" "}
        Bazı astrologlar bu saatleri “kısır zaman” olarak görür. Onlara göre
        gelecekten beklentin olan hiçbir şeyin bu saatlerde başlamaması,
        sonuçlanmaması ya da adım atılmaması gerekir. Önemli bir görüşme,
        başvuru, karar ya da satın alma bu aralığa denk gelirse sonuç vermeyeceği
        düşünülür. Bu bakışta Ay Boşlukta, kişiden kişiye değişen diğer gökyüzü
        etkilerinden farklı olarak herkes için geçerli sayılır. Saatler arasında
        beklemek, konuya girmemek ve olumlu hissin yanıltmasına izin vermemek
        önerilir.
      </P>
      <P>
        <strong className="font-medium text-silver">Ilımlı yaklaşım.</strong>{" "}
        Diğer bir grup, bu zamanın tam olarak kestirilemeyen, belirsiz bir
        aralık olduğunu söyler. Yeni bir işe bu saatlerde başlamak mükemmel sonuç
        vermeyebilir, bu yüzden Ay'ın boşlukta olmadığı saatler tercih edilir.
        Boşluk saatleri ise hobilere, dinlenmeye ve ağır olmayan işlere
        ayrılabilir.
      </P>
      <P>
        <strong className="font-medium text-silver">Farklı bir bakış.</strong>{" "}
        Bazı yorumcular hayatın bu saatlerde durmadığını, iyilik ve ibadet gibi
        hayırlı işlerin her zaman yapılabileceğini hatırlatır. Bu görüşte
        ertelenmesi gereken şey yalnızca sonuç beklenen, yeni başlayan
        adımlardır. Klasik kaynaklardan aktarılan bir yaklaşıma göre ise, bir
        gezegenin bulunduğu burçta yolu bittiğinde getirdiklerinin de
        sonuçsuz kalacağı düşünülür. Ay Boşlukta bu fikrin Ay'a uygulanmış hâli
        olarak okunabilir.
      </P>

      <H2>Gelenekte bu saatlerde ertelenenler</H2>
      <P>Sıklıkla anılan başlıklar şunlardır:</P>
      <Bullets
        items={[
          "Resmi başvurular, devlet işleri ve ilan vermek",
          "İmza, sözleşme, iş anlaşması ve iş görüşmeleri",
          "Önemli toplantılar, talepte bulunmak ve kesin karar vermek",
          "Date, nişan, düğün ve kız isteme gibi gelecek beklentisi taşıyan adımlar",
          "Büyük alışveriş, alım-satım görüşmesi ve imzası",
          "Lansman ve yeni bir projeye, işe ya da girişime başlamak",
        ]}
      />
      <P>
        Bu listeyi herkes aynı sıkılıkta uygulamaz. Bazıları yalnızca en önemli
        adımları erteler, bazıları ise bu saatlerde hiçbir yeni başlangıç
        yapmamayı tercih eder.
      </P>

      <H2>Bu saatlerde neler yapılabilir?</H2>
      <Bullets
        items={[
          "Hobilerle, okumakla ya da dinlenmekle ilgilenmek",
          "Rutin ve küçük işleri sürdürmek, ortalığı toparlamak",
          "Yarım kalanları tamamlamak, gözden geçirmek",
          "Heyecanla sonuçlandırmaya çalıştığın şeyi zorlamamak, beklemek",
          "Önemli bir görüşmedeysen konuyu derinleştirmeden geçiştirmek",
        ]}
      />

      <H2>Bu sitede nasıl okunur?</H2>
      <P>
        Ana sayfada bugünün durumunu, başlangıç ve bitiş saatlerini ve günlük
        yorumu görürsün.{" "}
        <Link href="/" className="text-silver underline underline-offset-4">
          Takvimde
        </Link>{" "}
        Ay Boşlukta olan günler gümüş çerçeveyle işaretlidir. Bir güne
        tıkladığında o günün saatlerine, Ay'ın geçeceği burca ve günlük yoruma
        ulaşırsın. Günlük yorumlar yukarıdaki farklı bakışlardan derlenir, bu
        yüzden aynı gün için “bekle” diyen de “hobilerle ilgilen” diyen de bir
        cümle görebilirsin.
      </P>

      <H2>Önemli not</H2>
      <P>
        Astroloji bilimsel olarak kanıtlanmış bir yöntem değildir. Bu sitedeki
        bilgiler ve yorumlar bilgilendirme ve ilham amaçlıdır. Sağlıkla ilgili
        acil bir durumu ya da doktorunun verdiği bir randevuyu astrolojik
        gerekçeyle asla erteleme. Hukuk, finans ve sağlık gibi önemli kararlarını
        yalnızca astrolojik yorumlara dayandırma.
      </P>
    </InfoPage>
  );
}
