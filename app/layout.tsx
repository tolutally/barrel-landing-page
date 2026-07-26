import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Barrel - Make complex payments easily",
  description: "Barrel is the ultimate foreign payments concierge, making it easy to pay suppliers, manufacturers, schools, and hospital bills abroad. Fund in whatever you hold, we pay directly.",
  metadataBase: new URL("https://barrel.money"),
  manifest: "/barrel-favicon1/site.webmanifest",
  openGraph: {
    title: "Barrel - Make complex payments easily",
    description: "Barrel is the ultimate foreign payments concierge, making it easy to pay suppliers, manufacturers, schools, and hospital bills abroad. Fund in whatever you hold, we pay directly.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Barrel - Make complex payments easily" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Barrel - Make complex payments easily",
    description: "Barrel is the ultimate foreign payments concierge, making it easy to pay suppliers, manufacturers, schools, and hospital bills abroad. Fund in whatever you hold, we pay directly.",
    images: ["/og.png"],
  },
  icons: {
    icon: [
      { url: "/barrel-favicon1/favicon.ico" },
      { url: "/barrel-favicon1/favicon.svg", type: "image/svg+xml" },
      { url: "/barrel-favicon1/favicon-96x96.png", type: "image/png", sizes: "96x96" },
    ],
    shortcut: "/barrel-favicon1/favicon.ico",
    apple: "/barrel-favicon1/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
