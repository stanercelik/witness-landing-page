import type { Metadata } from "next";

import { Container } from "@/components/container";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms of Use | Witness",
  description: "Terms of use for the Witness landing page and waitlist.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: "Terms of Use | Witness",
    description: "Terms of use for the Witness landing page and waitlist.",
    url: `${siteConfig.siteUrl}/terms`,
    images: ["/terms/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Use | Witness",
    description: "Terms of use for the Witness landing page and waitlist.",
    images: ["/terms/opengraph-image"],
  },
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-background py-24 text-foreground">
      <Container className="max-w-3xl">
        <h1 className="font-display text-[3rem] leading-none tracking-[-0.06em]">Terms of Use</h1>
        <p className="mt-6 text-lg leading-8 text-muted">
          This placeholder terms page keeps footer links live during implementation. Replace it with your final legal copy before launch.
        </p>
      </Container>
    </main>
  );
}
