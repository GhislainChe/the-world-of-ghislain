import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const spaceGrotesk = localFont({
  src: "../../public/fonts/space-grotesk.woff2",
  variable: "--font-space-grotesk",
  weight: "400 700",
  display: "swap",
});

const instrumentSerif = localFont({
  src: "../../public/fonts/instrument-serif.woff2",
  variable: "--font-instrument-serif",
  weight: "400",
  display: "swap",
  preload: false,
});

const inter = localFont({
  src: "../../public/fonts/inter.woff2",
  variable: "--font-inter",
  weight: "400 700",
  display: "swap",
});

const jetBrainsMono = localFont({
  src: "../../public/fonts/jetbrains-mono.woff2",
  variable: "--font-jetbrains-mono",
  weight: "400 700",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "The World of Ghislain",
  description: "I build what people use and feel.",
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F5F3EE",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${instrumentSerif.variable} ${inter.variable} ${jetBrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
