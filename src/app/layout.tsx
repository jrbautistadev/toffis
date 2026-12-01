import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { business } from "@/config/business";
import { siteUrl } from "./site-url";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--display",
});
const body = DM_Sans({ subsets: ["latin"], variable: "--body" });
const seo = {
  title: business.seo.title,
  description: business.seo.description,
};
const images = siteUrl
  ? [new URL(business.seo.preview, siteUrl).href]
  : undefined;
export const metadata: Metadata = {
  ...seo,
  ...(siteUrl && {
    metadataBase: new URL(siteUrl),
    alternates: { canonical: siteUrl },
  }),
  openGraph: {
    ...seo,
    type: "website",
    images,
    locale: "en_PH",
    siteName: business.name,
    url: siteUrl,
  },
  twitter: { card: images ? "summary_large_image" : "summary", images, ...seo },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-PH" className={display.variable + " " + body.variable}>
      <body>{children}</body>
    </html>
  );
}
