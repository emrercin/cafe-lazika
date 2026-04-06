import type { Metadata } from "next";
import { Baloo_2, Nunito } from "next/font/google";
import { AnalyticsScripts } from "@/components/analytics-scripts";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-sans",
  subsets: ["latin"],
});

const baloo = Baloo_2({
  variable: "--font-heading",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cafelazika.com"),
  title: "Cafe Lazika | Franchise Basvuru",
  description:
    "Cafe Lazika tek sayfa franchise sitesi. Basvuru formu, modern deneyim ve yuksek donusum odakli yapi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${nunito.variable} ${baloo.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <AnalyticsScripts />
        {children}
      </body>
    </html>
  );
}
