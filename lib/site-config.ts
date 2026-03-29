import type { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@usewitness.app",
  appStoreUrl: process.env.NEXT_PUBLIC_APP_STORE_URL || undefined,
  waitlistProvider: process.env.WAITLIST_PROVIDER ?? "supabase",
  socialLinks: {
    instagram: "#",
    x: "#",
    tiktok: "#",
  },
};
