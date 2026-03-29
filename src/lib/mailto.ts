import type { ContactConfig, SiteConfig } from "../types/content";

type Replacements = Record<string, string>;

const replacePlaceholders = (
  template: string,
  site: SiteConfig,
  replacements: Replacements = {},
) => {
  const merged = {
    studioName: site.name,
    ...replacements,
  };

  return Object.entries(merged).reduce(
    (output, [key, value]) => output.replaceAll(`{{${key}}}`, value),
    template,
  );
};

export const buildMailtoHref = (
  site: SiteConfig,
  contact: ContactConfig,
  replacements: Replacements = {},
) => {
  const subject = encodeURIComponent(replacePlaceholders(contact.defaultSubject, site, replacements));
  const body = replacePlaceholders(contact.emailBodyTemplate, site, replacements);

  return `mailto:${contact.email}?subject=${subject}&body=${body}`;
};
