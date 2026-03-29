import type { Metadata } from "next";

import { Container } from "@/components/container";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy | Witness",
  description: "Privacy information for the Witness landing page and prelaunch waitlist.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: "Privacy Policy | Witness",
    description: "Privacy information for the Witness landing page and prelaunch waitlist.",
    url: `${siteConfig.siteUrl}/privacy`,
    images: ["/privacy/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Witness",
    description: "Privacy information for the Witness landing page and prelaunch waitlist.",
    images: ["/privacy/opengraph-image"],
  },
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background py-24 text-foreground">
      <Container className="max-w-3xl">
        <h1 className="font-display text-[3rem] leading-none tracking-[-0.06em]">Privacy Policy</h1>
        <p className="mt-6 text-lg leading-8 text-muted">
          This placeholder policy exists so the landing page has a real legal route during prelaunch. Replace it with final legal text before the public beta opens.
        </p>
      </Container>
    </main>
  );
}
