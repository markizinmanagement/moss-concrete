import { PageSeo } from "../components/page-seo";
import { Reveal, SectionHeading, SectionShell } from "../components/site-chrome";
import { portfolioData } from "../data/content";

export const ServicesPage = () => (
  <>
    <PageSeo
      description={portfolioData.seo.pages.services.description}
      title={portfolioData.seo.pages.services.title}
    />
    <SectionShell className="space-y-12">
      <div className="grid gap-8 md:grid-cols-[0.72fr_0.28fr] md:items-end">
        <SectionHeading
          body={portfolioData.servicesPage.hero.body}
          eyebrow={portfolioData.servicesPage.hero.eyebrow}
          title={portfolioData.servicesPage.hero.title}
        />
        <Reveal className="border-l border-white/10 pl-6 text-base leading-8 text-muted">
          {portfolioData.site.tagline}
        </Reveal>
      </div>

      <div className="grid gap-0 border-t border-white/10 md:grid-cols-3">
        {portfolioData.services.map((service) => (
          <Reveal className="group relative aspect-square overflow-hidden border-b border-white/10 md:border-r" key={service.id}>
            <img
              alt={service.imageAlt}
              className="h-full w-full object-cover grayscale-[0.16] brightness-[0.5] transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
              src={service.imageUrl}
            />
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(19,19,19,0.95),rgba(19,19,19,0.28),transparent)]" />
            <div className="absolute inset-x-0 bottom-0 p-7">
              <p className="section-kicker">{service.category}</p>
              <h3 className="mt-3 font-display text-3xl font-black uppercase tracking-tight text-white">
                {service.name}
              </h3>
              <p className="mt-3 text-sm leading-7 text-white/72">{service.description}</p>
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.24em] text-brand">{service.price}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </SectionShell>

    <SectionShell className="bg-base">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <Reveal>
          <p className="section-kicker">{portfolioData.servicesPage.feature.eyebrow}</p>
          <h2 className="mt-4 font-display text-5xl font-black uppercase leading-[0.9] tracking-tight md:text-7xl">
            {portfolioData.servicesPage.feature.title}
          </h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-muted">
            {portfolioData.servicesPage.feature.body}
          </p>
          <div className="mt-10 flex flex-wrap gap-10 border-t border-white/10 pt-8">
            {portfolioData.servicesPage.feature.stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-4xl font-black uppercase text-brand">{stat.value}</div>
                <div className="mt-2 text-[10px] font-bold uppercase tracking-[0.24em] text-muted">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal className="overflow-hidden">
          <img
            alt={portfolioData.servicesPage.feature.imageAlt}
            className="h-[560px] w-full object-cover"
            src={portfolioData.servicesPage.feature.image}
          />
        </Reveal>
      </div>
    </SectionShell>

    <SectionShell className="space-y-10">
      <SectionHeading
        align="center"
        eyebrow={portfolioData.servicesPage.timeline.eyebrow}
        title={portfolioData.servicesPage.timeline.title}
      />
      <div className="grid gap-4 lg:grid-cols-5">
        {portfolioData.servicesPage.timeline.steps.map((step, index) => (
          <Reveal className="border-l border-white/10 pl-5" delay={index * 0.04} key={step.title}>
            <p className="section-kicker">{String(index + 1).padStart(2, "0")}</p>
            <h3 className="mt-4 font-display text-2xl font-black uppercase tracking-tight">{step.title}</h3>
            <p className="mt-4 text-sm leading-7 text-muted">{step.body}</p>
          </Reveal>
        ))}
      </div>
    </SectionShell>

    <SectionShell className="space-y-8 bg-base">
      <SectionHeading
        body={portfolioData.servicesPage.aftercare.body}
        eyebrow={portfolioData.servicesPage.aftercare.eyebrow}
        title={portfolioData.servicesPage.aftercare.title}
      />
      <div className="grid gap-5 lg:grid-cols-3">
        {portfolioData.services.slice(0, 3).map((service) => (
          <Reveal className="space-y-4" key={service.id}>
            <p className="section-kicker">{service.name}</p>
            <div className="grid gap-3">
              {service.aftercare.map((item) => (
                <div className="bg-background px-4 py-4 text-sm leading-7 text-muted" key={item}>
                  {item}
                </div>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  </>
);
