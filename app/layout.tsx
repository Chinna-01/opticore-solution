import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "@/styles/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://opticoresolution.vercel.app"),
  title: {
    default: "OptiCore Solutions | Distribution, Inventory & Sales Software",
    template: "%s | OptiCore Solutions",
  },
  description:
    "OptiCore Solutions builds OptiCore DMS and custom inventory, sales force automation, van sales, billing and ERP integration software for manufacturing, trading and distribution businesses. Free demo and pilot available.",
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/brand/op-core-logo.png", type: "image/png" },
    ],
    shortcut: "/icon.png",
    apple: "/brand/op-core-logo.png",
  },
  keywords: [
    "OptiCore Solutions",
    "OptiCore DMS",
    "distribution management software",
    "van sales software",
    "business automation",
    "inventory management software",
    "CRM",
    "SFA",
    "billing software",
    "web development",
  ],
  openGraph: {
    title: "OptiCore Solutions | Software that runs your distribution business",
    description:
      "Inventory, sales force automation, van sales, billing and ERP integrations. Free demo and pilot for founding clients.",
    siteName: "OptiCore Solutions",
    url: "/",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/brand/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "OptiCore Solutions: software that runs your distribution business. Free demo and pilot.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "OptiCore Solutions | Software that runs your distribution business",
    description: "Inventory, SFA, van sales, billing and ERP integrations. Free demo and pilot.",
    images: ["/brand/og-image.jpg"],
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
      className={`${geistSans.variable} ${geistMono.variable} dark scroll-smooth antialiased`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
