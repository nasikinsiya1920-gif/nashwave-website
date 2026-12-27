# CLAUDE.md

Marketing site for Nashwave (nashwavetech.com, hosted on Cloudflare Workers) — branding, social media, websites and custom web apps. Tagline: "Turn the Tide. Move the Business."

## Stack
- Next.js 16 App Router, TypeScript, Tailwind CSS v4 (`@tailwindcss/postcss`).
- Built and served by **vinext** (Vite-based reimplementation of the Next.js API) on **Cloudflare Workers**, deployed from GitHub with Workers Builds. `next build` / `next dev` are not used: use `npm run dev`, `npm run build`, `npm run preview`.
- Worker config: `wrangler.jsonc` (Worker name `nashwave`, `ASSETS` + `IMAGES` bindings, `keep_vars: true`); Vite config: `vite.config.ts`. The build writes `dist/server/wrangler.json`, which `wrangler deploy` uses.
- Server code reads Cloudflare variables/secrets with `import { env } from "cloudflare:workers"` (typed in `src/cloudflare-env.d.ts`), not `process.env`. Local values go in `.dev.vars` (git-ignored; template in `.dev.vars.example`).
- Fonts via `next/font/google`: DM Sans (body, `--font-dm-sans`) and Sora 800 (`--font-sora`).
- `Header` and `Footer` live in `src/app/layout.tsx` and wrap every page.

## Pages (`src/app/`)
| Route | File | Built from |
|---|---|---|
| `/` | `page.tsx` | MorphLogo, Hero, Tagline, FeatureVideo (brand video), About, ServiceStack, Audience, WorkCarousel, CleverCut, WhyUs (3), Contact, StarterPlans, FeatureVideo (film), FinalCta |
| `/about` | `about/page.tsx` | About (asPage), Audience, WhyUs (all 6), FinalCta |
| `/services` | `services/page.tsx` | ServiceStack (asPage), Audience, FinalCta |
| `/services/[slug]` | `services/[slug]/page.tsx` | ServiceHero (statement + CTA), ServiceShowcase (end-to-end picture), ServiceIncludes, WorkCarousel (that service's projects, `workFor(slug)`), WhyUs (3), Services (others), FinalCta. Copy per slug in `servicePages` |
| `/products` | `products/page.tsx` | Products (intro + one section per `productCategories` entry), FinalCta. `/work` 308-redirects here (`next.config.ts`) |
| `/contact` | `contact/page.tsx` | Contact (asPage) via ContactFromParams in `<Suspense>` (reads `?service=<slug>`) |
| `/privacy`, `/terms` | `privacy/`, `terms/` | LegalPage — **draft text, needs legal review**. `[TODO: …]` paragraphs (and sections left empty), and an empty effective date / review note, are hidden |
| `/api/contact` | `api/contact/route.ts` | POST handler: validates the contact form and emails it via Resend |
| `/video/[file]` | `video/[file]/route.ts` | Serves `public/assets/video/*` with byte ranges (206). Workers static assets ignore Range and Safari won't play video without it — always link videos as `/video/<file>`, never `/assets/video/...` |
| 404 | `not-found.tsx` | Unknown URLs and unknown service slugs (`dynamicParams = false`) |

## Conventions
- **Voice:** Nashwave is a *digital growth partner* for founders and business owners (small industrialists, shop owners, women founders, coaches/speakers, startup founders). Write direct, concrete copy around the four services (Logo & Branding, Social Media, Website Building, Custom Web Apps & More) — no abstract metaphors.
- **All copy lives in `src/lib/content.ts`** — page and component files never contain text. Section copy is in `*Section` objects, page SEO in `pageMeta`, small UI strings in `ui`.
- Routes come from `routes` / `navLinks` / `footerNav` in content.ts. Use `next/link` for internal links; never `href="#"`.
- Section components take props (`asPage`, `count`, `items`, `ctaHref`, …) so the homepage and inner pages render the same components. `asPage` makes the section's heading an `h1` and adds `PAGE_TOP` padding to clear the fixed header.
- The main call to action everywhere is "Enquire now" (`ui.enquire`, header: `#contact` on the homepage, `/contact` elsewhere). Homepage CTAs scroll to `#contact`; on every other page CTAs go to `/contact` (service pages use `/contact?service=<slug>`).
- The scroll-morph logo (`MorphLogo`) is only rendered on the homepage. Other pages get a static white logo inside `Header`. While large it plays the looping logo video (transparent `nashwave-logo-alpha.webm` with no blending in most browsers; Safari, which can't show alpha WebM, gets the screen-blended `nashwave-logo-dark.mp4`) and cross-fades to the SVG wordmark as it docks (the video only loops while the logo is big; once docking starts it holds the finished word, `FULL_LOGO_FROM`, so the cross-fade never shows a half-drawn logo); while the mobile menu is open it snaps to its docked spot (Header fires `MENU_EVENT` from `src/lib/events.ts`) and the page can't scroll.
- Logo videos live in `public/assets/video/` (WebM + MP4 + poster each), built from the transparent master animation: `nashwave-logo-dark.*` (white/coral on pure black, shown with `mix-blend-mode: screen`) and `nashwave-logo-light.*` (plum/coral on pure white, `mix-blend-mode: multiply`). Blending instead of alpha video is deliberate: Safari can't show transparent WebM. Keep the backgrounds pure black/white if they are re-made. The homepage brand film (`featureVideo` in content.ts, shown by `FeatureVideo` near the end of the homepage) is `nashwave-film.mp4` (10.7 MB H.264/AAC): full width with a GSAP scroll zoom on desktop, 14:9 cropped on phones; keep any video under 25 MB (Cloudflare per-file limit).
- Homepage tagline ("Turn the Tide…") is a compact band (`.tagline-band`) right under the hero, followed by the full-width brand film (`brandVideo` in content.ts: `nashwave-brand-film.mp4`, 16.9 MB, re-encoded from the 395 MB master; shown uncropped on phones via `fullFrame` because it has captions in the picture). The older film (`featureVideo`) is near the end of the page; both use `FeatureVideo` (`copy`/`name` props). `<main>` uses `overflow-x-clip` (never `overflow: hidden`, it breaks the sticky ServiceStack).
- Hero wave sound (`heroSound`): on by default and mild, no on/off control (client's choice). Browsers block sound until the first tap/click/key press, so it starts then; it fades and pauses as the hero scrolls away. `public/assets/audio/waves-calm.mp3` is a generated, quietly mixed stand-in (iPhones ignore `volume`); empty `src` = no sound.
- Homepage CleverCut section (`CleverCut`, copy in `clevercutSection`): star product with the vertical intro video `clevercut-intro.mp4` in a phone frame, user count and the free-trial button to optimizer.nashwavetech.com.
- The "Approach"/process section was removed everywhere (pages, header and footer menus) at the client's request.
- ScrollFx makes every new page open at its top instantly (the site-wide smooth scrolling would otherwise leave you partway down); back/forward and #anchor links keep normal behaviour.
- Scroll reveals: wrap text in `<Reveal>` (`variant="line"` for heading lines, `delay` to stagger). "Start with a conversation" uses `.btn-attention` (animated colour sweep + pulse). Every animation has a `prefers-reduced-motion` fallback — keep it that way.
- Footer: big looping light logo (`FooterLogo`) above the links. When the whole footer fits on screen, `html.footer-curtain` pins it behind `<main>`, which lifts away like a curtain (rounded bottom + shadow); on phones it scrolls normally.
- "What we do" on the homepage and /services is `ServiceStack` (copy in `serviceStack`, from the services brochure; images in `public/assets/services/*-v2.webp`, each with `imageSize` and `imageFit` cover/contain): four sticky cards, each sliding over the previous one, which keeps only its tab (number + short name) visible; covered cards shrink slightly and fade their content (JS sets `--cover`/`--depth`). Every card's sticky top is `--stack-top + i * --tab` and each reserves `(n-1-i) * --tab` margin below so all leave together. Short screens drop the secondary lists; phones under 700px tall get a plain list. The grid `Services` component is still used for "other services" on service pages.
- "Our work" carousel (`WorkCarousel`, copy in `workSection`): scroll-snap slides, big 16:10 image (1600×1000 collages in `public/assets/work/`) with small text. Each item lists its `services` slugs: the homepage shows all items, each service page only its own (`workFor`). No `image` = branded tile with handle and platforms; no `href` = no link.
- Service pages: showcase pictures (`servicePages[slug].showcase`) live in `public/assets/services/*-showcase.webp`; on phones they keep a fixed height and scroll sideways.
- Director contacts (`contacts` in content.ts) appear in Contact (via DirectContacts), Footer and FinalCta; WhatsApp links come from `whatsappLink()`.
- Empty placeholders hide themselves: social links render only when set; the showreel modal embeds `site.showreelUrl` when set; product categories with no items are hidden (including from the "Jump to" links). Sample testimonials (`placeholder: true`) are not shown at all; the client logo strip and showreel are not rendered anywhere until real content exists.
- Per-page metadata via `pageMetadata()` in `src/lib/seo.ts`. Add every new route to `src/app/sitemap.ts`.
- Use the theme tokens from `globals.css` (`plum`, `coral`, `coral-soft`, `ink`, `sand`, `sand-deep`, `deep`, `teal`) — no new hard-coded hex values.
- Bespoke styles/animations are plain CSS classes in `globals.css`. Images via `next/image`; SVGs use `unoptimized`.
- Client components (`"use client"`) only where there is state, pointer/scroll logic or URL params: Header, MorphLogo, Hero, CleverCut, Showreel, Testimonials, Contact, ContactFromParams, Reveal, FooterLogo, FeatureVideo, WorkCarousel, ServiceStack, Analytics, ScrollFx.
- `ScrollFx` (in the layout) is the one scroll listener for: the top progress bar, `[data-parallax]` background layers (`.parallax-layer`), `[data-scroll-words]` word-by-word highlight (`ScrollWords`), and `html.footer-in` for the footer reveal.
- Analytics: Google Tag Manager container `site.gtmId` (content.ts), loaded after hydration by `Analytics` in the layout (plus the `<noscript>` iframe). GA4 is configured inside GTM, not in code. Custom events go through `track()` in `src/lib/analytics.ts` (dataLayer push): `generate_lead` (contact form sent), `contact_click` (tel/mailto/WhatsApp links, method param), `video_sound_on`. Each needs a Custom Event trigger + GA4 Event tag in GTM. Empty `gtmId` = no tracking.
- Enquiry form (client's choice: name, phone number and business details only) POSTs `FormData` to `/api/contact`, which sends it with Resend using `RESEND_API_KEY` (secret), `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL`. Fields: name, phone, business (required), service (hidden, optional: set from `/contact?service=<slug>`), bot-field honeypot. Keep them in sync between `Contact.tsx` and the route.
- Homepage "Starter plans" (`StarterPlans`, copy in `starterPlans`): four price cards (₹, `from` = starting price) with "Enquire now" buttons and the "*subject to scope" note, above the film at the end.
- Always run `npm run typecheck`, `npm run build`, and `npm run check:links` (against `npm run preview`) before pushing.
- GitHub Actions (`.github/workflows/ci.yml`) runs the same checks on every PR and push to `main`; Cloudflare Workers Builds handles deploys. Keep the workflow in sync if scripts change.
