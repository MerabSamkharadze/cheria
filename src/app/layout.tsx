import type { Metadata, Viewport } from "next";
import { firago, notoGeorgian } from "./fonts";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "ჩერია ფოტინე — ხელნაკეთი ნაქსოვი",
  description:
    "ხელით ნაქსოვი ბალაკლავები, ქუდები, ხელთათმნები და ჩანთები. დამზადებულია საქართველოში, შეკვეთით, თქვენს ფერში.",
};

export const viewport: Viewport = {
  themeColor: "#f4f1e6",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ka" className={`${firago.variable} ${notoGeorgian.variable}`}>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
