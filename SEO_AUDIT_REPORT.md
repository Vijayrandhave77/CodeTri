# Comprehensive SEO Audit Report — Kodetri Technologies (`kodetri.com`)

**Audit Date:** December 26, 2026  
**Target Codebase:** `d:\CodeTriTechnologies\kodetri` (Next.js 16 App Router)  
**Skills Installed & Applied:** (copied from `D:\CodeTriTechnologies\Projects\E-commerce\weddinginvitation\.agents\skills\` to [`.agents/skills/`](file:///d:/CodeTriTechnologies/kodetri/.agents/skills))
1. **`seo-audit`** — Scope Gate, Priority Framework, SEO Health Index (weighted 0–100), Mandatory Findings Classification, Prioritized Action Plan
2. **`seo-fundamentals`** — E-E-A-T, Core Web Vitals, Technical & Content SEO Principles, AI-content guardrails, May 2026 FAQ rich-result retirement note
3. **`schema-markup`** — Phase 0 Schema Eligibility & Impact Index (0–100), rich-result eligibility check, validation checklist
4. **`programmatic-seo`** — Phase 0 Programmatic SEO Feasibility Index (0–100), playbook evaluation, indexation rules & kill switch criteria

> **Automated `seo_checker.py` Result (`seo-fundamentals/scripts/seo_checker.py`):** Executed with **Python 3.12.7** (added to User `PATH` before `Microsoft\WindowsApps`). Checked **50 candidate files** (script max limit). Output:
> - `files_checked: 50`, `files_with_issues: 4` (`not-found.tsx`, `layout.tsx`, `page.tsx`, `AdminHeader.tsx`), `issues_found: 11`, `passed: false`
> - Summary: `[4] Missing meta description`, `[4] Missing Open Graph tags`, `[3] Missing <title> tag`
> - **Interpretation:** Because `seo_checker.py` is an advisory regex heuristic looking for raw HTML `<title>`, `name="description"`, and `og:` tags (and triggers whenever a file contains `<head` or `Head>`), these 4 hits are expected Next.js App Router / admin component heuristic flags—not actual missing root metadata. Deeper PowerShell AST/regex checks across all 22 routes in `app/(website)/` and `app/quotation/page.tsx` supply the verified findings below.

---

## Part 1: Scope Gate & Assumptions (`seo-audit`)

| Dimension | Confirmed / Assumed Value |
| :--- | :--- |
| **Site Type** | B2B IT Services & Custom Software Development Agency (local Indore + global clients) |
| **Primary SEO Goal** | Qualified lead generation (consultation bookings, quote requests, WhatsApp inquiries) & organic visibility |
| **Target Markets & Language** | Primary: Indore / Madhya Pradesh / India; Secondary: US, UAE, UK (`en` / `en_IN` / `en_US`) |
| **Audit Scope** | Full public website codebase (`app/(website)/**`, `app/quotation/page.tsx`, `app/layout.tsx`, `app/robots.ts`, `app/sitemap.ts`, `next.config.ts`, `middleware.ts`, `components/**`, `public/**`, `models/Blog.ts`) |
| **Device Focus** | Desktop & Mobile (mobile-first indexing readiness) |
| **Data Access** | **Codebase only.** No live Google Search Console (GSC), GA4 dashboard, CrUX field data, backlink profile, or server log access was provided. |

---

## Part 2: Executive Findings Classification (`seo-audit`)

Every identified issue is classified using the mandatory `seo-audit` schema: **Issue**, **Category**, **Evidence**, **Severity**, **Confidence**, **Why It Matters**, **Score Impact**, and **Recommendation**.

### F-01: Double-Escaped XML Entities in `sitemap.xml`
- **Issue:** `app/sitemap.ts` manually replaces `&` with `&amp;` before returning URLs to Next.js's sitemap XML serializer.
- **Category:** Crawlability & Indexation
- **Evidence:** [app/sitemap.ts](file:///d:/CodeTriTechnologies/kodetri/app/sitemap.ts#L33), [L52](file:///d:/CodeTriTechnologies/kodetri/app/sitemap.ts#L52), [L61](file:///d:/CodeTriTechnologies/kodetri/app/sitemap.ts#L61) contain ``url: `${baseUrl}${item.route}`.replace(/&/g, '&amp;')``. Affects `/logo-&-graphic-design`, `/terms-&-condition`, `/refund-&-return-policy`, and any dynamic slug containing `&`.
- **Severity:** Critical
- **Confidence:** High
- **Why It Matters:** Next.js already XML-escapes sitemap URLs; pre-escaping produces `&amp;amp;`, emitting malformed URLs that search engines cannot crawl accurately.
- **Score Impact:** −15 (Crawlability & Indexation)
- **Recommendation:** Remove `.replace(/&/g, '&amp;')` from all three mapping blocks in `app/sitemap.ts` and verify the live `/sitemap.xml` response.

### F-02: `sitemap.ts` Lacks Dynamic / Revalidation Control
- **Issue:** `app/sitemap.ts` does not export `revalidate` or `dynamic = 'force-dynamic'`.
- **Category:** Crawlability & Indexation
- **Evidence:** [app/sitemap.ts](file:///d:/CodeTriTechnologies/kodetri/app/sitemap.ts#L1-L72) queries MongoDB (`Blog`, `CaseStudy`) with no route segment config.
- **Severity:** Medium
- **Confidence:** High
- **Why It Matters:** Newly published blog posts, news items, and case studies may be omitted from `/sitemap.xml` until the next rebuild/redeploy.
- **Score Impact:** −5 (Crawlability & Indexation)
- **Recommendation:** Export `export const revalidate = 3600;` (or `force-dynamic`) in `app/sitemap.ts` so fresh content is discovered automatically.

### F-03: `/quotation` Lacks `noindex` and `/api/` Is Not Disallowed
- **Issue:** `app/quotation/page.tsx` relies solely on `robots.txt` disallow without a page-level `noindex` directive, and `/api/` is not disallowed in `robots.ts`.
- **Category:** Crawlability & Indexation
- **Evidence:** [app/robots.ts](file:///d:/CodeTriTechnologies/kodetri/app/robots.ts#L9) disallows `['/admin/', '/quotation']` only. [app/quotation/page.tsx](file:///d:/CodeTriTechnologies/kodetri/app/quotation/page.tsx#L1-L15) is a `"use client"` component exporting no `metadata`.
- **Severity:** Medium
- **Confidence:** High
- **Why It Matters:** A `robots.txt`-blocked URL can still be indexed without a snippet if linked externally; API routes consume unnecessary crawl budget.
- **Score Impact:** −5 (Crawlability & Indexation)
- **Recommendation:** Wrap the quotation UI in a Server Component exporting `robots: { index: false, follow: false }` (and remove it from `robots.txt` disallow so crawlers can read `noindex`), and add `/api/` to `disallow`.

### F-04: Three Public URL Slugs Contain Literal `&` Characters
- **Issue:** Live routes use reserved `&` delimiters in their URL paths.
- **Category:** Crawlability & Indexation
- **Evidence:** `app/(website)/logo-&-graphic-design/page.tsx`, `app/(website)/terms-&-condition/page.tsx`, `app/(website)/refund-&-return-policy/page.tsx`.
- **Severity:** Medium
- **Confidence:** High
- **Why It Matters:** `&` is a reserved query delimiter (RFC 3986) that causes encoding friction in sitemaps, analytics, social sharing, and crawlers.
- **Score Impact:** −5 (Crawlability & Indexation)
- **Recommendation:** Migrate to clean hyphenated slugs (`/logo-and-graphic-design`, `/terms-and-conditions`, `/refund-and-return-policy`) with permanent 301 redirects in `next.config.ts`.

### F-05: Oversized Image Assets & Spaces in Filenames in `public/`
- **Issue:** 28 assets in `public/` exceed 300 KB, including three images over 7 MB each, and two filenames contain spaces.
- **Category:** Technical Foundations
- **Evidence:**
  - `public/img/media-journalism-global-daily-news-content-concept.webp` (**8,161 KB**)
  - `public/img/teamwork-making-online-blog.webp` (**7,988 KB**)
  - `public/img/blogging-gone-viral-camera-concept.webp` (**7,270 KB**)
  - `public/images/about/about1.webp` (**4,608 KB**), `about2.webp` (**3,310 KB**), `about3.webp` (**2,042 KB**), `about4.webp` (**1,023 KB**)
  - `public/images/about/aboutus2.png` (**1,987 KB**), `public/images/about/about us.png` (**1,787 KB**, space in name)
  - `public/img/external/service-pexels.webp` (**1,254 KB**), `public/img/about us.webp` (space in name)
- **Severity:** High
- **Confidence:** High
- **Why It Matters:** Multi-megabyte source images inflate repo/deploy size, slow first-time image optimization, risk poor LCP on mobile, and spaces produce `%20`-encoded URLs.
- **Score Impact:** −10 (Technical Foundations)
- **Recommendation:** Compress and resize hero/about images to ≤ 1920px width and < 150–250 KB (cards/avatars < 60–100 KB), and rename files containing spaces to hyphenated names.

### F-06: `CommonBanner` Renders Hero Banners via CSS `backgroundImage`
- **Issue:** The shared inner-page banner component loads above-the-fold banner images using inline CSS `backgroundImage`.
- **Category:** Technical Foundations
- **Evidence:** [components/about-us/CommonBanner.tsx](file:///d:/CodeTriTechnologies/kodetri/components/about-us/CommonBanner.tsx#L28-L33) uses `style={{ backgroundImage: \`url(${imageUrl})\` }}`.
- **Severity:** High
- **Confidence:** High
- **Why It Matters:** CSS background images bypass Next.js AVIF/WebP optimization, responsive `srcset`, and `priority` preloading, degrading LCP on inner pages.
- **Score Impact:** −10 (Technical Foundations)
- **Recommendation:** Replace the CSS background div with `<Image src={imageUrl} alt="" fill priority sizes="100vw" aria-hidden="true" className="object-cover" />`.

### F-07: Heavy Decorative Animations in `HeroSection`
- **Issue:** Above-the-fold hero uses multiple simultaneous CSS blur layers and infinite animations (`animate-ping`, `animate-bounce`, `animate-spin`, `animate-pulse`).
- **Category:** Technical Foundations
- **Evidence:** [components/HeroSection.tsx](file:///d:/CodeTriTechnologies/kodetri/components/HeroSection.tsx#L13-L141).
- **Severity:** Low
- **Confidence:** Medium
- **Why It Matters:** Continuous compositor animations plus large `blur-[140px]` layers can raise GPU/CPU cost on low-end Android devices (affecting responsiveness / INP).
- **Score Impact:** −2 (Technical Foundations)
- **Recommendation:** Respect `prefers-reduced-motion` and keep simultaneous infinite hero animations minimal; verify lab/field INP with PageSpeed Insights.

### F-08: Duplicate `BreadcrumbList` Schema on Dynamic Detail Pages
- **Issue:** Blog, news, and case-study detail pages emit two separate `BreadcrumbList` JSON-LD blocks.
- **Category:** Technical Foundations
- **Evidence:** [components/Common/Breadcrumbs.tsx](file:///d:/CodeTriTechnologies/kodetri/components/Common/Breadcrumbs.tsx#L21-L52) injects `BreadcrumbList` on all inner routes, while [blog/[slug]/page.tsx](file:///d:/CodeTriTechnologies/kodetri/app/(website)/blog/[slug]/page.tsx#L160-L185), `news/[slug]/page.tsx`, and [case-studies/[slug]/page.tsx](file:///d:/CodeTriTechnologies/kodetri/app/(website)/case-studies/[slug]/page.tsx#L159-L184) inject a second `BreadcrumbList`.
- **Severity:** Medium
- **Confidence:** High
- **Why It Matters:** Emitting two conflicting `BreadcrumbList` entities (one slug-formatted, one title-formatted) creates schema ambiguity and unnecessary markup noise.
- **Score Impact:** −5 (Technical Foundations)
- **Recommendation:** Suppress `BreadcrumbList` JSON-LD in `Breadcrumbs.tsx` on detail routes that supply their own authoritative title-based schema.

### F-09: `middleware.ts` Auth Path Mismatch (Hygiene Note)
- **Issue:** `middleware.ts` allows `/admin/register` while the actual route is `/admin/register-kodetritechnologies`.
- **Category:** Technical Foundations
- **Evidence:** [middleware.ts](file:///d:/CodeTriTechnologies/kodetri/middleware.ts#L9) vs `app/admin/(auth)/register-kodetritechnologies/page.tsx`.
- **Severity:** Low
- **Confidence:** High
- **Why It Matters:** Non-SEO directly, but causes unexpected redirect behavior if unauthenticated registration is accessed.
- **Score Impact:** −1 (Technical Foundations)
- **Recommendation:** Align the allowlist path in `middleware.ts` with the intended auth route (or verify registration should remain gated).

### F-10: Doubled `| Kodetri Technologies` Suffix in `<title>` Tags
- **Issue:** Most child pages manually append `| Kodetri Technologies` even though the root layout already defines `template: "%s | Kodetri Technologies"`.
- **Category:** On-Page Optimization
- **Evidence:** [app/layout.tsx](file:///d:/CodeTriTechnologies/kodetri/app/layout.tsx#L16-L19) defines the template. Only `page.tsx` and `about/page.tsx` use `title: { absolute: ... }`. Resulting titles include:
  - `blog/page.tsx`: `Engineering Blog & Tech Insights | Kodetri Technologies Indore, India | Kodetri Technologies` (**92 chars**)
  - `case-studies/page.tsx`: `Client Case Studies & Success Stories | Kodetri Technologies Indore, India | Kodetri Technologies` (**97 chars**)
  - `portfolio/page.tsx`: `Our Portfolio | Web & Custom Software Projects | Kodetri Technologies Indore | Kodetri Technologies` (**99 chars**)
  - `website-development-company-in-indore/page.tsx`: `Top Website Development Company in Indore | Web Design - Kodetri | Kodetri Technologies` (**87 chars**)
  - `dynamic-website`, `static-website`, `mobile-app`, `wordpress-development`, `services`, `faqs`, `blog/[slug]`, `case-studies/[slug]` all double the brand suffix.
- **Severity:** High
- **Confidence:** High
- **Why It Matters:** Titles exceed Google's ~55–60 char display limit, repeat the brand name unnaturally, truncate keywords, and reduce SERP CTR.
- **Score Impact:** −10 (On-Page Optimization)
- **Recommendation:** Strip redundant `| Kodetri Technologies...` suffixes from child page titles so the root template appends branding exactly once, keeping final titles ≤ 60 chars.

### F-11: Keyword Cannibalization Between `/` and `/website-development-company-in-indore`
- **Issue:** The homepage and the dedicated Indore landing page both target the exact same primary keyword (`"Website Development Company in Indore"`).
- **Category:** On-Page Optimization
- **Evidence:** [app/(website)/page.tsx](file:///d:/CodeTriTechnologies/kodetri/app/(website)/page.tsx#L19) + [HeroSection.tsx](file:///d:/CodeTriTechnologies/kodetri/components/HeroSection.tsx#L36-L42) vs [website-development-company-in-indore/page.tsx](file:///d:/CodeTriTechnologies/kodetri/app/(website)/website-development-company-in-indore/page.tsx#L21).
- **Severity:** High
- **Confidence:** High
- **Why It Matters:** Competing internal pages split ranking signals and link equity, making it harder for either URL to consistently win the target local query.
- **Score Impact:** −10 (On-Page Optimization)
- **Recommendation:** Differentiate intent: position `/` as the broad brand & full-cycle IT/software development hub, and let `/website-development-company-in-indore` own the exact local Indore query.

### F-12: Missing `openGraph` (5 Pages) and `twitter` (12 Pages) Metadata
- **Issue:** Key commercial landing pages omit page-level `openGraph` and/or `twitter` metadata.
- **Category:** On-Page Optimization
- **Evidence:**
  - **Missing `openGraph`:** `dynamic-website`, `mobile-app`, `services`, `static-website`, `wordpress-development`.
  - **Missing `twitter`:** `/`, `website-development-company-in-indore`, `services`, `dynamic-website`, `static-website`, `mobile-app`, `wordpress-development`, `logo-&-graphic-design`, `faqs`, `partner`.
- **Severity:** Medium
- **Confidence:** High
- **Why It Matters:** Omitted social tags fall back to the homepage's `openGraph.url` and title, producing inaccurate previews when service pages are shared.
- **Score Impact:** −5 (On-Page Optimization)
- **Recommendation:** Add unique `openGraph` (with exact page `url`) and `twitter` metadata to every public page.

### F-13: Meta Descriptions Exceed 160 Characters on 6 Pages
- **Issue:** Six pages have meta descriptions longer than 160 characters.
- **Category:** On-Page Optimization
- **Evidence:** `website-development-company-in-indore` (215 chars), `portfolio` (199 chars), `contact` (194 chars), `case-studies` (181 chars), `privacy-policy` (171 chars), `services` (171 chars).
- **Severity:** Medium
- **Confidence:** High
- **Why It Matters:** Overly long descriptions are truncated mid-sentence on desktop and mobile SERPs, weakening click relevance.
- **Score Impact:** −5 (On-Page Optimization)
- **Recommendation:** Edit all six meta descriptions to 140–158 characters with a clear value proposition and call to action.

### F-14: Suboptimal Default Open Graph Image
- **Issue:** Site-wide social tags use `/sublogo.webp` (800×600 logo) rather than a 1200×630 raster banner.
- **Category:** On-Page Optimization
- **Evidence:** [app/layout.tsx](file:///d:/CodeTriTechnologies/kodetri/app/layout.tsx#L41-L55).
- **Severity:** Low
- **Confidence:** High
- **Why It Matters:** Logos crop awkwardly in 1.91:1 social cards, and some legacy scrapers handle PNG/JPG more reliably than WebP.
- **Score Impact:** −3 (On-Page Optimization)
- **Recommendation:** Create and reference a dedicated `1200×630` PNG/JPG social card (`/og-image.png`).

### F-15: Generic Organization Authorship on Blog Articles
- **Issue:** Blog posts attribute authorship to `"Kodetri Technologies Engineering Team"` (`Organization`) without named authors or credentials.
- **Category:** Content Quality & E-E-A-T
- **Evidence:** [blog/[slug]/page.tsx](file:///d:/CodeTriTechnologies/kodetri/app/(website)/blog/[slug]/page.tsx#L134-L138) and E-E-A-T author box.
- **Severity:** Medium
- **Confidence:** High
- **Why It Matters:** Named authors with verifiable expertise and first-hand experience strengthen Experience and Expertise signals in competitive tech SERPs.
- **Score Impact:** −5 (Content Quality & E-E-A-T)
- **Recommendation:** Add real author names, roles, short bios, and `Person` schema (+ LinkedIn URLs) to editorial blog posts.

### F-16: Blog Schema Lacks a `status` (Draft vs. Published) Field
- **Issue:** `models/Blog.ts` filters visibility solely by `deletedAt: null` with no `draft`/`published` workflow flag.
- **Category:** Content Quality & E-E-A-T
- **Evidence:** [models/Blog.ts](file:///d:/CodeTriTechnologies/kodetri/models/Blog.ts#L1-L52) and [app/sitemap.ts](file:///d:/CodeTriTechnologies/kodetri/app/sitemap.ts#L45).
- **Severity:** Low
- **Confidence:** High
- **Why It Matters:** Work-in-progress or thin unreviewed posts saved in MongoDB could be indexed and added to the sitemap prematurely.
- **Score Impact:** −3 (Content Quality & E-E-A-T)
- **Recommendation:** Add a `status` field (`"draft" | "published"`) and filter both routes and `sitemap.ts` on `status: "published"`.

### F-17: Inconsistent Opening Hours & Vague `streetAddress` (Local NAP)
- **Issue:** Structured data contains conflicting business hours (`19:00` vs `18:30`) and uses `"Indore"` instead of a full street address.
- **Category:** Authority & Trust Signals
- **Evidence:** [app/layout.tsx](file:///d:/CodeTriTechnologies/kodetri/app/layout.tsx#L100-L150) (`opens: "09:30"`, `closes: "19:00"`, `streetAddress: "Indore"`) vs [website-development-company-in-indore/page.tsx](file:///d:/CodeTriTechnologies/kodetri/app/(website)/website-development-company-in-indore/page.tsx#L60-L79) (`closes: "18:30"`, `streetAddress: "Indore, Madhya Pradesh"`).
- **Severity:** Medium
- **Confidence:** High
- **Why It Matters:** Inconsistent Name-Address-Phone (NAP) and hours undermine local trust and Google Business Profile entity matching.
- **Score Impact:** −5 (Authority & Trust Signals)
- **Recommendation:** Standardize `openingHoursSpecification` and complete `streetAddress` across all JSON-LD blocks, Footer, and Google Business Profile.

### F-18: Missing Structured Data on Two Commercial Pages
- **Issue:** `logo-&-graphic-design` and `partner` omit page-level JSON-LD schema.
- **Category:** Authority & Trust Signals
- **Evidence:** `app/(website)/logo-&-graphic-design/page.tsx` and `app/(website)/partner/page.tsx`.
- **Severity:** Low
- **Confidence:** High
- **Why It Matters:** Minor entity clarity gap compared to sibling service pages.
- **Score Impact:** −2 (Authority & Trust Signals)
- **Recommendation:** Add minimal, accurate `Service` / `WebPage` JSON-LD matching visible content only.

---

## Part 3: SEO Health Index (`seo-audit` Weighted Rubric)

*Note: This is an internal planning rubric defined by `seo-audit`, not a search-engine metric.*

- **Overall Score:** **76 / 100**
- **Health Status:** **Good** *(code-level readiness; unresolved **Critical** finding F-01 must be fixed before relying on this band)*

| Category | Raw Score | Weight | Weighted Contribution | Primary Deductions |
| :--- | :---: | :---: | :---: | :--- |
| **Crawlability & Indexation** | 70 | 30 | 21.0 | F-01 (−15), F-02 (−5), F-03 (−5), F-04 (−5) |
| **Technical Foundations** | 72 | 25 | 18.0 | F-05 (−10), F-06 (−10), F-07 (−2), F-08 (−5), F-09 (−1) |
| **On-Page Optimization** | 67 | 20 | 13.4 | F-10 (−10), F-11 (−10), F-12 (−5), F-13 (−5), F-14 (−3) |
| **Content Quality & E-E-A-T** | 92 | 15 | 13.8 | F-15 (−5), F-16 (−3) |
| **Authority & Trust Signals** | 93 | 10 | 9.3 | F-17 (−5), F-18 (−2) *(off-page backlinks unknown)* |
| **Total** | — | **100** | **75.5 → 76** | **Directional codebase score only** |

**What Limits the Score:** Double-escaped sitemap XML (F-01), doubled `<title>` suffixes (F-10), keyword cannibalization (F-11), oversized images (F-05), and CSS banner backgrounds (F-06).

**Explicit Limitations:**
- Reflects **static codebase readiness**, not guaranteed rankings or organic traffic.
- External competition, algorithm updates, backlinks, GBP reviews, and CrUX field CWV data are **not scored / unavailable**.
- Positive baseline verified: **0 raw `<img>` tags** across `components/` and `app/(website)/` (all use `next/image`); decorative blurred backgrounds correctly use `alt=""` with `aria-hidden="true"`.

---

## Part 4: SEO Fundamentals Check (`seo-fundamentals`)

| Principle | Status in Kodetri | Key Observation |
| :--- | :---: | :--- |
| **Experience & Expertise (E-E-A-T)** | Good / Can Improve | Strong case studies with measurable outcomes; blog posts need named `Person` authors (F-15). |
| **Authoritativeness & Trustworthiness** | Good | Clear contact details, privacy/terms/refund policies, HTTPS canonicals (`www.kodetri.com`), social links. Fix NAP/hours mismatch (F-17). |
| **Core Web Vitals (LCP/INP/CLS)** | Needs Field Validation | Code risks: 8+ MB source assets (F-05), `CommonBanner` CSS background (F-06), heavy hero animations (F-07). Validate real 75th-percentile field metrics in GSC/CrUX. |
| **Technical Accessibility** | Needs Fix | Fix `sitemap.ts` escaping (F-01), add `revalidate` (F-02), clean `&` URLs (F-04), add `noindex` on `/quotation` (F-03). |
| **Content SEO** | Needs Fix | Fix doubled titles (F-10), cannibalization (F-11), and >160-char meta descriptions (F-13). |
| **FAQ Rich Results Note** | Advisory | Per `seo-fundamentals`, **FAQ rich results were retired in May 2026** (and previously limited to authoritative gov/health sites). Keep visible FAQs for UX, but do **not** expect FAQ snippets in Google SERPs from `FAQPage` JSON-LD. |
| **AI-Assisted Content Guardrail** | Advisory | Ensure blog posts and CRM-assisted content go through human technical review for original insights and accuracy before publishing. |

---

## Part 5: Schema Markup Audit (`schema-markup`)

### Phase 0: Schema Eligibility & Impact Index

| Category | Score | Max | Rationale |
| :--- | :---: | :---: | :--- |
| **Content–Schema Alignment** | 20 | 25 | Good alignment on `Organization`, `LocalBusiness`, `BlogPosting`, `Article`; minor mismatch from duplicate `BreadcrumbList` & hours. |
| **Rich Result Eligibility (Google)** | 14 | 25 | `Article`/`BlogPosting`, `BreadcrumbList`, and `LocalBusiness` are supported. `FAQPage` rich results are retired (May 2026), and `WebSite` sitelinks search box was removed (Nov 2024). |
| **Data Completeness & Accuracy** | 14 | 20 | Vague `streetAddress` (`"Indore"`), conflicting hours (`19:00` vs `18:30`), `Organization` author instead of `Person`. |
| **Technical Correctness** | 11 | 15 | Valid JSON-LD syntax, but duplicate `BreadcrumbList` on detail pages and separate `@id` for `LocalBusiness` entities. |
| **Maintenance & Sustainability** | 8 | 10 | Dynamic detail schemas pull straight from MongoDB; local business hours are duplicated across two files. |
| **Spam / Policy Risk** | 5 | 5 | Clean, honest markup—no fabricated `AggregateRating` or hidden content. |
| **Total** | **72** | **100** | **Verdict: Valid but Limited (70–84 band)** |

### Schema Strategy Summary
- **Keep & Standardize:** `Organization` + `WebSite` (single `@graph` in `app/layout.tsx`), `ProfessionalService`/`LocalBusiness` (single canonical `@id` with matching street address & hours), `BlogPosting` / `Article` (upgrade author to `Person`), `BreadcrumbList` (exactly **one** per page).
- **Add Selectively:** Minimal `Service` schema on `logo-&-graphic-design` and `partner`.
- **Do Not Rely On for Rich Results:** `FAQPage` (retired May 2026), `HowTo` (deprecated Sep 2023), `WebSite` sitelinks search box (removed Nov 2024).

### Schema Validation Checklist
- [ ] Single valid JSON-LD `BreadcrumbList` per inner page (no duplicate on blog/news/case-studies)
- [ ] Unified `openingHoursSpecification` and complete `streetAddress` matching Google Business Profile
- [ ] Single canonical `@id` (`https://www.kodetri.com/#localbusiness`) reused across pages
- [ ] Author upgraded to `Person` where real authors write articles
- [ ] Verified in Google Rich Results Test & Schema.org Validator after deployment

---

## Part 6: Programmatic SEO Evaluation (`programmatic-seo`)

Evaluating whether Kodetri should scale its successful `/website-development-company-in-indore` landing page pattern into additional templated pages (e.g., `[service]-company-in-[city]` across Madhya Pradesh / India).

### Phase 0: Programmatic SEO Feasibility Index

| Category | Score | Max | Rationale |
| :--- | :---: | :---: | :--- |
| **Search Pattern Validity** | 16 | 20 | Clear repeatable local B2B pattern (`website development company in [city]`, `mobile app development in [city]`). |
| **Unique Value per Page** | 15 | 25 | High risk if only city names are swapped; strong only when paired with real local client stories, tailored pricing, and regional FAQs. |
| **Data Availability & Quality** | 12 | 20 | Strong proprietary proof exists for Indore; external cities lack dedicated office/client datasets right now. |
| **Search Intent Alignment** | 12 | 15 | Clear local transactional intent matches landing page structure. |
| **Competitive Feasibility** | 6 | 10 | Regional MP cities (Bhopal, Ujjain, Jabalpur, Gwalior) are realistic; metro hubs (Mumbai, Delhi, Bengaluru) are heavily saturated. |
| **Operational Sustainability** | 7 | 10 | Next.js App Router + MongoDB can easily manage a small curated set without quality debt. |
| **Total** | **68** | **100** | **Verdict: Moderate Fit (65–79 band) — Proceed with Scope Limits** |

### Recommended Scope-Limited Playbook (Locations + Case Studies)
- **URL Pattern:** `/website-development-company-in-{city}` (subfolder, clean hyphenated slugs, no query parameters).
- **Scale Cap:** Start with **3–5 regional MP cities** (e.g., Bhopal, Ujjain, Dewas, Jabalpur) only where Kodetri can include **unique content blocks**: relevant industry case studies, regional client context, distinct FAQ answers, and tailored CTA copy.
- **Do NOT Do:** Mass-generate 50+ city-swapped doorway pages (high risk of thin content and index suppression).
- **Indexation Rules & Kill Switch:**
  - Index only pages with unique proof and complete intent match.
  - Halt/consolidate if GSC reports *Crawled – currently not indexed*, thin content warnings, or sustained high impressions with zero engagement.

---

## Part 7: Prioritized Action Plan (`seo-audit`)

### 1. Critical Blockers
- **Related Findings:** **F-01**
- **Actions:** Remove `.replace(/&/g, '&amp;')` in `app/sitemap.ts`.
- **Verification:** Fetch live `/sitemap.xml` and confirm zero `&amp;amp;` occurrences and valid XML parsing in GSC.

### 2. High-Impact Improvements
- **Related Findings:** **F-05, F-06, F-10, F-11, F-12, F-13**
- **Actions:**
  1. Remove doubled `| Kodetri Technologies` suffixes from child page titles (let `layout.tsx` template handle it once, ≤ 60 chars).
  2. Differentiate `/` vs `/website-development-company-in-indore` keyword targeting to stop cannibalization.
  3. Compress/resize the 28 assets > 300 KB in `public/` (especially the 7–8+ MB images) and remove filename spaces.
  4. Convert `CommonBanner.tsx` CSS `backgroundImage` to `<Image priority />`.
  5. Add missing `openGraph` (5 pages) and `twitter` (12 pages) tags, and trim the 6 meta descriptions > 160 chars.
- **Verification:** View rendered `<head>` tags and PageSpeed Insights LCP/CLS scores on `/`, `/services`, `/website-development-company-in-indore`, and a `/blog/[slug]` page.

### 3. Quick Wins
- **Related Findings:** **F-02, F-03, F-08, F-09, F-14, F-17, F-18**
- **Actions:**
  1. Add `export const revalidate = 3600;` to `app/sitemap.ts`.
  2. Add `robots: { index: false, follow: false }` to `/quotation` and disallow `/api/` in `robots.ts`.
  3. Suppress duplicate `BreadcrumbList` in `Breadcrumbs.tsx` on detail pages.
  4. Unify opening hours and add full `streetAddress` in both schemas.
  5. Add a `1200×630` PNG/JPG `/og-image.png`, add `Service`/`WebPage` schema to `logo-&-graphic-design` and `partner`, and fix `middleware.ts` auth path typo.
- **Verification:** Test URLs in Rich Results Test, social card debuggers (LinkedIn/X/WhatsApp), and check `robots.txt`.

### 4. Longer-Term Opportunities
- **Related Findings:** **F-04, F-07, F-15, F-16 + Part 6 pSEO**
- **Actions:**
  1. Migrate `&` URL slugs to hyphenated slugs with 301 redirects in `next.config.ts`.
  2. Add named `Person` author profiles/bios on blog posts and a `status: "draft" | "published"` field in `models/Blog.ts`.
  3. Trim excessive hero CSS blur/infinite animations for low-end mobile smoothness.
  4. Carefully pilot 3–5 unique regional MP landing pages (not mass doorway pages) only after P0/P1 fixes are live.
- **Verification:** Track indexed pages, impressions, CTR, and conversions in Google Search Console and GA4 over time.
