import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CAW Icons — Minimal SVG, Currency & CDN Icon Library",
  description:
    "Open developer icon library. Copy SVG, HTML classes, React components, or load via CDN. Featuring the official 2025 Saudi Riyal symbol, global currencies, and BW brand icons.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="stylesheet" href="/cdn/caw-icons.css" />
      </head>
      <body className="min-h-full bg-white text-ink font-sans selection:bg-primary/15 selection:text-navy">
        {children}
      </body>
    </html>
  );
}
