import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Naprawa Spłuczki WC Białystok | Szybki Serwis 24/7",
  description: "Pogotowie hydrauliczne Białystok. Naprawa spłuczek podtynkowych i natynkowych. Dojazd dziś. Tel: 534 939 336",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" className="scroll-smooth">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetBrainsMono.variable} antialiased bg-slate-50 text-slate-900 selection:bg-cyan-100 selection:text-cyan-900`}
      >
        {children}
      </body>
    </html>
  );
}
