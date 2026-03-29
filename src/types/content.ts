export interface LinkItem {
  label: string;
  href: string;
}

export type SocialItem = LinkItem;

export interface ContactConfig {
  email: string;
  phone: string;
  addressLines: string[];
  hours: string[];
  mapsLabel: string;
  mapsUrl: string;
  mapEmbedUrl: string;
  mapTitle: string;
  defaultSubject: string;
  emailBodyTemplate: string;
}

export interface SiteUiConfig {
  openMenu: string;
  closeMenu: string;
  toggleTheme: string;
  switchToDark: string;
  switchToLight: string;
  closeModal: string;
  allFilter: string;
  loadMore: string;
  viewProject: string;
  scrollPrompt: string;
  ratingLabel: string;
  pageLabel: string;
  footerLabel: string;
  errorTitle: string;
  errorBody: string;
  backHome: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  language: string;
  themeStorageKey: string;
  defaultTheme: "light" | "dark";
  contact: ContactConfig;
  social: SocialItem[];
  navigation: LinkItem[];
  ui: SiteUiConfig;
}

export interface SeoPage {
  title: string;
  description: string;
}

export interface SeoConfig {
  titleTemplate: string;
  defaultTitle: string;
  pages: Record<string, SeoPage>;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface HeroBlock {
  eyebrow: string;
  title: string;
  body?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
}

export interface MediaHeroBlock {
  eyebrow: string;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
}

export interface HomeHero {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  backgroundImage: string;
  backgroundAlt: string;
  stats: StatItem[];
}

export interface PreviewBlock {
  eyebrow: string;
  title: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  image?: string;
  imageAlt?: string;
  highlights?: string[];
  secondaryImage?: string;
  secondaryImageAlt?: string;
}

export interface CalloutBlock {
  eyebrow: string;
  title: string;
  body: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export interface HomePageContent {
  hero: HomeHero;
  aboutPreview: PreviewBlock;
  portfolioPreview: PreviewBlock;
  servicesPreview: PreviewBlock;
  artistsHighlight: PreviewBlock;
  testimonials: Omit<PreviewBlock, "ctaLabel" | "ctaHref">;
  faqIntro: Omit<PreviewBlock, "ctaLabel" | "ctaHref">;
  ctaBanner: CalloutBlock;
}

export interface PortfolioPageContent {
  hero: MediaHeroBlock;
  transformation: {
    eyebrow: string;
    title: string;
    accent: string;
    body: string;
    metrics: StatItem[];
    image: string;
    imageAlt: string;
    badge: string;
  };
}

export interface AboutValue {
  title: string;
  body: string;
  icon: string;
}

export interface ImageItem {
  src: string;
  alt: string;
}

export interface AboutPageContent {
  hero: MediaHeroBlock;
  story: {
    eyebrow: string;
    title: string;
    body: string[];
    stats: StatItem[];
    image: string;
    imageAlt: string;
    badge: string;
  };
  values: AboutValue[];
  founderQuote: {
    eyebrow: string;
    quote: string;
    name: string;
    role: string;
    image: string;
    imageAlt: string;
  };
  teamIntro: {
    eyebrow: string;
    title: string;
    body: string;
  };
  gallery: {
    eyebrow: string;
    title: string;
    images: ImageItem[];
  };
}

export interface TimelineStep {
  title: string;
  body: string;
}

export interface ServicesPageContent {
  hero: {
    eyebrow: string;
    title: string;
    body: string;
  };
  feature: {
    eyebrow: string;
    title: string;
    body: string;
    image: string;
    imageAlt: string;
    stats: StatItem[];
  };
  timeline: {
    eyebrow: string;
    title: string;
    steps: TimelineStep[];
  };
  aftercare: {
    eyebrow: string;
    title: string;
    body: string;
  };
}

export interface ReviewsPageContent {
  hero: MediaHeroBlock;
  summary: {
    eyebrow: string;
    title: string;
  };
  trustBadges: Array<{
    label: string;
    value: string;
  }>;
  featuredReviewId: string;
  cta: {
    eyebrow: string;
    title: string;
    body: string;
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel: string;
    secondaryHref: string;
  };
}

export interface DetailCard {
  title: string;
  body: string;
  icon: string;
}

export interface ContactPageContent {
  hero: {
    eyebrow: string;
    title: string;
    accent: string;
    body: string;
  };
  visit: {
    eyebrow: string;
    title: string;
    body: string;
  };
  form: {
    title: string;
    submitLabel: string;
    fields: Array<{
      id: string;
      label: string;
      placeholder: string;
      type: string;
      options?: string[];
    }>;
  };
  infoBlocks: Array<{
    title: string;
    label: string;
    body: string[];
    note?: string;
    icon: string;
  }>;
  quickActions: Array<{
    title: string;
    body: string;
    ctaLabel: string;
    href: string;
    icon: string;
  }>;
  mapCoordinateLabel: string;
  emailCtaLabel: string;
  mapCtaLabel: string;
  detailCards: DetailCard[];
}

export interface FooterContent {
  newsletterTitle: string;
  newsletterBody: string;
  copyright: string;
}

export interface Artist {
  name: string;
  role: string;
  bio: string;
  specialty: string;
  photoUrl: string;
  photoAlt: string;
  social: SocialItem[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  imageAlt: string;
  description: string;
  details: string[];
}

export interface Service {
  id: string;
  icon: string;
  name: string;
  price: string;
  description: string;
  imageUrl?: string;
  imageAlt?: string;
  features: string[];
  processSteps: string[];
  aftercare: string[];
  category: string;
}

export interface Review {
  id: string;
  customerName: string;
  serviceType: string;
  date: string;
  rating: number;
  text: string;
  photoUrl?: string;
  photoAlt?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PortfolioData {
  site: SiteConfig;
  seo: SeoConfig;
  home: HomePageContent;
  portfolioPage: PortfolioPageContent;
  aboutPage: AboutPageContent;
  servicesPage: ServicesPageContent;
  reviewsPage: ReviewsPageContent;
  contactPage: ContactPageContent;
  footer: FooterContent;
  artists: Artist[];
  portfolioItems: PortfolioItem[];
  services: Service[];
  reviews: Review[];
  faq: FaqItem[];
}
