import type { Metadata } from "next";
import { Header } from "@/components/sites/genz/Header";
import { Footer } from "@/components/sites/genz/Footer";
import "./globals.css";

export const metadata: Metadata = { title: { default: "GENZ", template: "%s | GENZ" }, description: "Thiết kế hiệu năng cho nhịp sống thành thị." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800;900&family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Manrope:wght@200..800&family=Noto+Serif:wght@400;500;600;700&family=Oxanium:wght@200..800&family=Tac+One&display=swap" />
      </head>
      <body suppressHydrationWarning><Header />{children}<Footer /></body>
    </html>
  );
}
