import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CAW Icons — Developer SVG, Currency & CDN Icon Library",
  description:
    "Open developer icon library like Bootstrap Icons & Font Awesome. Copy SVG, HTML classes, React components, or load via CDN. Featuring the official 2025 Saudi Riyal symbol, global currencies, and BW brand icons.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        {/* Live self-hosted CDN stylesheet so live icon demos work immediately */}
        <link rel="stylesheet" href="/cdn/caw-icons.css" />
      </head>
      <body className="min-h-full bg-slate-50 text-slate-900 dark:bg-[#090d16] dark:text-slate-100 font-sans selection:bg-sky-500/20 selection:text-sky-600 dark:selection:text-sky-300">
        {children}
      </body>
    </html>
  );
}
