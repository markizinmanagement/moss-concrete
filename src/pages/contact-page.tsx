import { motion } from "framer-motion";
import { ArrowRight, MapPinned } from "lucide-react";
import { useMemo, useState } from "react";
import { PageSeo } from "../components/page-seo";
import { HoverPanel, Reveal, SectionShell, iconMap } from "../components/site-chrome";
import { portfolioData } from "../data/content";
import { buildMailtoHref } from "../lib/mailto";

type FormState = Record<string, string>;

const defaultFormState = portfolioData.contactPage.form.fields.reduce<FormState>((acc, field) => {
  acc[field.id] = "";
  return acc;
}, {});

export const ContactPage = () => {
  const [formState, setFormState] = useState<FormState>(defaultFormState);

  const mailtoHref = useMemo(
    () =>
      buildMailtoHref(portfolioData.site, portfolioData.site.contact, {
        name: encodeURIComponent(formState.name || " "),
        phone: encodeURIComponent(formState.phone || " "),
        email: encodeURIComponent(formState.email || " "),
        serviceType: encodeURIComponent(formState.serviceType || "General Inquiry"),
        message: encodeURIComponent(formState.message || " "),
      }),
    [formState],
  );

  return (
    <>
      <PageSeo
        description={portfolioData.seo.pages.contact.description}
        title={portfolioData.seo.pages.contact.title}
      />

      <SectionShell className="pb-8 pt-12 md:pt-16">
        <Reveal className="max-w-5xl">
          <p className="section-kicker">{portfolioData.contactPage.hero.eyebrow}</p>
          <h1 className="mt-4 font-display text-6xl font-black uppercase leading-[0.88] tracking-tight md:text-8xl xl:text-[7rem]">
            {portfolioData.contactPage.hero.title}{" "}
            <span className="text-transparent [text-stroke:1px_rgba(140,146,139,0.9)]">
              {portfolioData.contactPage.hero.accent}
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted md:text-xl">
            {portfolioData.contactPage.hero.body}
          </p>
        </Reveal>
      </SectionShell>

      <section className="border-y border-white/10">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-12">
          <div className="bg-background px-4 py-14 md:px-6 lg:col-span-7 lg:pr-12 lg:pl-8 xl:pl-0">
            <Reveal className="mx-auto max-w-2xl">
              <h2
                className="font-display text-4xl font-black uppercase tracking-tight"
                id="project-inquiry"
              >
                {portfolioData.contactPage.form.title}
              </h2>
              <div className="mt-12 space-y-10">
                <div className="grid gap-10 md:grid-cols-2">
                  {portfolioData.contactPage.form.fields.slice(0, 2).map((field) => (
                    <label className="grid gap-3" key={field.id}>
                      <span className="section-kicker">{field.label}</span>
                      <input
                        className="border-0 border-b-2 border-white/15 bg-base px-0 py-4 text-lg text-foreground placeholder:text-foreground/20 focus:border-brand focus:outline-none"
                        onChange={(event) =>
                          setFormState((current) => ({ ...current, [field.id]: event.target.value }))
                        }
                        placeholder={field.placeholder}
                        type={field.type}
                        value={formState[field.id]}
                      />
                    </label>
                  ))}
                </div>

                <div className="grid gap-10 md:grid-cols-2">
                  {portfolioData.contactPage.form.fields.slice(2, 4).map((field) => (
                    <label className="grid gap-3" key={field.id}>
                      <span className="section-kicker">{field.label}</span>
                      {field.type === "select" ? (
                        <select
                          className="border-0 border-b-2 border-white/15 bg-base px-0 py-4 text-lg text-foreground focus:border-brand focus:outline-none"
                          onChange={(event) =>
                            setFormState((current) => ({ ...current, [field.id]: event.target.value }))
                          }
                          value={formState[field.id]}
                        >
                          <option value="">{field.placeholder}</option>
                          {field.options?.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          className="border-0 border-b-2 border-white/15 bg-base px-0 py-4 text-lg text-foreground placeholder:text-foreground/20 focus:border-brand focus:outline-none"
                          onChange={(event) =>
                            setFormState((current) => ({ ...current, [field.id]: event.target.value }))
                          }
                          placeholder={field.placeholder}
                          type={field.type}
                          value={formState[field.id]}
                        />
                      )}
                    </label>
                  ))}
                </div>

                {portfolioData.contactPage.form.fields.slice(4).map((field) => (
                  <label className="grid gap-3" key={field.id}>
                    <span className="section-kicker">{field.label}</span>
                    <textarea
                      className="min-h-[8.5rem] resize-none border-0 border-b-2 border-white/15 bg-base px-0 py-4 text-lg text-foreground placeholder:text-foreground/20 focus:border-brand focus:outline-none"
                      onChange={(event) =>
                        setFormState((current) => ({ ...current, [field.id]: event.target.value }))
                      }
                      placeholder={field.placeholder}
                      value={formState[field.id]}
                    />
                  </label>
                ))}

                <motion.a
                  className="inline-flex items-center justify-center gap-3 bg-brand px-10 py-5 font-display text-xs font-black uppercase tracking-[0.25em] text-ink"
                  href={mailtoHref}
                  whileHover={{ x: 4, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {portfolioData.contactPage.form.submitLabel}
                  <ArrowRight className="h-4 w-4" />
                </motion.a>
              </div>
            </Reveal>
          </div>

          <div className="border-t border-white/10 bg-base lg:col-span-5 lg:border-l lg:border-t-0">
            <div className="space-y-12 px-4 py-12 md:px-8 md:py-16">
              {portfolioData.contactPage.infoBlocks.map((block) => {
                const Icon = iconMap[block.icon as keyof typeof iconMap] ?? MapPinned;
                return (
                  <Reveal className="space-y-4" key={block.title}>
                    <div className="flex items-center gap-3 text-brand">
                      <Icon className="h-4 w-4" />
                      <span className="section-kicker">{block.label}</span>
                    </div>
                    <div className="space-y-1">
                      {block.body.map((line) => (
                        <p className="font-display text-2xl font-medium leading-tight tracking-tight" key={line}>
                          {line}
                        </p>
                      ))}
                    </div>
                    {block.note ? <p className="text-sm leading-7 text-muted">{block.note}</p> : null}
                  </Reveal>
                );
              })}
            </div>

            <Reveal className="relative h-[420px] overflow-hidden bg-panel">
              <iframe
                allowFullScreen
                className="h-full w-full grayscale contrast-125"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={portfolioData.site.contact.mapEmbedUrl}
                title={portfolioData.site.contact.mapTitle}
              />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(19,19,19,0.3),transparent_45%)]" />
              <motion.div
                animate={{ y: [-8, 0, -8] }}
                className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-brand text-ink shadow-ambient"
                transition={{ repeat: Infinity, repeatType: "mirror", duration: 1.8 }}
              >
                <MapPinned className="h-5 w-5" />
              </motion.div>
              <div className="absolute bottom-5 left-5 bg-background px-4 py-3 text-[10px] font-bold uppercase tracking-[0.24em] text-foreground/80">
                {portfolioData.contactPage.mapCoordinateLabel}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <SectionShell className="py-16 md:py-24">
        <div className="grid gap-0 md:grid-cols-2 xl:grid-cols-4">
          {portfolioData.contactPage.quickActions.map((action) => {
            const Icon = iconMap[action.icon as keyof typeof iconMap] ?? ArrowRight;
            return (
              <Reveal key={action.title}>
                <HoverPanel className="h-full border border-white/10 p-10">
                  <Icon className="h-5 w-5 text-brand" />
                  <h3 className="mt-6 font-display text-2xl font-black uppercase tracking-tight">
                    {action.title}
                  </h3>
                  <p className="mt-4 min-h-[4.5rem] text-sm leading-7 text-muted">{action.body}</p>
                  <motion.a
                    className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-brand"
                    href={action.href}
                    whileHover={{ x: 4 }}
                  >
                    {action.ctaLabel}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </motion.a>
                </HoverPanel>
              </Reveal>
            );
          })}
        </div>
      </SectionShell>
    </>
  );
};
