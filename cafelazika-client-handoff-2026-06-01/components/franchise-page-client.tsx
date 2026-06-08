"use client";

import Link from "next/link";
import { Award, Boxes, GraduationCap, LineChart, MapPinned, Palette, Megaphone } from "lucide-react";
import { FAQAccordion } from "@/components/faq-accordion";
import { FranchiseApplicationForm } from "@/components/franchise-application-form";
import { FranchiseBenefitCard } from "@/components/franchise-benefit-card";
import { FranchiseTimeline } from "@/components/franchise-timeline";
import { HeroSection } from "@/components/hero-section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FranchiseStickyCta } from "@/components/franchise-sticky-cta";
import {
  franchiseBenefits,
  franchiseFaqs,
  franchiseModels,
  franchiseTimeline,
  idealPartnerTraits,
} from "@/lib/brand-data";
import { useLocale } from "@/lib/locale-context";
import { storeAssets } from "@/lib/store-assets";

const icons = [Award, LineChart, GraduationCap, Palette, Boxes, Megaphone, MapPinned];

const trFranchise = {
  benefits: [
    ["Marka gücü", "Lazika'nın çay kültürü, ürün kalitesi ve sıcak kafe deneyimi üzerine kurulu güçlü marka algısı."],
    ["Operasyon desteği", "Servis akışı, ekip düzeni ve günlük kalite kontrolü için uygulanabilir sistemler."],
    ["Eğitim", "Barista, servis, ürün bilgisi ve yönetici eğitimiyle açılışa hazırlık."],
    ["Mekan konsepti", "Cafe Lazika ruhunu koruyan, lokasyona uyarlanabilir mimari ve tasarım rehberliği."],
    ["Menü geliştirme", "Lazika çayları, günlük lezzetler, kafe içecekleri ve atıştırmalık tarafında sürekli gelişen ürün desteği."],
    ["Tedarik zinciri", "Lazika ürünleri, çay tedariki ve onaylı tedarikçilerle sürdürülebilir operasyon."],
    ["Pazarlama desteği", "Açılış iletişimi, sosyal medya içerikleri ve yerel pazarlama desteği."],
  ],
  models: [
    ["Büyük kafe", "Geniş oturma alanı, güçlü menü ve uzun süreli misafir deneyimi.", "Yoğun cadde ve merkezi lokasyonlar için uygun."],
    ["Kiosk", "Daha küçük metrekarede hızlı servis ve içecek odaklı model.", "AVM, iş merkezi ve yoğun geçiş alanları için uygun."],
    ["AVM kafe", "Aile dostu saatler, görünür konum ve yüksek ziyaretçi trafiğine uygun yapı.", "Perakende alanlarıyla güçlü uyum sağlar."],
    ["Cadde kafe", "Mahalleyle bağ kuran, gün boyu yaşayan Cafe Lazika formatı.", "Semt merkezleri ve yürüyüş aksları için ideal."],
  ],
  traits: [
    "Markanın değerlerine inanan ve işin başında durabilecek işletmeci.",
    "Yatırımın yanında ilk yıl operasyonunu taşıyabilecek finansal güç.",
    "Lokasyon, ekip kurma ve yerel işleyiş konusunda saha bilgisi.",
    "Eğitime, misafir memnuniyetine ve marka standartlarına bağlılık.",
    "Kısa vadeli kazançtan çok sürdürülebilir büyümeye odaklanma.",
  ],
  timeline: [
    ["Başvuru", "Kendinizi, pazarınızı ve vizyonunuzu anlatın."],
    ["Tanışma görüşmesi", "Değer uyumu ve iki tarafın ilk soruları."],
    ["Bölge incelemesi", "Rekabet, geçiş yoğunluğu ve uygun formatlar."],
    ["Finansal görüşme", "Yatırım planı, gelir-gider öngörüleri ve finansman seçenekleri."],
    ["Lokasyon onayı", "Niyet mektubu, tasarım başlangıcı ve inşaat planı."],
    ["Açılış desteği", "Ekip eğitimi, deneme açılışı ve resmi açılış desteği."],
  ],
  faqs: [
    ["Önceden kafe deneyimi gerekir mi?", "Faydalıdır; kafe, restoran ya da perakende tarafında işletme tecrübesi olan adayları da değerlendiriyoruz."],
    ["Hazırlık süreci ne kadar sürer?", "Süre lokasyon ve izinlere göre değişir; birçok ortak 6-11 ay içinde anlaşmadan açılışa ilerler."],
    ["Hangi bölgeler uygun?", "Her şehri ayrı değerlendiririz. İlgilendiğiniz pazarı gönderin, uygunluk ve koruma yarıçapını paylaşalım."],
    ["Birden fazla şube açabilir miyim?", "Evet. İlk lokasyon oturduktan ve hedefler karşılandıktan sonra çoklu şube anlaşmaları mümkün olabilir."],
    ["Kafeyi kim inşa eder?", "Onaylı mimar ve yüklenicilerle tasarım rehberimizi kullanırsınız; merkez ekip önemli aşamalarda süreci kontrol eder."],
    ["Sürekli destek nasıl işler?", "Saha danışmanları, dönemsel iş değerlendirmeleri, pazarlama takvimleri ve yeni ürün lansmanlarıyla yanınızda oluruz."],
  ],
};

export function FranchisePageClient() {
  const { locale, t } = useLocale();
  const benefits =
    locale === "tr"
      ? franchiseBenefits.map((b, i) => ({ title: trFranchise.benefits[i][0], description: trFranchise.benefits[i][1] }))
      : franchiseBenefits;
  const models =
    locale === "tr"
      ? franchiseModels.map((m, i) => ({
          title: trFranchise.models[i][0],
          description: trFranchise.models[i][1],
          footnote: trFranchise.models[i][2],
        }))
      : franchiseModels;
  const timeline =
    locale === "tr"
      ? franchiseTimeline.map((step, i) => ({ ...step, title: trFranchise.timeline[i][0], detail: trFranchise.timeline[i][1] }))
      : franchiseTimeline;
  const faqs =
    locale === "tr"
      ? franchiseFaqs.map((_, i) => ({ question: trFranchise.faqs[i][0], answer: trFranchise.faqs[i][1] }))
      : franchiseFaqs;
  const traits = locale === "tr" ? trFranchise.traits : idealPartnerTraits;

  return (
    <main id="main" className="pb-24 md:pb-0">
      <HeroSection
        title={t.franchise.heroTitle}
        statement={t.franchise.heroStatement}
        imageSrc={storeAssets.teaHero}
        imageAlt="Lazika tea products and tea-led cafe concept"
        primaryCta={{ label: t.franchise.heroPrimary, href: "#franchise-application" }}
        secondaryCta={{ label: t.franchise.heroSecondary, href: "/contact" }}
      />

      <section id="why-us" className="border-y border-border bg-card py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="max-w-2xl font-heading text-3xl font-semibold sm:text-4xl md:text-5xl">{t.franchise.whyTitle}</h2>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{t.franchise.whyText}</p>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b, i) => (
              <FranchiseBenefitCard key={b.title} title={b.title} description={b.description} icon={<IconFor index={i} />} delay={i * 0.04} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-heading text-3xl font-semibold sm:text-4xl">{t.franchise.modelsTitle}</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">{t.franchise.modelsText}</p>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {models.map((m) => (
              <li key={m.title}>
                <Card className="h-full border-border bg-card">
                  <CardHeader>
                    <CardTitle className="font-heading text-xl">{m.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{m.description}</p>
                    <p className="mt-4 text-sm font-medium text-foreground">{m.footnote}</p>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/30 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:grid-cols-2 sm:px-6">
          <div>
            <h2 className="font-heading text-3xl font-semibold sm:text-4xl">{t.franchise.partnerTitle}</h2>
            <ul className="mt-6 space-y-3 text-muted-foreground">
              {traits.map((trait) => (
                <li key={trait} className="flex gap-2">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                  <span>{trait}</span>
                </li>
              ))}
            </ul>
          </div>
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="font-heading text-xl">{t.franchise.investmentTitle}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-muted-foreground">
              <p>{t.franchise.investmentOne}</p>
              <p>{t.franchise.investmentTwo}</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-heading text-3xl font-semibold sm:text-4xl">{t.franchise.timelineTitle}</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">{t.franchise.timelineText}</p>
          <div className="mt-12">
            <FranchiseTimeline steps={timeline} />
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="text-center font-heading text-3xl font-semibold sm:text-4xl">{t.franchise.faqTitle}</h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-muted-foreground">{t.franchise.faqText}</p>
          <div className="mt-10">
            <FAQAccordion items={faqs} />
          </div>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <FranchiseApplicationForm />
          <p className="mt-6 text-center text-sm text-muted-foreground">
            {t.franchise.preferEmail}{" "}
            <Link href="/contact" className="font-medium text-foreground underline-offset-4 hover:underline">
              {t.franchise.reachHq}
            </Link>
            .
          </p>
        </div>
      </section>

      <FranchiseStickyCta />
    </main>
  );
}

function IconFor({ index }: { index: number }) {
  const Icon = icons[index % icons.length];
  return <Icon className="size-6" aria-hidden />;
}
