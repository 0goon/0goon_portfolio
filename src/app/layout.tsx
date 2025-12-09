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
  title: "Portfolio | Creative Developer",
  description: "모던하고 전문적인 개인 포트폴리오 웹사이트입니다. 프론트엔드 개발자의 경력, 역량, 프로젝트를 소개합니다.",
  keywords: ["포트폴리오", "프론트엔드", "개발자", "웹 개발", "React", "Next.js"],
  authors: [{ name: "Your Name" }],
  openGraph: {
    title: "Portfolio | Creative Developer",
    description: "모던하고 전문적인 개인 포트폴리오 웹사이트",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
