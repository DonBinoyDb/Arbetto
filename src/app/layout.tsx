import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Arbetto — Restaurant Operating System",
  description:
    "One intelligent platform to manage your people, operations and business. Built for the way restaurants work.",
  icons: {
    icon: "/logo-arbetto.svg",
    apple: "/logo-arbetto.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} scroll-smooth antialiased`}>
      <body className="min-h-screen bg-[#F7F5FC] text-[#111827] font-sans selection:bg-purple-200 selection:text-purple-900">
        {children}
      </body>
    </html>
  );
}
