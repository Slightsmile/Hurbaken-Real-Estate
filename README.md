# Huurbaken — Premium Real Estate Investment Website

A production-quality, bilingual (Dutch/English) marketing and lead-generation
website for **Huurbaken**, a fictional German real estate investment company
that purchases rented residential property directly from owners.

Built with Next.js (App Router), TypeScript, Tailwind CSS v4, next-intl,
React Hook Form + Zod, Radix UI primitives and Framer Motion.

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Configure the environment (see "Environment variables" below)
cp .env.example .env.local

# 3. Start the development server
npm run dev

# 4. Production build & serve
npm run build
npm start
```

The site is available at `http://localhost:3000`. The default locale is
**Dutch** (`/nl`); English is served under `/en`. Visiting `/` redirects to
the visitor's preferred locale and falls back to Dutch.

---

## Environment Variables

| Variable                    | Scope    | Purpose                                                                 |
| --------------------------- | -------- | ----------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`      | public   | Base URL used for canonicals, hreflang, sitemap, Open Graph.            |
| `NEXT_PUBLIC_CONTACT_EMAIL` | public   | Contact address shown on the contact page. Leave empty to hide the panel. |
| `RESEND_API_KEY`            | server   | [Resend](https://resend.com) API key for inquiry email delivery.        |
| `INQUIRY_EMAIL_TO`          | server   | Mailbox (or comma-separated list) that receives inquiries.              |
| `INQUIRY_EMAIL_FROM`        | server   | Verified "from" address (defaults to Resend's onboarding sender).       |

### Email delivery and the development fallback

Property inquiries and contact messages are delivered by email through
Resend (`src/lib/email.ts`, called from the server actions in `src/actions/`).

- **Email configured** (`RESEND_API_KEY` + `INQUIRY_EMAIL_TO` set):
  submissions are delivered by email.
- **Not configured, development** (`npm run dev`): submissions are logged to
  the server console and the form reports success, so the flow stays testable.
- **Not configured, production**: submissions are **rejected** with a clear
  error message rather than silently discarded. Configure both values before
  launch.

No inquiry is ever silently dropped.

---

## Scripts

| Command           | Description                                   |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Development server (Turbopack).               |
| `npm run build`   | Production build (all pages prerender statically). |
| `npm start`       | Serve the production build.                   |
| `npm run lint`    | ESLint.                                       |

---

## Project Structure

```
src/
  actions/          Server actions: inquiry + contact submission backend
  app/
    [locale]/       Localized pages (nl default, en alternative)
      how-it-works/ properties/ about/ faq/ contact/
      sell-your-property/ privacy/ imprint/
    robots.ts, sitemap.ts, icon.svg
  components/
    brand/          Logo (mark + wordmark)
    forms/          Multi-step inquiry wizard, contact forms, field helpers
    layout/         Header, Footer, LanguageSwitcher, PageContainer, …
    sections/       Hero, ProcessTimeline, CTASection, FAQAccordion, …
    seo/            JSON-LD (Organization, breadcrumbs)
    ui/             Accessible primitives (Radix-based, shadcn-style)
  i18n/             next-intl routing, navigation, request config
  lib/              SEO helpers, image registry, rate limiting, email client
  messages/         nl.json, en.json — complete UI translations
  schemas/          Shared Zod schemas (client + server validation)
  proxy.ts          Locale negotiation and routing (Next.js proxy)
public/
  logos/            SVG logo assets (icon, mono, inverted, horizontal)
  favicon.svg
```

---

## Internationalization

- `next-intl` with `localePrefix: "always"` — every route is prefixed
  (`/nl/…`, `/en/…`), Dutch is the default.
- All visible UI — navigation, copy, forms, **validation errors**,
  FAQ content, metadata and legal pages — is translated in
  `src/messages/{nl,en}.json`.
- The language switcher (header, mobile menu, footer) preserves the current
  page and persists the choice in the `NEXT_LOCALE` cookie.
- Correct `lang` attributes and hreflang alternates (`nl`, `en`,
  `x-default`) are rendered on every page.

---

## Lead Capture Backend

Submission flows run through server actions (`src/actions/inquiry.ts`,
`src/actions/contact.ts`) with a shared Zod schema (`src/schemas/inquiry.ts`):

- Full server-side validation and sanitization (trim, bounded lengths,
  allow-listed enums, e-mail/phone formats).
- **Spam protection**: hidden honeypot field + minimum fill-time check.
- **Rate limiting**: 5 submissions per IP per hour (in-memory, per instance;
  swap in a shared store such as Upstash Redis for multi-instance setups).
- **Duplicate protection**: identical inquiries within 15 minutes are
  recognized and rejected with a friendly message.
- Submission is only reported as successful when the backend actually
  accepted it; errors surface with recovery guidance.

---

## Brand System

The visual language is modelled on editorial, award-winning real estate
sites: **navy + cream**, an oversized serif display face, a floating island
navigation and generous cinematic spacing.

| Token      | Value     | Usage                                    |
| ---------- | --------- | ---------------------------------------- |
| Navy       | `#0F1A2B` | Primary brand color, buttons, headings   |
| Navy Deep  | `#0A1421` | Hero ground, deep surfaces               |
| Navy Soft  | `#1B2C46` | Hover states                             |
| Cream      | `#F4F0E6` | Alternate section ground, text on navy   |
| Cream Soft | `#FAF7F0` | Page background                          |
| Sand       | `#E7E0D2` | Soft section grounds                     |
| Sand Deep  | `#DCD4C4` | Borders on sand, progress track          |
| Gold       | `#C7A77A` | Accents: eyebrows, rules, step numerals  |
| Slate      | `#6E6A61` | Secondary text                           |
| Clay       | `#B4533A` | Validation errors                        |

Legacy semantic aliases (`forest`, `ivory`, `paper`, `hairline`, `fog`) map
onto the same palette so older components stay coherent.

**Typography**

- Display / headings / hero numerals — *Instrument Sans* (`--font-display`),
  tight tracking (`-0.035em`) for the editorial oversized look.
- Wordmark & pull-quotes — *DM Serif Display* (`--font-serif`).
- Body / UI — *Inter*.

All three are loaded via `next/font/google` with `display: swap`.

**Signature patterns**

- **Floating island navigation** — a detached pill that is translucent over
  the dark homepage hero and turns solid cream on every interior page or
  once the page is scrolled.
- **Cinematic hero** — full-bleed photography, masked line-reveal on the
  display headline, gentle scroll parallax, and a quiet bottom rail.
- **Horizontal card catalog** — snap-scrolling rail with arrow controls,
  a live `01 / 05` counter and progress dots.
- **Numbered editorial rows** — oversized step numerals and hairline rules
  instead of icon cards.
- **Giant cropped wordmark** in the footer.

**Motion** — Framer Motion reveals are defensive: if the intersection
observer never fires, a safety timer forces content visible, so nothing is
ever left hidden. `prefers-reduced-motion` disables transforms entirely.

**Logo assets** (`public/logos/`): `huurbaken-icon.svg` (standalone mark),
`-mono.svg` (single color), `-inverted.svg` (for dark backgrounds),
`huurbaken-horizontal.svg` (mark + wordmark), plus `public/favicon.svg`.
The wordmark renders in DM Serif Display; the horizontal SVG uses a serif
fallback stack when the font is unavailable.

**Photography** — royalty-free images from Unsplash, referenced through
`src/lib/images.ts` with the site's Next.js image configuration.

---

## Legal Placeholders

`/privacy` and `/imprint` are structured templates with clearly marked
`[square-bracket]` placeholders for company data. Huurbaken is a fictional
brand — no real company details are invented anywhere, and both pages state
that legal review is required before real-world use.

---

## Deployment (Vercel)

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in Vercel — the Next.js defaults apply as-is.
3. Set the environment variables from the table above
   (`NEXT_PUBLIC_SITE_URL` should be your production domain).
4. Deploy. All pages prerender statically; the proxy handles locale routing.

Any Node.js host (Docker, Fly.io, Railway) works too — run `npm run build`
followed by `npm start`.

---

## Notes for Future Work

- Rate limiting and duplicate detection are in-memory; use a shared store
  (Redis) when running multiple instances.
- The inquiry endpoint stores nothing by design; wire a database only if
  privacy requirements (retention, GDPR basis) are addressed first.
- The `global-not-found` experimental flag is intentionally unused; the
  localized catch-all under `src/app/[locale]/[...rest]` handles 404s.
