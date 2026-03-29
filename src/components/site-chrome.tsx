import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Clock3,
  Layers3,
  Mail,
  Menu,
  MessagesSquare,
  MapPinned,
  MoonStar,
  Phone,
  Ruler,
  SunMedium,
  Trees,
  Warehouse,
  Building2,
  Route,
  SwatchBook,
  X,
} from "lucide-react";
import {
  Link,
  NavLink,
  Outlet,
  useLocation,
} from "react-router-dom";
import { useEffect, useState, type ReactNode } from "react";
import { portfolioData } from "../data/content";
import { buildMailtoHref } from "../lib/mailto";
import {
  HoverPanel,
  MotionProvider,
  Reveal,
  StaggerGroup,
  StaggerItem,
  useMotionSettings,
} from "../lib/motion";
import { ThemeProvider, useTheme } from "../lib/theme";

export const iconMap = {
  "building-2": Building2,
  "clock-3": Clock3,
  layers: Layers3,
  "layers-3": Layers3,
  mail: Mail,
  "messages-square": MessagesSquare,
  "map-pinned": MapPinned,
  phone: Phone,
  route: Route,
  ruler: Ruler,
  "swatch-book": SwatchBook,
  trees: Trees,
  warehouse: Warehouse,
} as const;

const socialIconMap = {
  Facebook: ArrowRight,
  Instagram: ArrowRight,
  LinkedIn: ArrowRight,
};

const navClass = ({ isActive }: { isActive: boolean }) =>
  [
    "text-sm uppercase tracking-[0.28em] transition-all duration-300",
    isActive
      ? "text-foreground"
      : "text-foreground/55 hover:text-foreground",
  ].join(" ");

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const site = portfolioData.site;

  return (
    <motion.button
      aria-label={site.ui.toggleTheme}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/8 text-foreground shadow-ambient backdrop-blur-xl transition-colors dark:bg-white/8"
      onClick={toggleTheme}
      type="button"
      whileHover={{ rotate: theme === "dark" ? 12 : -12, scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {theme === "dark" ? (
        <SunMedium aria-hidden="true" className="h-4 w-4" />
      ) : (
        <MoonStar aria-hidden="true" className="h-4 w-4" />
      )}
      <span className="sr-only">
        {theme === "dark" ? site.ui.switchToLight : site.ui.switchToDark}
      </span>
    </motion.button>
  );
};

const Drawer = ({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) => {
  const mailtoHref = buildMailtoHref(portfolioData.site, portfolioData.site.contact);

  return (
    <AnimatePresence>
      {isOpen ? (
        <>
          <motion.button
            animate={{ opacity: 1 }}
            aria-label={portfolioData.site.ui.closeMenu}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-md"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            onClick={onClose}
            type="button"
          />
          <motion.aside
            animate={{ x: 0 }}
            className="fixed inset-y-2 right-2 z-50 flex w-[85vw] max-w-sm flex-col justify-between rounded-[2rem] border border-white/10 bg-background/90 px-6 py-6 text-foreground shadow-ambient backdrop-blur-2xl"
            exit={{ x: "100%" }}
            initial={{ x: "100%" }}
            transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
          >
            <div className="space-y-10">
              <div className="flex items-center justify-between">
                <span className="font-display text-lg font-bold uppercase tracking-[0.3em] text-brand">
                  {portfolioData.site.shortName}
                </span>
                <button
                  aria-label={portfolioData.site.ui.closeMenu}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-foreground/80"
                  onClick={onClose}
                  type="button"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="grid gap-4">
                {portfolioData.site.navigation.map((item) => (
                  <NavLink
                    className="font-display text-3xl font-black uppercase tracking-tight"
                    key={item.href}
                    onClick={onClose}
                    to={item.href}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </div>
            <div className="space-y-5">
              <a
                className="inline-flex w-full items-center justify-between rounded-full bg-brand px-5 py-4 font-display text-sm font-bold uppercase tracking-[0.25em] text-ink shadow-[0_20px_50px_rgba(230,122,78,0.28)]"
                href={mailtoHref}
              >
                {portfolioData.contactPage.emailCtaLabel}
                <ArrowRight className="h-4 w-4" />
              </a>
              <div className="text-sm text-muted">{portfolioData.site.tagline}</div>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
};

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const mailtoHref = buildMailtoHref(portfolioData.site, portfolioData.site.contact);

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-30 px-3 pt-3 md:px-5"
        initial={{ y: -80 }}
        animate={{ y: 0 }}
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between rounded-full border border-white/10 bg-background/78 px-4 py-3 shadow-[0_20px_60px_rgba(11,15,20,0.18)] backdrop-blur-2xl md:px-6 lg:px-8">
          <Link className="font-display text-sm font-black uppercase tracking-[0.34em] text-brand" to="/">
            {portfolioData.site.name}
          </Link>
          <div className="hidden items-center gap-8 lg:flex">
            <nav className="flex items-center gap-7">
              {portfolioData.site.navigation.map((item) => (
                <NavLink className={navClass} key={item.href} to={item.href}>
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <ThemeToggle />
            <motion.a
              className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 font-display text-xs font-bold uppercase tracking-[0.25em] text-ink shadow-[0_18px_45px_rgba(230,122,78,0.26)]"
              href={mailtoHref}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
            >
              {portfolioData.contactPage.emailCtaLabel}
              <ArrowRight className="h-4 w-4" />
            </motion.a>
          </div>
          <div className="flex items-center gap-3 lg:hidden">
            <ThemeToggle />
            <motion.button
              aria-label={portfolioData.site.ui.openMenu}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-foreground"
              onClick={() => setIsOpen(true)}
              type="button"
              whileTap={{ scale: 0.95 }}
            >
              <Menu className="h-5 w-5" />
            </motion.button>
          </div>
        </div>
      </motion.header>
      <Drawer isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
};

const Footer = () => {
  const mailtoHref = buildMailtoHref(portfolioData.site, portfolioData.site.contact);

  return (
    <footer className="relative overflow-hidden border-t border-white/5 bg-base">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/40 to-transparent" />
      <Reveal className="mx-auto grid max-w-7xl gap-14 px-4 py-18 md:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8 lg:py-24">
        <div className="space-y-6">
          <p className="section-kicker">{portfolioData.site.ui.footerLabel}</p>
          <h2 className="max-w-2xl font-display text-4xl font-black uppercase leading-[0.88] tracking-tight md:text-5xl lg:text-6xl">
            {portfolioData.footer.newsletterTitle}
          </h2>
          <p className="max-w-xl text-base leading-7 text-muted">{portfolioData.footer.newsletterBody}</p>
          <motion.a
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-foreground backdrop-blur-xl"
            href={mailtoHref}
            whileHover={{ x: 6, y: -2 }}
          >
            {portfolioData.contactPage.emailCtaLabel}
            <ArrowRight className="h-4 w-4" />
          </motion.a>
        </div>
        <div className="grid gap-10 sm:grid-cols-2">
          <div className="space-y-4">
            <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-muted/80">
              {portfolioData.site.navigation[0]?.label}
            </p>
            <div className="grid gap-3">
              {portfolioData.site.navigation.map((item) => (
                <Link
                  className="text-sm text-foreground/72 transition-all hover:translate-x-1 hover:text-foreground"
                  key={item.href}
                  to={item.href}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-muted/80">
              {portfolioData.contactPage.hero.eyebrow}
            </p>
            <div className="grid gap-3 text-sm text-foreground/72">
              <a className="transition-colors hover:text-foreground" href={`mailto:${portfolioData.site.contact.email}`}>
                {portfolioData.site.contact.email}
              </a>
              <a className="transition-colors hover:text-foreground" href={`tel:${portfolioData.site.contact.phone}`}>
                {portfolioData.site.contact.phone}
              </a>
              <a
                className="transition-colors hover:text-foreground"
                href={portfolioData.site.contact.mapsUrl}
                rel="noreferrer"
                target="_blank"
              >
                {portfolioData.site.contact.mapsLabel}
              </a>
            </div>
          </div>
        </div>
      </Reveal>
      <div className="border-t border-white/5 px-4 py-5 text-sm text-muted md:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <span>{portfolioData.footer.copyright}</span>
          <div className="flex items-center gap-4">
            {portfolioData.site.social.map((item) => {
              const SocialIcon = socialIconMap[item.label as keyof typeof socialIconMap];
              return (
                <motion.a
                  className="inline-flex items-center gap-2 text-foreground/70 transition-colors hover:text-brand"
                  href={item.href}
                  key={item.label}
                  rel="noreferrer"
                  target="_blank"
                  whileHover={{ y: -2 }}
                >
                  {SocialIcon ? <SocialIcon className="h-4 w-4" /> : null}
                  {item.label}
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
};

const BackgroundTexture = () => (
  <>
    <div className="pointer-events-none fixed inset-0 -z-20 bg-[radial-gradient(circle_at_top_right,rgba(255,181,160,0.18),transparent_32%),radial-gradient(circle_at_bottom_left,rgba(170,207,180,0.18),transparent_28%)]" />
    <div className="noise pointer-events-none fixed inset-0 -z-10 opacity-40" />
  </>
);

const AnimatedOutlet = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 18 }}
        initial={{ opacity: 0, y: 18 }}
        key={location.pathname}
        transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
      >
        <Outlet />
      </motion.div>
    </AnimatePresence>
  );
};

export const AppProviders = ({ children }: { children: ReactNode }) => (
  <ThemeProvider>
    <MotionProvider>{children}</MotionProvider>
  </ThemeProvider>
);

export const SiteChrome = () => (
  <div className="min-h-screen bg-background text-foreground">
    <BackgroundTexture />
    <Header />
    <main className="pt-24">
      <AnimatedOutlet />
    </main>
    <Footer />
  </div>
);

export const SectionHeading = ({
  eyebrow,
  title,
  body,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  body?: string;
  align?: "left" | "center";
}) => (
  <Reveal className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
    <p className="section-kicker">{eyebrow}</p>
    <h2 className="mt-3 font-display text-4xl font-black uppercase leading-[0.9] tracking-tight md:text-6xl">
      {title}
    </h2>
    {body ? <p className="mt-4 text-base leading-7 text-muted md:text-lg">{body}</p> : null}
  </Reveal>
);

export const SectionShell = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <section className={`mx-auto w-full max-w-7xl px-4 py-16 md:px-6 lg:px-8 lg:py-24 ${className}`}>
    {children}
  </section>
);

export const ActionButton = ({
  href,
  label,
  kind = "primary",
}: {
  href: string;
  label: string;
  kind?: "primary" | "secondary";
}) => (
  <motion.a
    className={
      kind === "primary"
        ? "inline-flex items-center gap-2 rounded-full bg-brand px-6 py-4 font-display text-xs font-bold uppercase tracking-[0.25em] text-ink shadow-[0_18px_45px_rgba(230,122,78,0.26)]"
        : "inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-4 font-display text-xs font-bold uppercase tracking-[0.25em] text-foreground backdrop-blur-xl"
    }
    href={href}
    whileHover={{ x: 3, y: -2 }}
    whileTap={{ scale: 0.98 }}
  >
    {label}
    <ArrowRight className="h-4 w-4" />
  </motion.a>
);

export const IconBadge = ({ icon }: { icon: string }) => {
  const Icon = iconMap[icon as keyof typeof iconMap] ?? Building2;
  const { isCompact } = useMotionSettings();

  return (
    <motion.div
      className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand"
      whileHover={{ rotate: isCompact ? 0 : 8, scale: 1.05 }}
    >
      <Icon className="h-5 w-5" />
    </motion.div>
  );
};

export { HoverPanel, Reveal, StaggerGroup, StaggerItem };
