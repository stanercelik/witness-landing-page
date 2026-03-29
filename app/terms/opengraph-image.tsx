import { createOgImage, ogSize } from "@/lib/og-image";

export const alt = "Witness terms of use";
export const size = ogSize;

export default function OpenGraphImage() {
  return createOgImage({
    title: "Terms of use for Witness.",
    description: "Prelaunch terms information for the Witness landing page and waitlist.",
    badge: "Terms",
  });
}
