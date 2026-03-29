import type { LandingContent } from "@/types";

export const landingContent: LandingContent = {
  navItems: [
    { label: "Flow", href: "#feature-scroll" },
    { label: "Highlights", href: "#bento-grid" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
  hero: {
    eyebrow: "Private beta for iPhone",
    title: "Habit tracking,",
    highlightedText: "but it only counts when someone else confirms it.",
    subtitle:
      "Witness turns streaks into something social. Send proof, wait for approval, and watch the grid earn its stamp instead of faking momentum.",
    primaryCta: "Join waitlist",
    secondaryCta: "See the flow",
    note: "Free plan includes 3 habits, 3 witnesses, and the full approval loop.",
    stats: [
      { value: "3 free", label: "habits before Pro" },
      { value: "5 max", label: "witnesses on Pro" },
      { value: "100%", label: "approval-driven streaks" },
    ],
  },
  socialProofItems: [
    { value: "Built for iPhone", label: "camera-first, native-feeling, tactile motion" },
    { value: "Witness-approved", label: "a day is not real until someone else signs it" },
    { value: "Private beta", label: "the waitlist hears first when beta slots open" },
    { value: "No fake streaks", label: "pending, approved, rejected, and self-saved stay separate" },
  ],
  featureScrollItems: [
    {
      step: "01",
      title: "Create the ritual",
      description: "Pick the habit, set the cadence, choose who gets to verify it, and decide how visible it should be.",
      accent: "Private beta",
    },
    {
      step: "02",
      title: "Send actual proof",
      description: "Write the note, attach the photo, and send something that feels accountable instead of self-reported.",
      accent: "Proof-first",
    },
    {
      step: "03",
      title: "Wait for the stamp",
      description: "Your witness approves it, rejects it, or asks for more. The friction is the feature, not a bug.",
      accent: "Approval loop",
    },
    {
      step: "04",
      title: "Keep the grid honest",
      description: "Approved days glow differently. Pending days feel unfinished. The interface makes honesty visible.",
      accent: "Grid memory",
    },
  ],
  bentoCards: [
    {
      eyebrow: "Stamped states",
      title: "Approved cells feel materially different from pending ones.",
      description: "Every state has its own visual tension: calm, waiting, rejected, or fully stamped.",
      value: "4 states",
      footnote: "approved · pending · self-saved · rejected",
    },
    {
      eyebrow: "Witness circles",
      title: "Tiny avatars carry the social pressure.",
      description: "You always know who still needs to confirm you today.",
      value: "+5",
      footnote: "witnesses on Pro",
    },
    {
      eyebrow: "Long-view rhythm",
      title: "Weekly, monthly, and yearly grids keep the streak legible.",
      description: "It is not just about a daily tap. The product rewards consistency over theater.",
      value: "52 weeks",
      footnote: "archived in Pro",
    },
    {
      eyebrow: "Camera-first logging",
      title: "Photo proof exists inside the loop, not as an afterthought.",
      description: "Useful for running, reading, meditation, workouts, and habits that need real evidence.",
    },
  ],
  featureHighlight: {
    eyebrow: "Feature highlight",
    title: "The approval moment is the dopamine hit.",
    description:
      "Witness is designed around a single memorable event: the day flipping from fragile to real. That moment drives the typography, the motion, the grid, and the social energy of the product.",
    bullets: [
      "Pending days float with tension instead of pretending to be complete.",
      "Approved days get a visible stamp ring that feels earned.",
      "Witness avatars stay attached to the habit so accountability is always present.",
      "The UI stays minimal, but the emotional contrast is strong.",
    ],
  },
  benefits: [
    {
      metric: "Less lying",
      title: "You stop negotiating with yourself.",
      description: "The app removes the easiest habit-tracker loophole: marking a day complete because nobody else sees it.",
    },
    {
      metric: "More showing up",
      title: "Social pressure gets distilled, not noisy.",
      description: "It feels accountable without turning your habit into a group chat or a public leaderboard circus.",
    },
    {
      metric: "Longer arcs",
      title: "History becomes emotionally legible.",
      description: "When a month of stamps means something, the grid turns into memory instead of decoration.",
    },
  ],
  featureCards: [
    {
      eyebrow: "Public or private",
      title: "Control the audience without killing the social loop.",
      description: "Each habit can live public, witness-only, or private while keeping approval logic intact.",
    },
    {
      eyebrow: "Widgets and archives",
      title: "Your progress can leave the app and still feel intentional.",
      description: "Pro unlocks home screen widgets, win cards, and a longer archive for people who want visible momentum.",
    },
    {
      eyebrow: "Reminder system",
      title: "Gentle prompts, not guilt spam.",
      description: "Reminders pull you back into the proof flow without making the product feel naggy or clinical.",
    },
    {
      eyebrow: "Feed design",
      title: "See signal, not noise.",
      description: "The feed stays focused on pending approvals and real activity instead of infinite social filler.",
    },
    {
      eyebrow: "Beta-first product",
      title: "Built tightly before it scales widely.",
      description: "The waitlist is intentionally small so the approval loop, motion, and social balance can be refined with real users.",
    },
    {
      eyebrow: "Freemium that makes sense",
      title: "Enough free value to feel the mechanic.",
      description: "You can understand the product on day one without instantly hitting a paywall wall.",
    },
  ],
  pricingTiers: [
    {
      name: "Free",
      price: "$0",
      cadence: "/forever",
      description: "A real starting point for testing the social accountability loop.",
      badge: "Launch plan",
      features: [
        "3 active habits",
        "Up to 3 witnesses per habit",
        "Weekly grid view",
        "Basic reminders and activity feed",
      ],
    },
    {
      name: "Pro",
      price: "$2.99",
      cadence: "/month",
      description: "For heavier users who want more witnesses, more history, and better visibility.",
      highlighted: true,
      badge: "Most wanted",
      features: [
        "Unlimited habits",
        "Up to 5 witnesses per habit",
        "Weekly, monthly, and yearly grids",
        "Widgets, stats, and archive access",
      ],
    },
    {
      name: "Pro Annual",
      price: "$19.99",
      cadence: "/year",
      description: "The long-run plan for people who want to lock in the habit, not re-decide every month.",
      badge: "Best value",
      features: [
        "Everything in Pro",
        "Lower cost than monthly billing",
        "Priority access to new experiments",
        "Best fit for launch adopters",
      ],
    },
  ],
  testimonials: [
    {
      quote: "The second my friend had to confirm the run, the app stopped feeling like a toy.",
      name: "Lina",
      role: "Beta tester",
      handle: "@linadoesit",
      initials: "LI",
    },
    {
      quote: "Approved days feel expensive. Pending days feel unfinished. That contrast is why it works.",
      name: "Arda",
      role: "Early user",
      handle: "@ardabuilds",
      initials: "AR",
    },
    {
      quote: "It gives me accountability without the chaos of turning every habit into content.",
      name: "Mina",
      role: "Student",
      handle: "@minalately",
      initials: "MI",
    },
    {
      quote: "Photo proof plus witness review was exactly the friction I needed to stop faking progress.",
      name: "Kaan",
      role: "Runner",
      handle: "@kaan.mov",
      initials: "KA",
    },
  ],
  faqs: [
    {
      question: "Does it launch on iPhone first?",
      answer: "Yes. Witness is iPhone-first right now, and the current waitlist is specifically for iOS beta access and launch updates.",
    },
    {
      question: "Can I log a habit without a witness?",
      answer: "You can self-save an entry, but it stays visually distinct from witness-approved days. The main loop is built around real confirmation.",
    },
    {
      question: "How many witnesses can one habit have?",
      answer: "Free supports up to 3 witnesses per habit. Pro expands that to 5.",
    },
    {
      question: "What if a witness wants more proof?",
      answer: "They can ask for a photo or reject the entry. The product intentionally leaves room for that friction.",
    },
    {
      question: "Will my habits be public by default?",
      answer: "No. Habits can be public, witness-only, or private. Visibility stays flexible even though the product is socially designed.",
    },
    {
      question: "What do waitlist members get?",
      answer: "They get beta timing, launch updates, and first access when the App Store rollout gets a date.",
    },
  ],
  mockScreens: [
    {
      variant: "home",
      label: "Home",
      title: "Track the day through status, not wishful thinking",
      description: "The home surface keeps streak, state, and witness pressure visible at once.",
    },
    {
      variant: "approval",
      label: "Approval",
      title: "The approval view is where accountability becomes real",
      description: "Review a note or photo, approve it, or ask for more proof before the grid changes.",
    },
    {
      variant: "feed",
      label: "Feed",
      title: "Pending items stay visible until someone acts",
      description: "Social energy stays purposeful instead of turning into a noisy stream.",
    },
    {
      variant: "profile",
      label: "Profile",
      title: "Long-view progress still feels personal",
      description: "Heatmaps, stats, and archived wins keep the ritual sticky over time.",
    },
  ],
};
