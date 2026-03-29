import { createOgImage, ogSize } from "@/lib/og-image";

export const alt = "Witness privacy policy";
export const size = ogSize;

export default function OpenGraphImage() {
  return createOgImage({
    title: "Privacy policy for Witness.",
    description: "Prelaunch privacy information for the Witness landing page and waitlist.",
    badge: "Privacy",
  });
}
