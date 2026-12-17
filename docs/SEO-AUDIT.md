# Cloute Technologies Pvt Ltd: SEO and AI search audit

Audited 17 December 2026: source code, a local production build (all 29 sitemap pages), the live site at www.cloute.co.in and public web search. No ranking position, on Google or in any AI assistant, can be guaranteed.

## Fix these first

1. **Unverified claims on the About page.** `content/about.json` says the company holds ISO 27001 certification and was named a "Gartner Cool Vendor in Cybersecurity". Web search already repeats both. Show the certificate and the Gartner report, or remove the sentence. A false claim is a legal and trust risk.
2. **New work is not live.** The fixes from this week (canonical on www, image alt text, empty tags, title length, sitemap and robots on www) are uncommitted.
3. **Google's AI features setting.** Google now requires the site to be included in "Search generative AI features" in Search Console to appear in AI Overviews and AI Mode ([Google's guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)). Check it under Search Console settings.

## 1. Architecture

| Item | Current |
|---|---|
| Framework | Next.js App Router, TypeScript, Tailwind CSS 4; pages prerendered |
| Hosting | Vercel, deploys on push to `sakthi_dev`. Two Vercel projects are connected to the repository |
| Content | JSON files in `content/` |
| Pages | 14 main pages and 15 blog posts |
| SEO code | `app/layout.tsx`, `lib/seo.ts`, `app/sitemap.ts`, `app/robots.ts`, redirects in `next.config.ts` |

## 2. Audit summary

"Local" means fixed in the code on this computer, not yet deployed.

| Area | Current status | Required fix | Implementation |
|---|---|---|---|
| Crawling and links | All 29 pages return 200; 29 internal links checked, none broken; unknown URLs return 404 | None | Done |
| Sitemap and robots | Present; live versions still point to the non-www host | Use www | Local |
| Canonical URLs | Live canonical points to a URL that redirects | Use www | Local |
| Titles and descriptions | All unique. Blog titles were up to 117 characters, descriptions up to 256 | Shorten | Local for blog descriptions. Some blog titles stay long (the headline itself) |
| Other descriptions | `/products` 172, `/digital-marketing-services` 185, `/technology` 194 characters | Shorten to about 155 | Pending |
| Brand name | "Cloute Technologies" appears about 190 times; the full name about 18 | Full name in page titles, footer, About, Contact and structured data. Short form is fine in running text | Home page done locally |
| Headings and social tags | One H1 per page; Open Graph and Twitter cards on all | None | Done |
| Image alt text | Home page fixed (81 missing before). Service and blog pages still have 1 to 28 images each without alt text | Add alt text where the image carries meaning | Partly local |
| Structured data | Organization, WebSite, Service, BlogPosting, BreadcrumbList, FAQPage | Add ProfessionalService (local business) after facts are confirmed | Pending |
| FAQ markup | Valid, but Google stopped showing FAQ rich results in 2026 | Keep the visible FAQs; expect no FAQ snippet | No change |
| Local SEO | Address on site; no page targets "HSR Layout" or "hardware and software in Bangalore". Titles mostly say "in India" | One strong Bangalore/HSR page; Bangalore in relevant titles | Pending |
| Performance | Live home page is about 97 KB compressed. PageSpeed score not measured (API daily quota exhausted) | Run pagespeed.web.dev; check mobile | Pending |
| Repository weight | `public/videos/6804114-uhd_4096_2160_25fps.mp4` is 79 MB and no page references it | Remove after confirmation | Pending |

## 3. Indexing status

Web search finds the home page at `https://www.cloute.co.in/` with the new name. It also still lists old addresses (`http://`, non-www, trailing slashes, `/it-hardware/`), which already redirect or should drop out over time. This search is not Google's own index report. Only Search Console can confirm what is indexed.

## 4. AI search readiness

| Check | Result |
|---|---|
| Requests with OAI-SearchBot, GPTBot, ChatGPT-User, PerplexityBot, Googlebot and Bingbot user agents | All returned 200 (user agent test only, not from their IP addresses) |
| robots.txt | Allows all of them |
| Content in HTML without JavaScript | Yes |
| llms.txt | Not present and not needed: Google says it ignores it |
| Third-party mentions | Thin: IndiaMART, GoodFirms, LinkedIn and social pages |

ChatGPT search depends on OAI-SearchBot access ([OpenAI's crawler list](https://developers.openai.com/api/docs/bots)). Assistants that answer "best company in Bangalore" lean on independent sources, so reviews, directory listings and citations matter as much as the site.

## 5. Competitors

Based on a limited search from outside India. It does not measure keyword rankings or backlinks; that needs a tool such as Ahrefs or Semrush, or Search Console data.

| Site | What it does | Gap you can use |
|---|---|---|
| [Sumeru IT Solutions](https://sumeruit.com/) (Rajajinagar) | Hardware sales, AMC, networking, CCTV; brand logos | No separate service pages, no case studies, counters show "0+" |
| [Network Techlab](https://www.netlabindia.com/bangalore/) (Mumbai) | Bangalore city page, separate service pages, client logos, case study links | No Bangalore office named |
| [Techberry, ASUS store](https://shopnearme.asus.com/in/bengaluru/hsr-layout/asus-exclusive-store-techberry-it-solution-in-hsr-layout-bengaluru--7ib0qW/reviews) (HSR Layout) | Retail hardware with many reviews | No software or IT services seen |

Opportunity: a real HSR Layout office that supplies hardware and builds software, shown with genuine case studies and more reviews.

## 6. Listings and Google Business Profile

The profile itself was not audited: it needs owner access. Found elsewhere:

- [IndiaMART](https://m.indiamart.com/cloutetechnologieskarnataka/): name "Cloute Technologies Private Limited", no street address or website, a single 3.0 rating, and product codes (HSN) for garments and printed catalogues. Correct these.
- Search results show a second phone number, +91 88709 55509, from an older contact page. The site now shows +91 99521 10515. Confirm which is right and use one everywhere.

In the Business Profile: one listing only; exact name; primary category that matches the main business (for example "Computer support and services" or "Software company"); HSR Layout address; website `https://www.cloute.co.in/`; services listed; real photos; ask real customers for reviews without incentives; answer every review.

## 7. Plan

| Stage | Work | Needs from the company |
|---|---|---|
| 1 | Deploy the local fixes | Approval to push |
| 2 | Correct or remove the certification and award claims | Proof or approval |
| 3 | Full company name in titles and footer; remaining descriptions and alt text | Nothing |
| 4 | ProfessionalService structured data; Bangalore/HSR Layout page | Opening hours, exact map location, correct phone |
| 5 | Case studies and service content | 2 or 3 real projects with client permission |
| 6 | Search Console, Bing Webmaster Tools, Business Profile, listings | Owner logins |

### After deploying

1. Search Console: verify the domain, submit `https://www.cloute.co.in/sitemap.xml`, inspect the home and service pages and request indexing, and check the generative AI setting.
2. Bing Webmaster Tools: import from Search Console and submit the same sitemap. ChatGPT and Copilot can draw on Bing's index.
3. Monthly: review indexing errors and the search queries report.

## 8. Changes made in this stage

**`app/(site)/blogs/[slug]/page.tsx`**

- Problem: blog titles ran to 117 characters and descriptions to 256, so search results cut them off.
- Change: descriptions are trimmed to 155 characters at a word boundary, and the company name is added to a title only when the whole title fits in 65 characters.

```tsx
/** Search results cut snippets at about 155 characters; end on a whole word. */
const snippet = (text: string) => (text.length <= 155 ? text : `${text.slice(0, 154).replace(/\s+\S*$/, "")}…`);
/** The brand is added only when the whole title still fits in a search result. */
const pageTitle = (title: string) => (`${title} | ${SITE_NAME}`.length <= 65 ? `${title} | ${SITE_NAME}` : title);
// in generateMetadata
title: pageTitle(post.title),
description: snippet(post.excerpt),
```

- Test: `npm run build && npm run start`, open any blog post and view the source.
- Expected: description 155 characters or fewer. Verified on all 15 posts.
