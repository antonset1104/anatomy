import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { getLocale, isLocale, localeCodes } from "../../i18n/config";
import { getDictionary } from "../../i18n/dictionaries";
import { buildOrgans, buildRegions, indexOrgans } from "../../i18n/merge";
import { format } from "../../i18n/types";
import { routes } from "../../lib/routes";
import { breadcrumbGraph, collectionGraph, pageMetadata } from "../../lib/seo";
import { Breadcrumbs, SiteFooter, SiteHeader } from "../../components/SiteChrome";
import { StructuredData } from "../../components/StructuredData";

type Params = { locale: string };

export function generateStaticParams() {
  return localeCodes.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { ui } = await getDictionary(locale);
  return pageMetadata({
    locale: getLocale(locale),
    path: "/regions",
    title: ui.pages.regionsTitle,
    description: ui.pages.regionsDescription,
  });
}

export default async function RegionsPage({ params }: { params: Promise<Params> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const config = getLocale(locale);
  const { ui: t, organs: content } = await getDictionary(locale);
  const organs = buildOrgans(content, t);
  const byId = indexOrgans(organs);
  const regions = buildRegions(t);

  const trail = [
    { name: t.site.home, path: routes.studio(locale) },
    { name: t.pages.regionsTitle },
  ];

  return (
    <>
      <StructuredData
        graphs={[
          breadcrumbGraph([
            { name: t.site.home, path: routes.studio(locale) },
            { name: t.pages.regionsTitle, path: routes.regions(locale) },
          ]),
          collectionGraph({
            locale: config,
            path: routes.regions(locale),
            name: t.pages.regionsTitle,
            description: t.pages.regionsDescription,
            items: regions.map((region) => ({ name: region.name, path: routes.region(locale, region.id) })),
          }),
        ]}
      />

      <SiteHeader locale={config} t={t} />

      <main className="content-page">
        <Breadcrumbs t={t} trail={trail} />

        <header className="page-head">
          <h1>{t.pages.regionsTitle}</h1>
          <p>{t.pages.regionsDescription}</p>
        </header>

        <div className="hub-grid">
          {regions.map((region) => {
            const members = region.organs.map((id) => byId[id]).filter(Boolean);
            return (
              <article key={region.id} className="hub-card" style={{ "--chip-accent": region.accent } as React.CSSProperties}>
                <span className="hub-glyph">{region.icon}</span>
                <h2>
                  <Link href={routes.region(locale, region.id)}>{region.name}</Link>
                </h2>
                <p>{region.role}</p>
                <p className="hub-meta">{format(t.regions.organCount, { count: members.length })}</p>
                <ul className="hub-links">
                  {members.map((organ) => (
                    <li key={organ.id}>
                      <Link href={routes.organ(locale, organ.id)}>
                        {organ.name} <ArrowRight size={12} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </main>

      <SiteFooter
        locale={config}
        t={t}
        organLinks={organs.map((item) => ({ name: item.name, href: routes.organ(locale, item.id) }))}
      />
    </>
  );
}
