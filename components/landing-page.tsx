import { ArrowRight, CheckCircle2, ChevronRight, Sparkles, Star } from "lucide-react";

import { Container } from "@/components/container";
import { PhoneMockup } from "@/components/phone-mockup";
import { Reveal } from "@/components/reveal";
import { SmoothScrollLink } from "@/components/smooth-scroll-link";
import { ThemeToggle } from "@/components/theme-toggle";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { AvatarCircles } from "@/components/ui/avatar-circles";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShineBorder } from "@/components/ui/shine-border";
import { TextHighlight } from "@/components/ui/text-highlight";
import { WaitlistForm } from "@/components/waitlist-form";
import { landingContent } from "@/content/landing";
import { siteConfig } from "@/lib/site-config";

export function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      <div className="page-gradient pointer-events-none absolute inset-0 opacity-90" />
      <div className="noise pointer-events-none absolute inset-0 opacity-[0.13]" />

      <HeaderSection />

      <main className="relative z-[1]">
        <HeroSection />
        <FeatureScrollSection />
        <BentoGridSection />
        <FeatureHighlightSection />
        <BenefitsSection />
        <FeaturesSection />
        <TestimonialsSection />
        <PricingSection />
        <FaqSection />
        <CtaSection />
      </main>

      <FooterSection />
    </div>
  );
}

function HeaderSection() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-[rgba(247,245,242,0.72)] backdrop-blur-2xl dark:bg-[rgba(10,11,16,0.72)]">
      <Container className="flex h-18 items-center justify-between gap-4 py-4">
        <SmoothScrollLink href="#hero" className="inline-flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/70 bg-panel text-sm font-semibold shadow-[0_12px_30px_rgba(11,11,14,0.08)]">
            W
          </span>
          <div>
            <p className="font-display text-[1.35rem] leading-none tracking-[-0.05em]">Witness</p>
            <p className="text-[10px] uppercase tracking-[0.28em] text-muted">social accountability</p>
          </div>
        </SmoothScrollLink>

        <nav className="hidden items-center gap-7 lg:flex">
          {landingContent.navItems.map((item) => (
            <SmoothScrollLink key={item.href} href={item.href} className="text-sm text-muted transition hover:text-foreground">
              {item.label}
            </SmoothScrollLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <SmoothScrollLink href="#cta">
            <Button className="rounded-full px-5" size="default">
              Join waitlist
            </Button>
          </SmoothScrollLink>
        </div>
      </Container>
    </header>
  );
}

function HeroSection() {
  const hero = landingContent.hero;

  return (
    <section id="hero" className="scroll-target relative pt-10 sm:pt-14">
      <Container className="grid items-start gap-10 pb-18 lg:grid-cols-[1.05fr_0.95fr] lg:pb-24">
        <Reveal className="space-y-8">
          <div className="space-y-5">
            <Badge className="w-fit rounded-full border-white/35 bg-panel/80 px-4 py-1.5 text-[10px] tracking-[0.26em] shadow-[0_12px_28px_rgba(11,11,14,0.08)]">
              {hero.eyebrow}
            </Badge>

            <div className="space-y-5">
              <h1 className="max-w-[13ch] font-display text-[3.2rem] leading-[0.95] tracking-[-0.07em] sm:text-[4.8rem] lg:text-[6.2rem]">
                {hero.title} <TextHighlight tone="gold">{hero.highlightedText}</TextHighlight>
              </h1>
              <p className="max-w-[36rem] text-lg leading-8 text-muted sm:text-xl">{hero.subtitle}</p>
            </div>
          </div>

          <div className="max-w-[40rem]">
            <WaitlistForm source="hero" />
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-2">
              <p className="text-[11px] uppercase tracking-[0.24em] text-muted">Witness circles</p>
              <div className="flex items-center gap-4">
                <AvatarCircles items={[{ initials: "LI" }, { initials: "KA" }, { initials: "AR" }, { initials: "MI" }]} />
                <p className="max-w-[18rem] text-sm leading-6 text-muted">{hero.note}</p>
              </div>
            </div>
            <SmoothScrollLink href="#feature-scroll" className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
              <span>See the flow</span>
              <ArrowRight className="h-4 w-4" />
            </SmoothScrollLink>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {hero.stats.map((stat) => (
              <div key={stat.label} className="glass-panel rounded-[24px] p-4">
                <p className="font-display text-[2rem] leading-none tracking-[-0.06em]">{stat.value}</p>
                <p className="mt-2 text-sm text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="relative flex min-h-[36rem] items-center justify-center lg:min-h-[44rem]" delay={80}>
          <div className="absolute inset-x-10 top-0 h-44 rounded-full bg-[radial-gradient(circle,rgba(247,208,113,0.48),transparent_68%)] blur-3xl dark:bg-[radial-gradient(circle,rgba(247,208,113,0.18),transparent_68%)]" />
          <div className="absolute left-[5%] top-[14%] max-w-[12rem] rotate-[-8deg] rounded-[26px] border border-white/20 bg-panel/80 p-4 shadow-[0_20px_60px_rgba(11,11,14,0.16)]">
            <p className="text-[10px] uppercase tracking-[0.22em] text-muted">Approval energy</p>
            <p className="mt-2 text-sm leading-6 text-foreground">
              <TextHighlight tone="rose">Pending days feel unresolved.</TextHighlight> Approved days feel earned.
            </p>
          </div>
          <div className="absolute right-[4%] top-[8%] hidden rounded-full border border-white/20 bg-panel/78 px-4 py-2 text-sm text-muted shadow-[0_14px_35px_rgba(11,11,14,0.15)] md:block">
            Built for iPhone
          </div>
          <div className="absolute bottom-[7%] left-0 hidden max-w-[14rem] rounded-[24px] border border-white/20 bg-panel/82 p-4 text-sm leading-6 text-muted shadow-[0_18px_45px_rgba(11,11,14,0.15)] md:block">
            <span className="font-semibold text-foreground">Social accountability</span> without turning your habit into a performance.
          </div>
          <div className="relative z-[1] flex items-center justify-center gap-4">
            <PhoneMockup variant="feed" className="hidden translate-y-12 md:block" />
            <PhoneMockup variant="home" emphasized className="z-[2]" />
            <PhoneMockup variant="approval" className="hidden -translate-y-10 lg:block" />
          </div>
        </Reveal>
      </Container>

      <Container className="pb-16">
        <div className="grid gap-3 md:grid-cols-4">
          {landingContent.socialProofItems.map((item, index) => (
            <Reveal key={item.value} delay={100 + index * 80}>
              <div className="glass-panel h-full rounded-[24px] p-4">
                <p className="text-[11px] uppercase tracking-[0.24em] text-muted">{item.value}</p>
                <p className="mt-3 text-sm leading-6 text-foreground/85">{item.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function FeatureScrollSection() {
  return (
    <section id="feature-scroll" className="scroll-target section-shell">
      <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:sticky lg:top-28 lg:h-fit">
          <Reveal className="space-y-5">
            <p className="section-label">Feature scroll section</p>
            <h2 className="section-title max-w-[12ch]">
              The loop feels better when the <TextHighlight tone="mint">friction is visible.</TextHighlight>
            </h2>
            <p className="max-w-[32rem] text-lg leading-8 text-muted">
              Witness is intentionally built around a sequence. You do not tap once and pretend the day is settled. You move through a ritual.
            </p>
          </Reveal>
        </div>

        <div className="space-y-5">
          {landingContent.featureScrollItems.map((item, index) => (
            <Reveal key={item.step} delay={index * 90}>
              <div className="scroll-card">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-foreground text-sm font-semibold text-background">
                        {item.step}
                      </span>
                      <Badge className="rounded-full border-white/10 bg-white/10 px-3 py-1 text-[10px] tracking-[0.24em] text-white">
                        {item.accent}
                      </Badge>
                    </div>
                    <div>
                      <h3 className="text-[1.8rem] font-semibold tracking-[-0.05em] text-white">{item.title}</h3>
                      <p className="mt-3 max-w-[30rem] text-base leading-7 text-white/70">{item.description}</p>
                    </div>
                  </div>
                  <ChevronRight className="mt-1 hidden h-6 w-6 text-white/45 sm:block" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function BentoGridSection() {
  return (
    <section id="bento-grid" className="scroll-target section-shell">
      <Container className="space-y-8">
        <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-4">
            <p className="section-label">Bento grid section</p>
            <h2 className="section-title max-w-[12ch]">
              Tiny surfaces, <TextHighlight tone="gold">strong memory.</TextHighlight>
            </h2>
          </div>
          <p className="max-w-[33rem] text-base leading-7 text-muted">
            The interface is small-screen native, but the product language is deliberate: bright witness circles, dark stamped cells, and tactile surfaces that never feel generic.
          </p>
        </Reveal>

        <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal className="glass-panel relative overflow-hidden rounded-[34px] p-6">
            <div className="absolute right-8 top-8">
              <AvatarCircles items={[{ initials: "LI" }, { initials: "MI" }, { initials: "AR" }, { initials: "KA" }]} />
            </div>
            <p className="section-label">iPhone device mockup</p>
            <h3 className="mt-3 max-w-[10ch] text-[2.4rem] font-semibold tracking-[-0.06em] text-foreground">
              The grid shows status before words.
            </h3>
            <p className="mt-4 max-w-[28rem] text-base leading-7 text-muted">
              Approved, pending, self-saved, and rejected states read instantly. The UI gives accountability a visual hierarchy instead of flattening everything into one checkbox.
            </p>
            <div className="mt-8 flex justify-center">
              <PhoneMockup variant="profile" emphasized />
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {landingContent.bentoCards.map((card, index) => (
              <Reveal key={card.title} delay={index * 70}>
                <div className="glass-panel h-full rounded-[28px] p-5">
                  <p className="section-label">{card.eyebrow}</p>
                  <h3 className="mt-3 text-[1.45rem] font-semibold tracking-[-0.05em] text-foreground">{card.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{card.description}</p>
                  {card.value ? <p className="mt-6 font-display text-[2.1rem] leading-none tracking-[-0.06em]">{card.value}</p> : null}
                  {card.footnote ? <p className="mt-2 text-xs uppercase tracking-[0.22em] text-muted">{card.footnote}</p> : null}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function FeatureHighlightSection() {
  const content = landingContent.featureHighlight;

  return (
    <section id="feature-highlight" className="scroll-target section-shell">
      <Container>
        <ShineBorder className="rounded-[40px]">
          <div className="grid gap-8 rounded-[40px] p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
            <Reveal className="space-y-5">
              <p className="section-label">{content.eyebrow}</p>
              <h2 className="section-title max-w-[12ch]">{content.title}</h2>
              <p className="max-w-[34rem] text-base leading-8 text-muted">{content.description}</p>
              <div className="space-y-3">
                {content.bullets.map((bullet) => (
                  <div key={bullet} className="flex gap-3 rounded-[20px] border border-border/60 bg-[rgba(255,255,255,0.5)] p-4 dark:bg-[rgba(255,255,255,0.03)]">
                    <CheckCircle2 className="mt-1 h-4.5 w-4.5 shrink-0 text-foreground" />
                    <p className="text-sm leading-7 text-foreground/85">{bullet}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal className="flex items-center justify-center" delay={60}>
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(247,208,113,0.32),transparent_70%)] blur-3xl dark:bg-[radial-gradient(circle,rgba(247,208,113,0.16),transparent_70%)]" />
                <PhoneMockup variant="approval" emphasized className="relative z-[1]" />
              </div>
            </Reveal>
          </div>
        </ShineBorder>
      </Container>
    </section>
  );
}

function BenefitsSection() {
  return (
    <section id="benefits" className="scroll-target section-shell">
      <Container className="space-y-8">
        <Reveal className="space-y-4">
          <p className="section-label">Benefits section</p>
          <h2 className="section-title max-w-[12ch]">
            A product that changes <TextHighlight tone="rose">behavior</TextHighlight>, not just bookkeeping.
          </h2>
        </Reveal>

        <div className="grid gap-4 lg:grid-cols-3">
          {landingContent.benefits.map((benefit, index) => (
            <Reveal key={benefit.title} delay={index * 80}>
              <div className="glass-panel h-full rounded-[30px] p-6">
                <p className="section-label">{benefit.metric}</p>
                <h3 className="mt-3 text-[1.55rem] font-semibold tracking-[-0.05em]">{benefit.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{benefit.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section id="features" className="scroll-target section-shell">
      <Container className="space-y-8">
        <Reveal className="space-y-4">
          <p className="section-label">Features section</p>
          <h2 className="section-title max-w-[14ch]">
            Built small-screen, <TextHighlight tone="mint">full of micro-interactions.</TextHighlight>
          </h2>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {landingContent.featureCards.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 60}>
              <div className="feature-panel h-full rounded-[28px] p-6">
                <p className="section-label">{feature.eyebrow}</p>
                <h3 className="mt-3 text-[1.4rem] font-semibold tracking-[-0.05em]">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{feature.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section id="testimonials" className="scroll-target section-shell">
      <Container className="space-y-8">
        <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-4">
            <p className="section-label">Testimonials section</p>
            <h2 className="section-title max-w-[11ch]">
              The product lands because the <TextHighlight tone="gold">approval moment</TextHighlight> is felt.
            </h2>
          </div>
          <AvatarCircles items={landingContent.testimonials.map((item) => ({ initials: item.initials }))} />
        </Reveal>

        <div className="grid gap-4 lg:grid-cols-2">
          {landingContent.testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.handle} delay={index * 80}>
              <div className="glass-panel h-full rounded-[30px] p-6">
                <Star className="h-5 w-5 text-[var(--star)]" />
                <p className="mt-5 text-lg leading-8 text-foreground">“{testimonial.quote}”</p>
                <div className="mt-6 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/70 bg-[linear-gradient(145deg,#fff8ec,#dfc8a8)] text-sm font-semibold text-foreground">
                    {testimonial.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted">
                      {testimonial.role} · {testimonial.handle}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function PricingSection() {
  return (
    <section id="pricing" className="scroll-target section-shell">
      <Container className="space-y-8">
        <Reveal className="space-y-4">
          <p className="section-label">Pricing section</p>
          <h2 className="section-title max-w-[12ch]">
            Clear tiers. <TextHighlight tone="gold">No fake urgency.</TextHighlight>
          </h2>
        </Reveal>

        <div className="grid gap-4 xl:grid-cols-3">
          {landingContent.pricingTiers.map((tier, index) => (
            <Reveal key={tier.name} delay={index * 80}>
              <div className={`pricing-panel ${tier.highlighted ? "pricing-panel--featured" : ""}`}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="section-label">{tier.badge ?? "Plan"}</p>
                    <h3 className="mt-3 text-[1.6rem] font-semibold tracking-[-0.05em]">{tier.name}</h3>
                  </div>
                  {tier.highlighted ? <Badge variant="dark">Recommended</Badge> : null}
                </div>
                <div className="mt-6 flex items-end gap-2">
                  <p className="font-display text-[3rem] leading-none tracking-[-0.06em]">{tier.price}</p>
                  <p className="pb-1 text-sm text-muted">{tier.cadence}</p>
                </div>
                <p className="mt-4 text-sm leading-7 text-muted">{tier.description}</p>
                <div className="mt-6 space-y-3">
                  {tier.features.map((feature) => (
                    <div key={feature} className="flex gap-3 text-sm text-foreground/88">
                      <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-foreground" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
                <SmoothScrollLink href="#cta" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-foreground">
                  Claim your spot
                  <ArrowRight className="h-4 w-4" />
                </SmoothScrollLink>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function FaqSection() {
  return (
    <section id="faq" className="scroll-target section-shell">
      <Container className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr]">
        <Reveal className="space-y-4">
          <p className="section-label">FAQ section</p>
          <h2 className="section-title max-w-[10ch]">
            Everything the waitlist should know <TextHighlight tone="rose">before launch.</TextHighlight>
          </h2>
        </Reveal>

        <Reveal>
          <Accordion type="single" collapsible className="space-y-3">
            {landingContent.faqs.map((item) => (
              <AccordionItem key={item.question} value={item.question} className="rounded-[24px] border-border/60 bg-panel/82">
                <AccordionTrigger className="text-[1rem]">{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </Container>
    </section>
  );
}

function CtaSection() {
  return (
    <section id="cta" className="scroll-target section-shell pb-20">
      <Container>
        <Reveal>
          <ShineBorder className="rounded-[40px]">
            <div className="grid gap-8 rounded-[40px] p-6 sm:p-8 lg:grid-cols-[0.92fr_1.08fr] lg:p-10">
              <div className="space-y-5">
                <p className="section-label">CTA section</p>
                <h2 className="section-title max-w-[11ch]">
                  Join the list before the <TextHighlight tone="gold">first stamp drops.</TextHighlight>
                </h2>
                <p className="max-w-[32rem] text-base leading-8 text-muted">
                  Beta timing, launch notes, and the first App Store release signal go to waitlist members first.
                </p>
                <div className="flex flex-wrap gap-3 text-sm text-muted">
                  <span className="rounded-full border border-border/60 px-4 py-2">iPhone first</span>
                  <span className="rounded-full border border-border/60 px-4 py-2">Private beta updates</span>
                  <span className="rounded-full border border-border/60 px-4 py-2">No spam</span>
                </div>
              </div>
              <div className="flex items-center">
                <WaitlistForm compact source="final-cta" />
              </div>
            </div>
          </ShineBorder>
        </Reveal>
      </Container>
    </section>
  );
}

function FooterSection() {
  return (
    <footer className="border-t border-border/70 bg-[rgba(255,255,255,0.34)] py-10 dark:bg-[rgba(255,255,255,0.02)]">
      <Container className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-3">
          <p className="font-display text-[2rem] tracking-[-0.06em]">Witness</p>
          <p className="max-w-[28rem] text-sm leading-7 text-muted">
            A social habit tracker for iPhone where streaks only count when someone else confirms them.
          </p>
        </div>

        <div className="flex flex-col gap-3 text-sm text-muted lg:items-end">
          <div className="flex flex-wrap gap-4">
            <SmoothScrollLink href="#hero">Top</SmoothScrollLink>
            <SmoothScrollLink href="#pricing">Pricing</SmoothScrollLink>
            <SmoothScrollLink href="#faq">FAQ</SmoothScrollLink>
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
          </div>
          <div className="flex flex-wrap gap-4">
            <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>
            {Object.entries(siteConfig.socialLinks).map(([key, value]) => (
              <a key={key} href={value}>
                {key}
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
