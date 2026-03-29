import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { PageSeo } from "../components/page-seo";
import { Reveal, SectionHeading, SectionShell } from "../components/site-chrome";
import { portfolioData } from "../data/content";
import { buildMailtoHref } from "../lib/mailto";

export const HomePage = () => {
  const mailtoHref = buildMailtoHref(portfolioData.site, portfolioData.site.contact);
  const featuredProjects = portfolioData.portfolioItems.slice(0, 4);
  const featuredServices = portfolioData.services.slice(0, 3);
  const featuredArtists = portfolioData.artists.slice(0, 3);
  const featuredReviews = portfolioData.reviews.slice(0, 2);

  return (
    <>
      <PageSeo
        description={portfolioData.seo.pages.home.description}
        title={portfolioData.seo.pages.home.title}
      />

      <section className="relative isolate overflow-hidden">
        <img
          alt={portfolioData.home.hero.backgroundAlt}
          className="absolute inset-0 h-full w-full object-cover grayscale-[18%] brightness-[0.88] dark:brightness-[0.42]"
          src={portfolioData.home.hero.backgroundImage}
        />
        <div className="absolute inset-0 bg-[linear-gradient(95deg,rgba(244,241,235,0.96),rgba(244,241,235,0.8),rgba(244,241,235,0.36))] dark:bg-[linear-gradient(95deg,rgba(19,19,19,0.96),rgba(19,19,19,0.78),rgba(19,19,19,0.22))]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,181,160,0.18),transparent_26%),radial-gradient(circle_at_bottom_right,rgba(170,207,180,0.16),transparent_30%)]" />

        <SectionShell className="relative min-h-[calc(100vh-5rem)] py-16 md:py-24 lg:flex lg:items-end lg:py-28">
          <div className="grid gap-12 lg:grid-cols-[1.18fr_0.82fr] lg:items-end">
            <Reveal className="max-w-4xl">
              <p className="section-kicker">{portfolioData.home.hero.eyebrow}</p>
              <h1 className="mt-5 font-display text-6xl font-black uppercase leading-[0.83] tracking-tight text-foreground dark:text-white md:text-8xl xl:text-[8rem]">
                {portfolioData.home.hero.title}
                <span className="block text-transparent [text-stroke:1px_rgba(85,33,15,0.22)] dark:[text-stroke:1px_rgba(255,181,160,0.42)]">
                  {portfolioData.home.hero.accent}
                </span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-foreground/72 dark:text-white/76 md:text-xl">
                {portfolioData.home.hero.description}
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <motion.div whileHover={{ x: 4, y: -2 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    className="inline-flex items-center gap-2 bg-brand px-7 py-4 font-display text-xs font-black uppercase tracking-[0.25em] text-ink"
                    to={portfolioData.home.hero.primaryCtaHref}
                  >
                    {portfolioData.home.hero.primaryCtaLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.div>
                <motion.div whileHover={{ x: 4, y: -2 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    className="inline-flex items-center gap-2 border border-foreground/10 bg-background/55 px-7 py-4 font-display text-xs font-black uppercase tracking-[0.25em] text-foreground backdrop-blur-md dark:border-white/10 dark:bg-white/8 dark:text-white"
                    to={portfolioData.home.hero.secondaryCtaHref}
                  >
                    {portfolioData.home.hero.secondaryCtaLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.div>
              </div>
            </Reveal>

            <Reveal className="grid gap-6 lg:justify-self-end">
              <div className="grid grid-cols-3 gap-3">
                {portfolioData.home.hero.stats.map((stat) => (
                  <motion.div
                    className="border border-foreground/10 bg-background/55 px-4 py-5 backdrop-blur-xl dark:border-white/10 dark:bg-white/8"
                    key={stat.label}
                    whileHover={{ y: -6 }}
                  >
                    <div className="font-display text-4xl font-black uppercase text-brand">{stat.value}</div>
                    <div className="mt-2 text-[10px] uppercase tracking-[0.24em] text-foreground/64 dark:text-white/72">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
              <motion.a
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-foreground/68 dark:text-white/70"
                href={mailtoHref}
                whileHover={{ x: 6 }}
              >
                {portfolioData.site.ui.scrollPrompt}
                <ArrowRight className="h-4 w-4" />
              </motion.a>
            </Reveal>
          </div>
        </SectionShell>
      </section>

      <SectionShell className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal className="relative overflow-hidden">
          <img
            alt={portfolioData.home.aboutPreview.imageAlt}
            className="h-[520px] w-full object-cover grayscale-[0.08]"
            src={portfolioData.home.aboutPreview.image}
          />
          <div className="absolute bottom-0 left-0 bg-brand px-6 py-5">
            <div className="font-display text-4xl font-black uppercase text-ink">
              {portfolioData.home.hero.stats[0]?.value}
            </div>
            <div className="text-[10px] font-bold uppercase tracking-[0.24em] text-ink/80">
              {portfolioData.home.hero.stats[0]?.label}
            </div>
          </div>
        </Reveal>
        <div className="grid gap-8 lg:pl-10">
          <SectionHeading
            body={portfolioData.home.aboutPreview.body}
            eyebrow={portfolioData.home.aboutPreview.eyebrow}
            title={portfolioData.home.aboutPreview.title}
          />
          <div className="grid gap-5">
            {portfolioData.home.aboutPreview.highlights?.map((highlight) => (
              <Reveal className="border-l border-foreground/10 pl-5 text-sm uppercase tracking-[0.24em] text-foreground/82" key={highlight}>
                {highlight}
              </Reveal>
            ))}
          </div>
          <motion.div whileHover={{ x: 4 }}>
            <Link
              className="inline-flex items-center gap-2 font-display text-xs font-black uppercase tracking-[0.25em] text-brand"
              to={portfolioData.home.aboutPreview.ctaHref}
            >
              {portfolioData.home.aboutPreview.ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </SectionShell>

      <SectionShell className="space-y-10 bg-base">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            body={portfolioData.home.portfolioPreview.body}
            eyebrow={portfolioData.home.portfolioPreview.eyebrow}
            title={portfolioData.home.portfolioPreview.title}
          />
          <motion.div whileHover={{ x: 4 }}>
            <Link
              className="inline-flex items-center gap-2 font-display text-xs font-black uppercase tracking-[0.25em] text-brand"
              to={portfolioData.home.portfolioPreview.ctaHref}
            >
              {portfolioData.home.portfolioPreview.ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
        <div className="grid gap-5 lg:grid-cols-12">
          <Reveal className="relative overflow-hidden lg:col-span-7">
            <motion.img
              alt={featuredProjects[0]?.imageAlt}
              className="h-[520px] w-full object-cover"
              src={featuredProjects[0]?.imageUrl}
              whileHover={{ scale: 1.03 }}
            />
            <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(to_top,rgba(244,241,235,0.96),rgba(244,241,235,0.18),transparent)] p-7 dark:bg-[linear-gradient(to_top,rgba(19,19,19,0.92),transparent)]">
              <p className="section-kicker">{featuredProjects[0]?.category}</p>
              <h3 className="mt-3 font-display text-4xl font-black uppercase tracking-tight text-foreground dark:text-white">
                {featuredProjects[0]?.title}
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-7 text-foreground/72 dark:text-white/70">
                {featuredProjects[0]?.description}
              </p>
            </div>
          </Reveal>
          <div className="grid gap-5 lg:col-span-5">
            {featuredProjects.slice(1, 3).map((item) => (
              <Reveal className="group relative overflow-hidden" key={item.id}>
                <motion.img
                  alt={item.imageAlt}
                  className="h-[248px] w-full object-cover grayscale-[0.1] transition duration-700 group-hover:grayscale-0"
                  src={item.imageUrl}
                  whileHover={{ scale: 1.04 }}
                />
                <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(to_top,rgba(244,241,235,0.95),rgba(244,241,235,0.12),transparent)] p-6 dark:bg-[linear-gradient(to_top,rgba(19,19,19,0.88),transparent)]">
                  <p className="section-kicker">{item.category}</p>
                  <h3 className="mt-2 font-display text-2xl font-black uppercase tracking-tight text-foreground dark:text-white">
                    {item.title}
                  </h3>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </SectionShell>

      <SectionShell className="space-y-12">
        <div className="grid gap-8 lg:grid-cols-[0.68fr_1.32fr] lg:items-end">
          <SectionHeading
            body={portfolioData.home.servicesPreview.body}
            eyebrow={portfolioData.home.servicesPreview.eyebrow}
            title={portfolioData.home.servicesPreview.title}
          />
          <div className="grid gap-5 lg:grid-cols-3">
            {featuredServices.map((service) => (
              <Reveal className="group relative overflow-hidden" key={service.id}>
                <motion.img
                  alt={service.imageAlt}
                  className="h-[440px] w-full object-cover grayscale-[0.12] brightness-[0.55]"
                  src={service.imageUrl}
                  whileHover={{ scale: 1.04 }}
                />
                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(244,241,235,0.96),rgba(244,241,235,0.28),transparent)] dark:bg-[linear-gradient(to_top,rgba(19,19,19,0.95),rgba(19,19,19,0.3),transparent)]" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="section-kicker">{service.category}</p>
                  <h3 className="mt-3 font-display text-3xl font-black uppercase tracking-tight text-foreground dark:text-white">
                    {service.name}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-foreground/72 dark:text-white/72">{service.description}</p>
                  <p className="mt-5 text-xs font-bold uppercase tracking-[0.24em] text-brand">
                    {service.price}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </SectionShell>

      <SectionShell className="space-y-12 bg-base">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-start">
          <div className="space-y-8">
            <SectionHeading
              body={portfolioData.home.artistsHighlight.body}
              eyebrow={portfolioData.home.artistsHighlight.eyebrow}
              title={portfolioData.home.artistsHighlight.title}
            />
            <div className="grid gap-4">
              {featuredArtists.map((artist) => (
                <Reveal className="grid gap-4 md:grid-cols-[140px_1fr] md:items-center" key={artist.name}>
                  <img alt={artist.photoAlt} className="h-36 w-full object-cover md:h-40" src={artist.photoUrl} />
                  <div className="space-y-2">
                    <p className="section-kicker">{artist.role}</p>
                    <h3 className="font-display text-2xl font-black uppercase tracking-tight">{artist.name}</h3>
                    <p className="text-sm leading-7 text-muted">{artist.bio}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            {featuredReviews.map((review) => (
              <Reveal className="border border-foreground/8 bg-panel p-7 backdrop-blur-md" key={review.id}>
                <div className="flex items-center gap-1 text-brand">
                  {Array.from({ length: review.rating }).map((_, index) => (
                    <Star className="h-4 w-4 fill-current" key={`${review.id}-${index}`} />
                  ))}
                </div>
                <p className="mt-5 text-xl leading-9 text-foreground/92">{review.text}</p>
                <div className="mt-6 text-xs font-bold uppercase tracking-[0.24em] text-muted">
                  {review.customerName} | {review.serviceType}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </SectionShell>

      <SectionShell className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <SectionHeading
          body={portfolioData.home.faqIntro.body}
          eyebrow={portfolioData.home.faqIntro.eyebrow}
          title={portfolioData.home.faqIntro.title}
        />
        <div className="grid gap-2">
          {portfolioData.faq.map((item) => (
            <Reveal key={item.question}>
              <details className="border-b border-foreground/10 py-5">
                <summary className="cursor-pointer list-none pr-8 font-display text-xl font-bold uppercase tracking-tight">
                  {item.question}
                </summary>
                <p className="mt-4 max-w-3xl text-sm leading-7 text-muted">{item.answer}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </SectionShell>

      <SectionShell>
        <Reveal className="bg-brand px-6 py-12 md:px-10">
          <p className="section-kicker text-ink/60">{portfolioData.home.ctaBanner.eyebrow}</p>
          <div className="mt-4 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <h2 className="font-display text-4xl font-black uppercase leading-[0.9] tracking-tight text-ink md:text-6xl">
                {portfolioData.home.ctaBanner.title}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-ink/82">
                {portfolioData.home.ctaBanner.body}
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row lg:justify-end">
              <motion.a
                className="inline-flex items-center justify-center gap-2 bg-ink px-6 py-4 font-display text-xs font-black uppercase tracking-[0.25em] text-white"
                href={mailtoHref}
                whileHover={{ y: -2, x: 3 }}
              >
                {portfolioData.home.ctaBanner.primaryLabel}
                <ArrowRight className="h-4 w-4" />
              </motion.a>
              <motion.div whileHover={{ y: -2, x: 3 }}>
                <Link
                  className="inline-flex items-center justify-center gap-2 bg-white/75 px-6 py-4 font-display text-xs font-black uppercase tracking-[0.25em] text-ink"
                  to={portfolioData.home.ctaBanner.secondaryHref}
                >
                  {portfolioData.home.ctaBanner.secondaryLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            </div>
          </div>
        </Reveal>
      </SectionShell>
    </>
  );
};
