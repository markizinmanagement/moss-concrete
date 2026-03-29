import { Star } from "lucide-react";
import { useMemo, useState } from "react";
import { PageSeo } from "../components/page-seo";
import { Reveal, SectionHeading, SectionShell } from "../components/site-chrome";
import { portfolioData } from "../data/content";

const formatDate = (value: string) =>
  new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));

export const ReviewsPage = () => {
  const [activeFilter, setActiveFilter] = useState(portfolioData.site.ui.allFilter);
  const [visibleCount, setVisibleCount] = useState(4);
  const filters = useMemo(
    () => [portfolioData.site.ui.allFilter, ...new Set(portfolioData.reviews.map((review) => review.serviceType))],
    [],
  );
  const filtered = portfolioData.reviews.filter(
    (review) =>
      activeFilter === portfolioData.site.ui.allFilter || review.serviceType === activeFilter,
  );
  const visible = filtered.slice(0, visibleCount);
  const averageRating = (
    portfolioData.reviews.reduce((sum, review) => sum + review.rating, 0) / portfolioData.reviews.length
  ).toFixed(1);
  const featuredReview =
    portfolioData.reviews.find((review) => review.id === portfolioData.reviewsPage.featuredReviewId) ??
    portfolioData.reviews[0];
  const supporting = visible.filter((review) => review.id !== featuredReview.id);

  return (
    <>
      <PageSeo
        description={portfolioData.seo.pages.reviews.description}
        title={portfolioData.seo.pages.reviews.title}
      />

      <section className="relative isolate overflow-hidden bg-base">
        <img
          alt={portfolioData.reviewsPage.hero.imageAlt}
          className="absolute inset-0 h-full w-full object-cover grayscale opacity-55 dark:opacity-40"
          src={portfolioData.reviewsPage.hero.image}
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(244,241,235,0.96),rgba(244,241,235,0.8),rgba(244,241,235,0.5))] dark:bg-[linear-gradient(to_top,rgba(19,19,19,0.96),rgba(19,19,19,0.76),rgba(19,19,19,0.45))]" />
        <SectionShell className="relative min-h-[38rem] flex items-end py-16 md:py-24">
          <div className="max-w-5xl">
            <SectionHeading
              body={portfolioData.reviewsPage.hero.body}
              eyebrow={portfolioData.reviewsPage.hero.eyebrow}
              title={portfolioData.reviewsPage.hero.title}
            />
          </div>
        </SectionShell>
      </section>

      <SectionShell className="space-y-8">
        <Reveal className="grid gap-8 border-y border-foreground/10 py-10 md:grid-cols-4">
          {portfolioData.reviewsPage.trustBadges.map((badge, index) => (
            <div className="space-y-2" key={badge.label}>
              {index === 0 ? (
                <div className="flex items-center gap-1 text-brand">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star className="h-4 w-4 fill-current" key={starIndex} />
                  ))}
                </div>
              ) : null}
              <div className="font-display text-5xl font-black uppercase tracking-tight text-foreground">
                {index === 0 ? averageRating : badge.value}
              </div>
              <div className="text-[10px] font-bold uppercase tracking-[0.24em] text-muted">
                {badge.label}
              </div>
            </div>
          ))}
        </Reveal>

        <Reveal className="flex flex-wrap gap-3">
          {filters.map((filter) => (
            <button
              className={
                activeFilter === filter
                  ? "bg-brand px-4 py-3 font-display text-xs font-bold uppercase tracking-[0.24em] text-ink"
                  : "border border-foreground/10 bg-panel px-4 py-3 font-display text-xs font-bold uppercase tracking-[0.24em] text-foreground/80"
              }
              key={filter}
              onClick={() => {
                setActiveFilter(filter);
                setVisibleCount(4);
              }}
              type="button"
            >
              {filter}
            </button>
          ))}
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-12">
          <Reveal className="overflow-hidden border border-foreground/8 bg-panel lg:col-span-8">
            <div className="grid gap-8 p-8 md:grid-cols-[0.34fr_0.66fr] md:p-10">
              <div className="overflow-hidden">
                {featuredReview.photoUrl ? (
                  <img alt={featuredReview.photoAlt} className="h-full w-full object-cover grayscale-[0.08]" src={featuredReview.photoUrl} />
                ) : null}
              </div>
              <div>
                <div className="flex items-center gap-1 text-brand">
                  {Array.from({ length: featuredReview.rating }).map((_, index) => (
                    <Star className="h-5 w-5 fill-current" key={`${featuredReview.id}-${index}`} />
                  ))}
                </div>
                <p className="mt-6 text-2xl leading-10 text-foreground/92 md:text-3xl">
                  {featuredReview.text}
                </p>
                <div className="mt-8">
                  <h3 className="font-display text-2xl font-black uppercase tracking-tight">
                    {featuredReview.customerName}
                  </h3>
                  <p className="mt-2 text-xs font-bold uppercase tracking-[0.24em] text-muted">
                    {featuredReview.serviceType} | {formatDate(featuredReview.date)}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-5 lg:col-span-4">
            {supporting.slice(0, 2).map((review) => (
              <Reveal className="border border-foreground/8 bg-panel p-7" key={review.id}>
                <div className="flex items-center gap-1 text-brand">
                  {Array.from({ length: review.rating }).map((_, index) => (
                    <Star className="h-4 w-4 fill-current" key={`${review.id}-${index}`} />
                  ))}
                </div>
                <p className="mt-5 text-base leading-8 text-foreground/88">{review.text}</p>
                <div className="mt-6 text-xs font-bold uppercase tracking-[0.24em] text-muted">
                  {review.customerName} | {review.serviceType}
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {supporting.slice(2).map((review) => (
            <Reveal className="border border-foreground/8 bg-panel p-6" key={review.id}>
              <div className="flex items-center gap-4">
                {review.photoUrl ? (
                  <img alt={review.photoAlt} className="h-14 w-14 rounded-full object-cover" src={review.photoUrl} />
                ) : null}
                <div>
                  <h3 className="font-display text-xl font-black uppercase tracking-tight">{review.customerName}</h3>
                  <p className="text-xs uppercase tracking-[0.24em] text-muted">
                    {review.serviceType} | {formatDate(review.date)}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-1 text-brand">
                {Array.from({ length: review.rating }).map((_, index) => (
                  <Star className="h-4 w-4 fill-current" key={`${review.id}-${index}`} />
                ))}
              </div>
              <p className="mt-4 text-sm leading-8 text-foreground/88">{review.text}</p>
            </Reveal>
          ))}
        </div>

        <div className="border border-foreground/8 bg-panel px-6 py-10 md:px-10">
          <Reveal>
            <p className="section-kicker">{portfolioData.reviewsPage.cta.eyebrow}</p>
            <div className="mt-4 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
              <div>
                <h2 className="font-display text-4xl font-black uppercase leading-[0.9] tracking-tight md:text-6xl">
                  {portfolioData.reviewsPage.cta.title}
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-8 text-muted">
                  {portfolioData.reviewsPage.cta.body}
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row lg:justify-end">
                <a
                  className="inline-flex items-center justify-center gap-2 bg-brand px-6 py-4 font-display text-xs font-black uppercase tracking-[0.25em] text-ink"
                  href={portfolioData.reviewsPage.cta.primaryHref}
                >
                  {portfolioData.reviewsPage.cta.primaryLabel}
                </a>
                <a
                  className="inline-flex items-center justify-center gap-2 border border-foreground/10 bg-background/70 px-6 py-4 font-display text-xs font-black uppercase tracking-[0.25em] text-foreground"
                  href={portfolioData.reviewsPage.cta.secondaryHref}
                >
                  {portfolioData.reviewsPage.cta.secondaryLabel}
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        {visibleCount < filtered.length ? (
          <Reveal className="flex justify-center">
            <button
              className="rounded-full bg-brand px-6 py-4 font-display text-xs font-bold uppercase tracking-[0.25em] text-ink"
              onClick={() => setVisibleCount((count) => count + 3)}
              type="button"
            >
              {portfolioData.site.ui.loadMore}
            </button>
          </Reveal>
        ) : null}
      </SectionShell>
    </>
  );
};
