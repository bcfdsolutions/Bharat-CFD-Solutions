import type { Metadata } from "next";
import RegionalLandingLayout from "@/app/components/regions/RegionalLandingLayout";
import { regionalMarkets } from "@/app/components/regions/regionsData";

const market = regionalMarkets[1];

export const metadata: Metadata = {
  title: market.seoTitle,
  description: market.metaDescription,
  keywords: market.keywords,
  alternates: { canonical: `/${market.slug}` },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "BHARAT CFD Solutions",
    url: `/${market.slug}`,
    title: market.seoTitle,
    description: market.metaDescription,
    images: [
      { url: market.heroImage, width: 1344, height: 756, alt: market.heroAlt },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: market.seoTitle,
    description: market.metaDescription,
    images: [market.heroImage],
  },
};

export default function MiddleEastConsultancyPage() {
  return <RegionalLandingLayout market={market} />;
}
