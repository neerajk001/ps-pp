import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://paramsukh-privacypolicy.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "ParamSukh Gurukool — Privacy Policy",
  description:
    "Privacy Policy for the ParamSukh Gurukool mobile application. Learn how we collect, use, and safeguard your personal information.",
  robots: { index: true, follow: true },
  openGraph: {
    title: "ParamSukh Gurukool — Privacy Policy",
    description:
      "How ParamSukh Gurukool collects, uses, and protects your personal information.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#d97706",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
