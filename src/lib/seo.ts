import { portfolio } from "@/data/portfolio";

export const DEFAULT_SITE_DESCRIPTION = portfolio.site.description;

export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, "");
  const normalized = path.replace(/^\/+/, "");
  if (!normalized) return `${base}/`;
  return `${base}/${normalized}`;
}

export function absoluteUrl(origin: string, pathname: string): string {
  return new URL(pathname, origin).href;
}

export function serializeJsonLd(
  value: Record<string, unknown> | Record<string, unknown>[],
): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export function buildPersonJsonLd(origin: string): Record<string, unknown> {
  const currentRole = portfolio.experience[0];

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolio.person.name,
    email: portfolio.contact.email,
    url: absoluteUrl(origin, withBase("")),
    image: absoluteUrl(origin, withBase(portfolio.person.avatarPath)),
    sameAs: [portfolio.person.github, portfolio.person.linkedin],
    description: DEFAULT_SITE_DESCRIPTION,
    jobTitle: portfolio.person.title,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Xalapa",
      addressRegion: "Veracruz",
      addressCountry: "MX",
    },
    ...(currentRole
      ? {
          worksFor: {
            "@type": "Organization",
            name: currentRole.company,
          },
        }
      : {}),
  };
}
