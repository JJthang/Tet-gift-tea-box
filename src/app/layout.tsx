import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: 'Hộp Quà Trà Tết 2025 - Auraleaf | Quà Tặng Tết Cao Cấp',
  description: 'Mua hộp quà trà Tết 2025 cao cấp tại Auraleaf. Trà hữu cơ 100%, đóng gói sang trọng, phù hợp làm quà tặng Tết cho đối tác, khách hàng và người thân. Giao hàng toàn quốc.',
  keywords: [
    'hộp quà trà tết',
    'quà tặng tết cao cấp',
    'trà tết 2025',
    'hộp trà tặng tết',
    'quà tết doanh nghiệp',
    'trà hữu cơ',
    'auraleaf',
    'quà tết sang trọng',
    'set trà cao cấp',
    'ấm trà tử sa'
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
