// Shapes of the landing content, the same as in FleetPulse (apps/landing/src/lib/types.ts).

export type Link = { label: string; url: string };
export type TextItem = { text: string };
export type SectionHeader = { eyebrow?: string | null; title?: string | null; subtitle?: string | null };
export type LinkGroup = { title: string; links: Link[] };
export type FormField = { label: string; placeholder?: string | null };

export type SiteSetting = {
  siteName: string;
  menuLinks: Link[];
  signInLabel: string;
  signInUrl?: string | null;
  contactEyebrow?: string | null;
  contactTitle?: string | null;
  contactText?: string | null;
  contactEmail?: string | null;
  contactLocation?: string | null;
  formName?: FormField | null;
  formCompany?: FormField | null;
  formEmail?: FormField | null;
  formVehicles?: FormField | null;
  formMessage?: FormField | null;
  formSubmitLabel?: string | null;
  footerText?: string | null;
  footerColumns: LinkGroup[];
  copyright?: string | null;
};

export type Hero = {
  badge?: string | null;
  title: string;
  subtitle?: string | null;
  primaryCta?: Link | null;
  secondaryCta?: Link | null;
  ctaNote?: string | null;
};

export type LandingPage = {
  seo?: { metaTitle?: string | null; metaDescription?: string | null } | null;
  aboutHeader?: SectionHeader | null;
  problemsHeader?: SectionHeader | null;
  valueHeader?: SectionHeader | null;
  howHeader?: SectionHeader | null;
  featuresHeader?: SectionHeader | null;
  demoHeader?: SectionHeader | null;
  audiencesHeader?: SectionHeader | null;
  benefitsHeader?: SectionHeader | null;
  platformsHeader?: SectionHeader | null;
  technologiesHeader?: SectionHeader | null;
  pricingHeader?: SectionHeader | null;
  plansNote?: string | null;
  gpsOptionsTitle?: string | null;
  faqHeader?: SectionHeader | null;
  teamHeader?: SectionHeader | null;
  finalCtaTitle?: string | null;
  finalCtaText?: string | null;
  finalCtaPrimary?: Link | null;
};

type Ordered = { order?: number | null };

export type ProblemSolution = Ordered & {
  problem: string;
  problemText?: string | null;
  solution: string;
  solutionText?: string | null;
  icon?: string | null;
};
export type Feature = Ordered & { title: string; description?: string | null; icon?: string | null };
export type DemoItem = Ordered & {
  key: "live-map" | "alerts" | "route-history" | "customer-link";
  title: string;
  description: string;
  alt: string;
};
export type Audience = Ordered & { role: string; title: string; description?: string | null; icon?: string | null };
export type Platform = Ordered & {
  name: string;
  description?: string | null;
  icon?: string | null;
  linkLabel?: string | null;
  linkUrl?: string | null;
};
export type TechGroup = Ordered & {
  name: string;
  description?: string | null;
  icon?: string | null;
  items: TextItem[];
};
export type Plan = Ordered & {
  name: string;
  slug: string;
  pricePerVehicle: number;
  gpsPricePerVehicle: number;
  maxVehicles: number;
  currency?: string | null;
  features: TextItem[];
  highlighted?: boolean | null;
  badge?: string | null;
  ctaLabel?: string | null;
};
export type GpsOption = Ordered & {
  name: string;
  price: number | string;
  billing: "free" | "once" | "monthly";
  description?: string | null;
  image?: ImageMetadata | null;
  personalOnly?: boolean | null;
};
export type Faq = Ordered & { question: string; answer: string };
export type TeamMember = Ordered & {
  name: string;
  responsibility: string;
  initials: string;
};

/** Everything the home page needs. */
export type LandingContent = {
  site: SiteSetting | null;
  hero: Hero | null;
  page: LandingPage | null;
  about: Feature[];
  problems: ProblemSolution[];
  values: Feature[];
  steps: Feature[];
  features: Feature[];
  demo: DemoItem[];
  audiences: Audience[];
  benefits: Feature[];
  platforms: Platform[];
  technologies: TechGroup[];
  plans: Plan[];
  gpsOptions: GpsOption[];
  faqs: Faq[];
  team: TeamMember[];
};
