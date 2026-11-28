import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { withBasePath } from "@/lib/site-path";

const dmSans = localFont({
  src: "./fonts/dm-sans-latin.woff2",
  variable: "--font-dm-sans",
  weight: "100 1000",
  display: "swap",
});

const fragmentMono = localFont({
  src: "./fonts/fragment-mono-latin.woff2",
  variable: "--font-fragment-mono",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Katherine Wong | Product Designer",
  description:
    "Selected product design work by Katherine Wong across AI compliance, healthcare staffing, pet care and energy.",
  icons: {
    icon: withBasePath("/favicon.ico"),
    apple: withBasePath("/seo/apple-touch-icon.png"),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${fragmentMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[var(--bg-page)] text-[var(--text-body)] font-sans">
        {children}
      </body>
    </html>
  );
}
