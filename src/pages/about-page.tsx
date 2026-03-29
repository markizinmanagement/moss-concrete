import { PageSeo } from "../components/page-seo";
import { IconBadge, Reveal, SectionHeading, SectionShell } from "../components/site-chrome";
import { portfolioData } from "../data/content";

export const AboutPage = () => (
  <>
    <PageSeo
      description={portfolioData.seo.pages.about.description}
      title={portfolioData.seo.pages.about.title}
    />
    <section className="relative isolate overflow-hidden">
      <img
        alt={portfolioData.aboutPage.hero.imageAlt}
        className="absolute inset-0 h-full w-full object-cover grayscale opacity-55 dark:opacity-40"
        src={portfolioData.aboutPage.hero.image}
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(244,241,235,0.96),rgba(244,241,235,0.78),rgba(244,241,235,0.3))] dark:bg-[linear-gradient(90deg,rgba(19,19,19,0.96),rgba(19,19,19,0.72),rgba(19,19,19,0.24))]" />
      <SectionShell className="relative min-h-[42rem] flex items-end py-16 md:py-24">
        <div className="max-w-4xl">
          <SectionHeading
            body={portfolioData.aboutPage.hero.body}
            eyebrow={portfolioData.aboutPage.hero.eyebrow}
            title={portfolioData.aboutPage.hero.title}
          />
        </div>
      </SectionShell>
    </section>

    <SectionShell className="grid gap-12 bg-base lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
      <div className="space-y-8">
        <SectionHeading
          eyebrow={portfolioData.aboutPage.story.eyebrow}
          title={portfolioData.aboutPage.story.title}
        />
        <div className="grid gap-5">
          {portfolioData.aboutPage.story.body.map((paragraph) => (
            <Reveal className="text-base leading-8 text-muted md:text-lg" key={paragraph}>
              {paragraph}
            </Reveal>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-4">
          {portfolioData.aboutPage.story.stats.map((stat) => (
            <Reveal className="border border-foreground/8 bg-panel px-6 py-6" key={stat.label}>
              <div className="font-display text-5xl font-black uppercase text-brand">{stat.value}</div>
              <div className="mt-2 text-[10px] font-bold uppercase tracking-[0.24em] text-muted">
                {stat.label}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <Reveal className="relative overflow-hidden">
        <img
          alt={portfolioData.aboutPage.story.imageAlt}
          className="h-[620px] w-full object-cover"
          src={portfolioData.aboutPage.story.image}
        />
        <div className="absolute bottom-8 left-0 bg-brand px-7 py-6 text-sm font-bold uppercase tracking-[0.24em] text-ink md:-left-8">
          {portfolioData.aboutPage.story.badge}
        </div>
      </Reveal>
    </SectionShell>

    <SectionShell className="space-y-10">
      <SectionHeading
        align="center"
        eyebrow={portfolioData.home.servicesPreview.eyebrow}
        title={portfolioData.home.servicesPreview.title}
      />
      <div className="grid gap-8 md:grid-cols-3">
        {portfolioData.aboutPage.values.map((value, index) => (
          <Reveal
            className={index === 1 ? "bg-base p-8" : "border-l border-foreground/10 py-3 pl-6 pr-2"}
            key={value.title}
          >
            <IconBadge icon={value.icon} />
            <h3 className="mt-5 font-display text-2xl font-black uppercase tracking-tight">{value.title}</h3>
            <p className="mt-4 text-sm leading-7 text-muted">{value.body}</p>
          </Reveal>
        ))}
      </div>
    </SectionShell>

    <SectionShell className="bg-base">
      <div className="grid gap-10 lg:grid-cols-[0.38fr_0.62fr] lg:items-center">
        <Reveal className="overflow-hidden">
          <img
            alt={portfolioData.aboutPage.founderQuote.imageAlt}
            className="aspect-square w-full object-cover grayscale"
            src={portfolioData.aboutPage.founderQuote.image}
          />
        </Reveal>
        <Reveal>
          <p className="section-kicker">{portfolioData.aboutPage.founderQuote.eyebrow}</p>
          <p className="mt-6 font-display text-3xl font-medium leading-tight text-foreground md:text-5xl">
            "{portfolioData.aboutPage.founderQuote.quote}"
          </p>
          <div className="mt-8">
            <h3 className="font-display text-xl font-black uppercase tracking-tight text-brand">
              {portfolioData.aboutPage.founderQuote.name}
            </h3>
            <p className="mt-2 text-xs font-bold uppercase tracking-[0.24em] text-muted">
              {portfolioData.aboutPage.founderQuote.role}
            </p>
          </div>
        </Reveal>
      </div>
    </SectionShell>

    <SectionShell className="space-y-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          eyebrow={portfolioData.aboutPage.teamIntro.eyebrow}
          title={portfolioData.aboutPage.teamIntro.title}
        />
        <Reveal className="max-w-md text-base leading-7 text-muted">
          {portfolioData.aboutPage.teamIntro.body}
        </Reveal>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {portfolioData.artists.map((artist) => (
          <Reveal className="group relative overflow-hidden" key={artist.name}>
            <img alt={artist.photoAlt} className="h-[420px] w-full object-cover grayscale-[0.18] transition duration-700 group-hover:grayscale-0" src={artist.photoUrl} />
            <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(to_top,rgba(244,241,235,0.96),rgba(244,241,235,0.16),transparent)] p-6 dark:bg-[linear-gradient(to_top,rgba(19,19,19,0.94),transparent)]">
              <p className="section-kicker">{artist.role}</p>
              <h3 className="mt-3 font-display text-2xl font-black uppercase tracking-tight text-foreground dark:text-white">{artist.name}</h3>
              <p className="mt-3 text-sm leading-7 text-foreground/72 dark:text-white/72">{artist.specialty}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </SectionShell>

    <SectionShell className="space-y-10 bg-base">
      <SectionHeading
        align="center"
        eyebrow={portfolioData.aboutPage.gallery.eyebrow}
        title={portfolioData.aboutPage.gallery.title}
      />
      <div className="grid auto-rows-[220px] gap-5 md:grid-cols-12">
        {portfolioData.aboutPage.gallery.images.map((image, index) => (
          <Reveal
            className={index === 0 ? "md:col-span-7 md:row-span-2" : index === 1 ? "md:col-span-5 md:row-span-1" : index === 2 ? "md:col-span-5 md:row-span-1" : "md:col-span-7 md:row-span-2"}
            key={image.src}
          >
            <img alt={image.alt} className="h-full w-full object-cover" src={image.src} />
          </Reveal>
        ))}
      </div>
    </SectionShell>
  </>
);
