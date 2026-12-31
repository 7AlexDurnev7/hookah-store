import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { AgeGateModal } from "@/components/product/AgeGateModal";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "HOOK — премиальные кальяны",
  description:
    "Светлая студийная витрина кальянов, колб, чаш и табака. Только для лиц старше 18 лет.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${manrope.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-white font-sans text-[#111827] antialiased">
        <AgeGateModal>{children}</AgeGateModal>
      </body>
    </html>
  );
}
