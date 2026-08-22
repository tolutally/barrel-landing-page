import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.gobarrel.co"),
  manifest: "/barrel-favicon1/site.webmanifest",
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
      <body>{children}</body>
    </html>
  );
}
