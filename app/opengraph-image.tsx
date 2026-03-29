import { createOgImage, ogSize } from "@/lib/og-image";

export const alt = "Witness - social habit tracker with real accountability";
export const size = ogSize;

export default function OpenGraphImage() {
  return createOgImage({
    title: "The habit tracker that only counts when someone else confirms it.",
    description: "Track the proof. Send it out. Get the stamp. Keep the streak honest.",
    badge: "Landing page",
  });
}
