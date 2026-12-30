import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Akbar Eka Putra | Founder & Software Engineer",
  description:
    "Personal portfolio of Akbar Eka Putra, Founder & Software Engineer at Rabkaera. Building practical systems across Applied AI (RAG & LLM), Full-Stack Web, Mobile Apps, and IoT.",
  metadataBase: new URL("https://akbarekaputra01.vercel.app"),
  openGraph: {
    title: "Akbar Eka Putra | Founder & Software Engineer",
    description:
      "Founder & Software Engineer at Rabkaera. Applied AI, Full-Stack Web, Mobile Apps, and IoT engineering from Indonesia.",
    url: "https://akbarekaputra01.vercel.app",
    siteName: "Akbar Eka Putra",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Akbar Eka Putra | Founder & Software Engineer",
    description:
      "Building practical digital systems across AI, Web, Mobile Apps, and IoT.",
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
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-canvas text-jet">
        {children}
      </body>
    </html>
  );
}
