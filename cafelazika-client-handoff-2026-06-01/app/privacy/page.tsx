"use client";

import { useLocale } from "@/lib/locale-context";

export default function PrivacyPage() {
  const { locale } = useLocale();

  return (
    <article className="mx-auto w-full max-w-3xl px-6 py-16">
      <h1 className="font-heading text-4xl">{locale === "tr" ? "Gizlilik Politikası" : "Privacy Policy"}</h1>
      <p className="mt-6 text-muted-foreground">
        {locale === "tr"
          ? "Franchise başvuru verileri yalnızca iş ortaklığı fırsatlarını değerlendirmek ve talebinize yanıt vermek için kullanılır."
          : "Franchise inquiry data is used only to evaluate partnership opportunities and respond to your request."}
      </p>
      <p className="mt-4 text-muted-foreground">
        {locale === "tr"
          ? "Gönderilen bilgiler e-posta ve onaylı dahili talep sistemlerinde saklanabilir. Kişisel verileri satmayız. Silme veya güncelleme talepleri için franchise ekibimizle iletişime geçin."
          : "Submitted information may be stored in email and approved internal lead systems. We do not sell personal data. To request deletion or updates, contact our franchise team."}
      </p>
    </article>
  );
}
