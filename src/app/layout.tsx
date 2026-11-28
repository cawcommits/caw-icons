import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CAW Icons — Minimal SVG, Currency & CDN Icon Library",
  description:
    "Open developer icon library. Copy SVG, HTML classes, React & Vue components, or load via CDN. Featuring the official 2025 Saudi Riyal symbol, global currencies, and BW brand icons.",
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("caw-theme");if(t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches)){document.documentElement.classList.add("dark");}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`h-full antialiased ${instrumentSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="stylesheet" href="/cdn/caw-icons.css" />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full bg-canvas text-ink font-sans selection:bg-primary/15 selection:text-navy">
        {children}
      </body>
    </html>
  );
}
