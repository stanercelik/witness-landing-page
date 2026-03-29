import Script from "next/script";

import { LandingPage } from "@/components/landing-page";
import { siteConfig } from "@/lib/site-config";

const productSchema = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: "Witness",
  operatingSystem: "iOS",
  applicationCategory: "LifestyleApplication",
  description:
    "Witness is a social habit tracker where a habit only counts when someone else confirms it.",
  offers: [
    { "@type": "Offer", price: "0", priceCurrency: "USD", name: "Witness Free" },
    { "@type": "Offer", price: "2.99", priceCurrency: "USD", name: "Witness Pro Monthly" },
    { "@type": "Offer", price: "19.99", priceCurrency: "USD", name: "Witness Pro Annual" },
  ],
  url: siteConfig.siteUrl,
};

export default function Page() {
  return (
    <>
      <Script id="witness-ld-json" type="application/ld+json">
        {JSON.stringify(productSchema)}
      </Script>
      <LandingPage />
    </>
  );
}
