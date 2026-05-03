import type { Metadata } from "next";
import { Space_Grotesk, DM_Mono } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-display",
  display: "swap",
});

const mono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sijia (Fish) Shao — Design Engineer & Product Manager",
  description:
    "Portfolio of Sijia (Fish) Shao — UW MSTI student bridging hardware, software, and product strategy.",
  metadataBase: new URL("https://sijia-shao.vercel.app"),
  openGraph: {
    title: "Sijia (Fish) Shao",
    description:
      "Design Engineer · Product Manager · Full-Stack Designer based in Seattle.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
