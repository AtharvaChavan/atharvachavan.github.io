import type { Metadata, Viewport } from "next";
import { Geist_Mono, Instrument_Serif, Inter } from "next/font/google";
import { CommandMenu } from "@/components/command-menu";
import { Footer } from "@/components/footer";
import { Navigation } from "@/components/navigation";
import { Providers } from "@/components/providers";
import { preferencesScript } from "@/lib/preferences-script";
import { site } from "@/lib/site";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
});

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: "en_AU",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#08080a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-AU"
      data-theme="dark"
      className={`${instrumentSerif.variable} ${inter.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: preferencesScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="label fixed left-4 top-4 z-50 -translate-y-20 bg-ink px-4 py-3 text-bg focus:translate-y-0"
        >
          Skip to content
        </a>
        <Providers>
          <Navigation />
          {children}
          <Footer />
          <CommandMenu />
        </Providers>
      </body>
    </html>
  );
}
