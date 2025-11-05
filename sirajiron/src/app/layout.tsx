import type { Metadata } from "next";
import { Inter, Rajdhani } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const rajdhani = Rajdhani({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.sirajiron.com.bd",
  ),
  title: {
    default: "Siraj Iron Pvt. Ltd.",
    template: "%s | Siraj Iron Pvt. Ltd.",
  },
  description:
    "Siraj Iron Pvt. Ltd. delivers precision metal fabrication, sheet forging, and industrial steel solutions across Bangladesh and the region.",
  keywords: [
    "Siraj Iron",
    "steel fabrication",
    "metal works Bangladesh",
    "industrial manufacturing",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.sirajiron.com.bd",
    siteName: "Siraj Iron Pvt. Ltd.",
    title: "Siraj Iron Pvt. Ltd.",
    description:
      "Precision steel fabrication, sheet forging, and industrial manufacturing excellence from Siraj Iron Pvt. Ltd.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Siraj Iron Pvt. Ltd.",
    description:
      "Precision steel fabrication, sheet forging, and industrial manufacturing excellence from Siraj Iron Pvt. Ltd.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background text-foreground",
          inter.variable,
          rajdhani.variable,
        )}
      >
        {children}
      </body>
    </html>
  );
}
