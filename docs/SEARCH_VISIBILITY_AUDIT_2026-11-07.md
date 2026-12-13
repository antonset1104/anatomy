# Anatomy search visibility audit — 2026-11-07

## Verified observations

- GA4 property: **Vijeron | Semua Situs**, signed in as `bcsa.pusat@gmail.com`. For 2026-10-10 through 2026-11-06 versus the prior 28 days, Anatomy sessions fell from 4,275 to 3,290 (-23.0%), active users from 2,751 to 1,951 (-29.1%), and views from 42,620 to 26,155 (-38.6%).
- Search Console domain property `vijeron.com`, accessed with an account that has property access: the latest 28-day comparison available on 2026-11-07 showed 47 Google Search clicks versus 512 previously (-90.8%), approximately 9.47K versus 10.8K impressions, CTR 0.5% versus 4.8%, and average position 33.4 versus 15.3.
- The most affected URLs included `/en/about` (0 versus 169 clicks), `/id/organ/brain` (0 versus 134), `/en` (0 versus 114), and `/en/organ/brain` (0 versus 26). Each had zero impressions in the newer period in that comparison.
- URL Inspection marked `/en`, `/en/about`, and `/id/organ/brain` as **Crawled - currently not indexed**. A live test of `/en` on 2026-11-07 reported **URL is available to Google** and **Page can be indexed**.
- The Anatomy sitemap was **Success**, last read 2026-10-30, with 306 discovered URLs. The domain property showed **No issues detected** for Manual actions and Security issues.
- Direct live HTTP checks of `/en` and `/en/about` returned 200, a self-referential canonical, and `index, follow`. `robots.txt` allowed crawling. These checks do not establish that every URL is healthy.
- The sole URL in the domain property's `Blocked by robots.txt` report was `https://r.mail.vijeron.com/`, not an Anatomy content page. This report was last updated 2026-10-23.

## Provenance risk requiring resolution

The local Git history includes upstream commit `8c0e6f3` authored by `thebuggeddev`, followed by Vijeron's own changes starting at `1517021`. The current project retains upstream GLB models and organ illustrations. The upstream repository [thebuggeddev/anatomy](https://github.com/thebuggeddev/anatomy) does not display a license file; [issue #23](https://github.com/thebuggeddev/anatomy/issues/23) explicitly asks for commercial reuse permission and asset provenance. No written permission was found in this checkout. GitHub explains that a public repository without a license does not itself grant derivative or distribution rights: [Licensing a repository](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository).

This is a provenance and monetization risk, **not a proven reason for Google's indexing decision**. Do not represent a request to index, a sitemap resubmission, or extra ads as a cure for it.

## Next actions

1. Establish written rights covering the code, GLB models, illustrations, brand, and commercial use; otherwise replace them with original or clearly licensed alternatives before expanding monetization.
2. After rights are settled, distinguish the Vijeron learning resource from upstream with original medical content, transparent authorship/editorial review, and substantive independent features. Review translated pages for language-specific value rather than publishing nearly identical shells at scale.
3. Compare GSC indexing and clicks for Anatomy weekly. Inspect representative pages after substantive improvements. Request indexing selectively for improved priority URLs; indexing is not guaranteed.
4. Keep GA4 hostname-level and GSC domain-level comparisons separate. The GA4 linked Search Console report is filtered to one web stream and its totals can differ from the GSC domain property.
