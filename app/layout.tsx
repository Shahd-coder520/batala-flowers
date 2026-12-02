import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import { CartProvider } from "@/context/CartContext";
import "./globals.css";

const ibmArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "بَتَلة | متجر الورود والهدايا الفاخرة",
  description: "باقات ورد طبيعي منسّقة بعناية لكل مناسباتك مع توصيل سريع وبطاقات إهداء مخصصة.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="scroll-smooth">
      <body
        className={`${ibmArabic.className} antialiased bg-[#FAF8F5] text-[#1B3B2B]`}
      >
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}