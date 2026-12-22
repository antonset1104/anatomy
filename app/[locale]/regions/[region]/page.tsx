import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { getLocale, isLocale, localeCodes } from "../../../i18n/config";
import { getDictionary } from "../../../i18n/dictionaries";
import { buildOrgans, buildRegions, indexOrgans } from "../../../i18n/merge";
import { format } from "../../../i18n/types";
import { regionIds, type RegionId } from "../../../lib/anatomy-data";
import { routes, studioLink } from "../../../lib/routes";
import { breadcrumbGraph, pageMetadata, regionPageGraph } from "../../../lib/seo";
import { REVIEWED_DATE } from "../../../lib/content-meta";
import { Breadcrumbs, ReviewedNote, SiteFooter, SiteHeader, StudioCta } from "../../../components/SiteChrome";
import { StructuredData } from "../../../components/StructuredData";

type Params = { locale: string; region: string };

export function generateStaticParams({ params }: { params: { locale?: string } } = { params: {} }) {
  return (params.locale ? [params.locale] : localeCodes).flatMap((locale) => regionIds.map((region) => ({ locale, region })));
}

async function resolve({ locale, region }: Params) {
  if (!isLocale(locale) || !(regionIds as string[]).includes(region)) return null;
  const dictionary = await getDictionary(locale);
  const organs = buildOrgans(dictionary.organs, dictionary.ui);
  const regions = buildRegions(dictionary.ui);
  const found = regions.find((entry) => entry.id === (region as RegionId));
  if (!found) return null;
  return { config: getLocale(locale), t: dictionary.ui, organs, byId: indexOrgans(organs), region: found };
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const resolved = await resolve(await params);
  if (!resolved) return {};
  const { config, t, region } = resolved;

  return pageMetadata({
    locale: config,
    path: `/regions/${region.id}`,
    title: format(t.seo.regionTitle, { region: region.name }),
    description: format(t.seo.regionDescription, {
      role: region.role,
      count: region.organs.length,
      region: region.name,
    }).slice(0, 300),
  });
}

export default async function RegionPage({ params }: { params: Promise<Params> }) {
  const resolved = await resolve(await params);
  if (!resolved) notFound();
  const { config, t, organs, byId, region } = resolved;
  const locale = config.code;
  const members = region.organs.map((id) => byId[id]).filter(Boolean);

  const trail = [
    { name: t.site.home, path: routes.studio(locale) },
    { name: t.pages.regionsTitle, path: routes.regions(locale) },
    { name: region.name },
  ];

  return (
    <>
      <StructuredData
        graphs={[
          breadcrumbGraph([
            { name: t.site.home, path: routes.studio(locale) },
            { name: t.pages.regionsTitle, path: routes.regions(locale) },
            { name: region.name, path: routes.region(locale, region.id) },
          ]),
          regionPageGraph({
            locale: config,
            path: routes.region(locale, region.id),
            name: region.name,
            description: region.role,
            organs: members.map((organ) => ({
              name: organ.name,
              latin: organ.scientificName,
              path: routes.organ(locale, organ.id),
            })),
          }),
        ]}
      />

      <SiteHeader locale={config} t={t} />

      <main className="content-page">
        <Breadcrumbs t={t} trail={trail} />

        <article className="article" style={{ "--article-accent": region.accent } as React.CSSProperties}>
          <header className="article-head">
            <p className="article-kicker">
              <span className="hub-glyph inline">{region.icon}</span>
              {format(t.regions.organCount, { count: members.length })}
            </p>
            <h1>{region.name}</h1>
            <p className="article-lead">{region.role}</p>
            {members[0] && <StudioCta t={t} href={studioLink(locale, members[0].id)} />}
          </header>

          <section aria-labelledby="organs">
            <h2 id="organs">{t.pages.organsTitle}</h2>
            <div className="system-organ-list">
              {members.map((organ) => (
                <article key={organ.id} className="system-organ">
                  {organ.illustrated && (
                    <img src={`/anatomy/${organ.id}/thumb.webp`} alt="" width={64} height={64} loading="lazy" decoding="async" />
                  )}
                  <div>
                    <h3><Link href={routes.organ(locale, organ.id)}>{organ.name}</Link></h3>
                    <p className="structure-latin" lang="la">{organ.scientificName}</p>
                    <p>{organ.description}</p>
                    <dl className="inline-facts">
                      <div><dt>{t.info.system}</dt><dd>{organ.system}</dd></div>
                      <div><dt>{t.info.function}</dt><dd>{organ.function}</dd></div>
                      <div><dt>{t.structures.title}</dt><dd>{format(t.structures.count, { count: organ.hotspots.length })}</dd></div>
                    </dl>
                    <Link href={routes.organ(locale, organ.id)} className="text-link">
                      {organ.name} <ArrowRight size={13} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section aria-labelledby="structures">
            <h2 id="structures">{t.article.structures}</h2>
            <ul className="plain-list">
              {members.flatMap((organ) =>
                organ.hotspots.map((hotspot) => (
                  <li key={`${organ.id}-${hotspot.id}`}>
                    <Link href={studioLink(locale, organ.id, hotspot.id)}>{hotspot.label}</Link>
                    <span lang="la"> · {hotspot.ta}</span>
                    <small> — {hotspot.detail}</small>
                  </li>
                )),
              )}
            </ul>
          </section>

          <p className="disclaimer-block">{t.clinical.disclaimer}</p>
          <ReviewedNote t={t} date={REVIEWED_DATE} />
        </article>
      </main>

      <SiteFooter
        locale={config}
        t={t}
        organLinks={organs.map((item) => ({ name: item.name, href: routes.organ(locale, item.id) }))}
      />
    </>
  );
}
