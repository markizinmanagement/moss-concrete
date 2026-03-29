import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { useMemo, useState } from "react";
import { PageSeo } from "../components/page-seo";
import { Reveal, SectionHeading, SectionShell } from "../components/site-chrome";
import { portfolioData } from "../data/content";

export const PortfolioPage = () => {
  const [activeCategory, setActiveCategory] = useState(portfolioData.site.ui.allFilter);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const categories = useMemo(
    () => [portfolioData.site.ui.allFilter, ...new Set(portfolioData.portfolioItems.map((item) => item.category))],
    [],
  );
  const projects = portfolioData.portfolioItems.filter(
    (item) => activeCategory === portfolioData.site.ui.allFilter || item.category === activeCategory,
  );
  const activeProject = portfolioData.portfolioItems.find((item) => item.id === activeProjectId) ?? null;

  return (
    <>
      <PageSeo
        description={portfolioData.seo.pages.portfolio.description}
        title={portfolioData.seo.pages.portfolio.title}
      />
      <SectionShell className="space-y-10">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <SectionHeading
            body={portfolioData.portfolioPage.hero.body}
            eyebrow={portfolioData.portfolioPage.hero.eyebrow}
            title={portfolioData.portfolioPage.hero.title}
          />
          <Reveal className="overflow-hidden">
            <img
              alt={portfolioData.portfolioPage.hero.imageAlt}
              className="h-[320px] w-full object-cover grayscale-[0.08]"
              src={portfolioData.portfolioPage.hero.image}
            />
          </Reveal>
        </div>
        <Reveal className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <motion.button
              className={
                activeCategory === category
                  ? "bg-brand px-4 py-3 font-display text-xs font-bold uppercase tracking-[0.24em] text-ink"
                  : "bg-base px-4 py-3 font-display text-xs font-bold uppercase tracking-[0.24em] text-foreground/80"
              }
              key={category}
              onClick={() => setActiveCategory(category)}
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              {category}
            </motion.button>
          ))}
        </Reveal>
        <div className="grid auto-rows-[220px] gap-5 md:grid-cols-12">
          {projects.map((item, index) => (
            <Reveal
              className={
                index % 5 === 0
                  ? "md:col-span-7 md:row-span-2"
                  : index % 5 === 1
                    ? "md:col-span-5 md:row-span-2"
                    : index % 5 === 2
                      ? "md:col-span-4 md:row-span-2"
                      : index % 5 === 3
                        ? "md:col-span-8 md:row-span-2"
                        : "md:col-span-4 md:row-span-2"
              }
              delay={index * 0.03}
              key={item.id}
            >
              <motion.button
                className="group relative h-full w-full overflow-hidden bg-base text-left"
                onClick={() => setActiveProjectId(item.id)}
                type="button"
                whileHover={{ y: -4 }}
              >
                <motion.img
                  alt={item.imageAlt}
                  className="h-full w-full object-cover grayscale-[0.06]"
                  src={item.imageUrl}
                  whileHover={{ scale: 1.05 }}
                />
                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(19,19,19,0.92),rgba(19,19,19,0.25),transparent)]" />
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <p className="section-kicker">{item.category}</p>
                  <h3 className="mt-3 font-display text-2xl font-black uppercase tracking-tight text-white md:text-4xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-7 text-white/70">{item.description}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-brand">
                    {portfolioData.site.ui.viewProject}
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </motion.button>
            </Reveal>
          ))}
        </div>
      </SectionShell>

      <SectionShell className="bg-base">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <Reveal>
            <p className="section-kicker">{portfolioData.portfolioPage.transformation.eyebrow}</p>
            <h2 className="mt-4 font-display text-5xl font-black uppercase leading-[0.9] tracking-tight md:text-7xl">
              {portfolioData.portfolioPage.transformation.title}
              <span className="block text-brand">{portfolioData.portfolioPage.transformation.accent}</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-muted">
              {portfolioData.portfolioPage.transformation.body}
            </p>
            <div className="mt-10 flex flex-wrap gap-10 border-t border-white/10 pt-8">
              {portfolioData.portfolioPage.transformation.metrics.map((metric) => (
                <div key={metric.label}>
                  <div className="font-display text-4xl font-black uppercase text-foreground">
                    {metric.value}
                  </div>
                  <div className="mt-2 text-[10px] font-bold uppercase tracking-[0.24em] text-muted">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal className="relative overflow-hidden">
            <img
              alt={portfolioData.portfolioPage.transformation.imageAlt}
              className="h-[520px] w-full object-cover"
              src={portfolioData.portfolioPage.transformation.image}
            />
            <div className="absolute left-5 top-5 bg-brand px-4 py-2 text-[10px] font-bold uppercase tracking-[0.24em] text-ink">
              {portfolioData.portfolioPage.transformation.badge}
            </div>
          </Reveal>
        </div>
      </SectionShell>

      <AnimatePresence>
        {activeProject ? (
          <>
            <motion.button
              animate={{ opacity: 1 }}
              aria-label={portfolioData.site.ui.closeModal}
              className="fixed inset-0 z-40 bg-black/72 backdrop-blur-md"
              exit={{ opacity: 0 }}
              initial={{ opacity: 0 }}
              onClick={() => setActiveProjectId(null)}
              type="button"
            />
            <motion.div
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="fixed inset-0 z-50 grid place-items-center p-4"
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
            >
              <div className="grid max-h-[90vh] w-full max-w-5xl overflow-hidden bg-background lg:grid-cols-[1.05fr_0.95fr]">
                <div className="overflow-hidden">
                  <img alt={activeProject.imageAlt} className="h-full w-full object-cover" src={activeProject.imageUrl} />
                </div>
                <div className="flex flex-col p-6 md:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="section-kicker">{activeProject.category}</p>
                      <h3 className="mt-3 font-display text-4xl font-black uppercase leading-[0.9] tracking-tight">
                        {activeProject.title}
                      </h3>
                    </div>
                    <motion.button
                      aria-label={portfolioData.site.ui.closeModal}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-base text-foreground"
                      onClick={() => setActiveProjectId(null)}
                      type="button"
                      whileTap={{ scale: 0.95 }}
                    >
                      <X className="h-5 w-5" />
                    </motion.button>
                  </div>
                  <p className="mt-6 text-base leading-8 text-muted">{activeProject.description}</p>
                  <div className="mt-8 grid gap-3">
                    {activeProject.details.map((detail) => (
                      <div className="bg-base px-4 py-4 text-sm uppercase tracking-[0.24em] text-foreground/78" key={detail}>
                        {detail}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
};
