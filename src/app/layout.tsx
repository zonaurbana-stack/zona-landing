import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

const inter = localFont({
  variable: "--font-inter",
  src: "./fonts/inter.woff2",
  weight: "100 900",
});

const outfit = localFont({
  variable: "--font-outfit",
  src: "./fonts/outfit.woff2",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Zona Urbana | Publicidad Vial Estratégica",
  description: "Tu marca donde todos miran. Publicidad en vía pública de alto impacto.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" data-theme="gray">
      <body
        className={`${inter.variable} ${outfit.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Analytics />
        {process.env.NEXT_PUBLIC_GA_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        )}
      </body>
    </html>
  );
}
