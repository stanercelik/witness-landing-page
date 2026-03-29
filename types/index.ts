export type WaitlistFormState = "idle" | "submitting" | "success" | "error";

export type MockScreenVariant = "home" | "approval" | "feed" | "profile";

export interface SiteConfig {
  siteUrl: string;
  contactEmail: string;
  appStoreUrl?: string;
  waitlistProvider: string;
  socialLinks: Record<string, string>;
}

export interface NavItem {
  label: string;
  href: `#${string}`;
}

export interface HeroContent {
  eyebrow: string;
  title: string;
  highlightedText: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  note: string;
  stats: { value: string; label: string }[];
}

export interface SocialProofItem {
  label: string;
  value: string;
}

export interface FeatureScrollItem {
  step: string;
  title: string;
  description: string;
  accent: string;
}

export interface BentoCard {
  eyebrow: string;
  title: string;
  description: string;
  value?: string;
  footnote?: string;
}

export interface FeatureHighlightContent {
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
}

export interface BenefitItem {
  title: string;
  description: string;
  metric: string;
}

export interface FeatureCard {
  eyebrow: string;
  title: string;
  description: string;
}

export interface PricingTier {
  name: string;
  price: string;
  cadence: string;
  description: string;
  highlighted?: boolean;
  badge?: string;
  features: string[];
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  handle: string;
  initials: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface MockScreen {
  variant: MockScreenVariant;
  label: string;
  title: string;
  description: string;
}

export interface LandingContent {
  navItems: NavItem[];
  hero: HeroContent;
  socialProofItems: SocialProofItem[];
  featureScrollItems: FeatureScrollItem[];
  bentoCards: BentoCard[];
  featureHighlight: FeatureHighlightContent;
  benefits: BenefitItem[];
  featureCards: FeatureCard[];
  pricingTiers: PricingTier[];
  testimonials: Testimonial[];
  faqs: FaqItem[];
  mockScreens: MockScreen[];
}

export interface WaitlistPayload {
  email: string;
  firstName?: string;
  source?: string;
  locale: "en";
}
