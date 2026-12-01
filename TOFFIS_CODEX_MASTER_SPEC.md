# Toffi's Catering & Services — Codex Master Build Specification

> **Purpose:** Give Codex an executable, detailed brief for building a polished, production-ready, mobile-first catering website using Next.js, TypeScript, Tailwind CSS v4, and Vercel.
>
> **Instruction to Codex:** Inspect the repository, implement the site, run checks, and report the actual results. Do not stop at a plan.

## 1. Project goals and scope

Build a premium one-page website for **Toffi's Catering & Services** in Dumaguete City, Philippines. Its primary conversion is a **Facebook Messenger catering inquiry**. The website must quickly explain the services, show compelling imagery, and make contacting the business easy, especially on mobile and from Facebook's in-app browser.

**Success criteria:**
- Elegant, distinctive design with a deep emerald/ivory palette and strong editorial typography.
- Accessible, responsive layouts at 320, 375, 390, 430, 768, 1024, and 1440px.
- Working navigation, Messenger links, directions, and optional copy-to-clipboard inquiry flow.
- No fabricated reviews, pricing, achievements, staff, package inclusions, or event photos.
- Business content editable centrally in `src/config/business.ts`.
- Passing lint, TypeScript validation, and production build; ready for Vercel.

**Not in scope for v1:** authentication, database, CMS, payments, checkout, online booking, admin dashboard, or email backend. Do not add these without explicit approval.

## 2. Technology and architecture

- Next.js latest stable version, **App Router**.
- React and TypeScript with strict type checking.
- Tailwind CSS v4 with design tokens in `src/app/globals.css`.
- `next/font/google`: **Cormorant Garamond** for display and **DM Sans** for body/UI.
- `lucide-react` for icons.
- Motion for React only if needed for subtle reveals; prefer CSS transitions for simple hover states.
- `next/image` for images, Next.js Metadata API for SEO.
- npm; deploy to Vercel with the standard Next.js preset.
- Server Components by default; Client Components only for mobile menu, lightbox, copy-to-clipboard, and other real interactions.

### Setup procedure

1. Inspect the repository and its package manager first.
2. If empty, scaffold a Next.js App Router project in the current folder with TypeScript, Tailwind, ESLint, `src/`, and `@/*` imports.
3. If already a Next.js project, extend it without destructive re-scaffolding.
4. Install only necessary dependencies.
5. Run `npm run dev` during development, and validate with `npm run lint` (or the project's documented ESLint command), `npx tsc --noEmit`, and `npm run build`.
6. Fix failures before finishing. Do not claim checks were run unless they were actually run.

### Suggested structure

```text
src/
  app/
    layout.tsx
    page.tsx
    globals.css
    sitemap.ts
    robots.ts
    icon.png                     # only if a real generated/approved icon exists
  components/
    layout/
      Header.tsx
      MobileMenu.tsx
      Footer.tsx
    sections/
      Hero.tsx
      Introduction.tsx
      Services.tsx
      About.tsx
      Occasions.tsx
      Gallery.tsx
      WhyChooseUs.tsx
      Contact.tsx
      FinalCTA.tsx
    ui/
      Button.tsx
      Container.tsx
      SectionHeading.tsx
      ServiceCard.tsx
      Reveal.tsx
      InquiryComposer.tsx
  config/
    business.ts
  lib/
    links.ts
    utils.ts
  types/
    business.ts
public/
  images/
    hero/
    services/
    gallery/
    about/
README.md
.env.example
```

Create only files needed for the actual implementation. Avoid unnecessary abstractions.

## 3. Business facts and verification boundaries

| Field | Value | Status |
|---|---|---|
| Name | Toffi's Catering & Services | Supplied |
| Category | Catering / food services | Supplied |
| Tagline | Making Every Event Extra Delicious and Memorable | Supplied |
| City | Dumaguete City, Negros Oriental, Philippines | Supplied |
| Address | 179 Tubod, Hibbard Avenue, Dumaguete City, Philippines, 6200 | Supplied; owner should verify |
| Facebook | `https://www.facebook.com/toffiscatering` | Supplied; test link |
| Messenger | `https://m.me/toffiscatering` | Proposed; verify it resolves; fallback to Facebook page |
| Phone | null | Missing: do not invent |
| Email | null | Missing: do not invent |
| WhatsApp | null | Missing: do not invent |
| Opening hours | Monday–Sunday, 8:00 AM–9:00 PM | Proposed; **unverified**, do not display as confirmed |
| Pricing/packages | Not provided | Do not invent |
| Customer reviews | Not provided | Omit testimonials |
| Actual photos | Not provided | Do not portray stock photos as Toffi's work |

**Proposed services requiring owner confirmation:** Wedding Catering; Birthday Party Catering; Corporate Events and Meetings; Government Events and Functions; Private Parties and Family Gatherings; Buffet Catering Services; Packed Meals and Food Packages; Special Occasions and Celebrations; Food Delivery and Takeout; Customized Catering Packages.

Store services with an `enabled` or `verified` flag. Until verified, use neutral service wording and do not promise specific packages or inclusions. If necessary, omit unverified offerings from the published page rather than misrepresenting them.

### Central configuration

Every editable business-specific string, image path, social link, navigation label, CTA label, section copy, service, and SEO field must be centralized in `src/config/business.ts`. CSS design tokens belong in `globals.css`. Do not duplicate business details in components.

Example shape (extend as needed):

```ts
export const business = {
  name: "Toffi's Catering & Services",
  tagline: "Making Every Event Extra Delicious and Memorable",
  location: "Dumaguete City, Negros Oriental",
  address: "179 Tubod, Hibbard Avenue, Dumaguete City, Philippines, 6200",
  facebook: "https://www.facebook.com/toffiscatering",
  messenger: "https://m.me/toffiscatering",
  phone: null as string | null,
  email: null as string | null,
  whatsapp: null as string | null,
  openingHours: {
    text: "Monday – Sunday, 8:00 AM – 9:00 PM",
    verified: false,
  },
  services: [
    {
      id: "weddings",
      title: "Wedding Catering",
      description: "Catering inquiries for wedding celebrations.",
      image: "/images/services/wedding.jpg",
      verified: false,
      enabled: true,
    },
  ],
  seo: {
    title: "Toffi's Catering & Services | Catering in Dumaguete City",
    description: "Explore catering options for celebrations and events in Dumaguete City. Contact Toffi's Catering & Services to inquire.",
  },
} as const;
```

Use proper TypeScript interfaces where `as const` would make future content edits awkward. Avoid displaying hours unless `verified === true`. Keep unverified service labels configurable so they can be disabled easily.

## 4. Creative direction

**Concept:** Modern Filipino Catering × Editorial Luxury × Warm Hospitality.

The site should feel like a carefully art-directed event and catering brand, not a fast-food ordering interface, SaaS landing page, or generic template. Use bold image compositions, refined typography, comfortable whitespace, warm and clear copy, and an unmistakable Messenger inquiry path.

### Palette

| Token | Hex | Use |
|---|---|---|
| Emerald | `#174C3C` | Primary buttons, dark sections |
| Emerald hover | `#103B2E` | Button hover |
| Ivory | `#FAF8F3` | Warm page sections |
| White | `#FFFFFF` | Main backgrounds |
| Champagne | `#C5A46D` | Restrained small accents |
| Ink | `#222522` | Main text |
| Muted | `#6B716C` | Secondary text |
| Border | `#E8E9E3` | Subtle dividers |

Check contrast ratios, especially champagne text on ivory and white text on photography. Never rely on gold alone for important text.

### Typography and layout

- Display: Cormorant Garamond; body/UI: DM Sans.
- H1: `clamp(3.5rem, 7vw, 6.5rem)` with mobile-specific adjustments as needed.
- H2: `clamp(2.5rem, 4vw, 4rem)`; body 16–18px, line height about 1.6.
- Container maximum width: 1200px; 24px desktop horizontal padding, appropriate mobile padding.
- Section vertical padding: about 96px desktop, 64px tablet, 48px mobile.
- Spacing scale: 4/8/16/24/32/48/64/96/128px.
- Corners: subtle 8px controls and 16px images/cards; avoid excessive pill-shaped UI.
- Shadows: soft and sparse. Avoid glassmorphism, neon, rainbow gradients, and excessive decoration.
- Transitions: about 150–250ms; respect reduced-motion preferences.

## 5. Content and page sections

Build a coherent one-page experience. Remove a section if it creates repetition or weakens the page.

### 5.1 Header

- Refined text wordmark: Toffi's Catering & Services.
- Navigation: Home, Services, About, Gallery, Contact; all smooth-scroll with sticky-header offset.
- Right-aligned **Inquire Now** button links to verified Messenger destination (Facebook fallback).
- Sticky, readable on first paint; warm white/ivory surface with subtle border.
- Mobile hamburger toggles a fully keyboard-accessible menu; close on navigation, Escape, and outside click where appropriate.
- Provide focus management and `aria-expanded`/`aria-controls`.

### 5.2 Hero

- Full-bleed, cinematic catering image; atmospheric and properly optimized.
- `min-height: 90svh` with mobile safe-height handling; overlay protects contrast.
- Eyebrow: **CATERING SERVICES IN DUMAGUETE**.
- H1: **Good Food. Beautiful Moments.**
- Supporting copy: “From family celebrations to special events, Toffi's Catering & Services brings delicious food to the moments that matter.”
- Primary CTA: **Plan Your Event** → Messenger/Facebook.
- Secondary CTA: **Explore Our Services** → `#services`.
- Small location note: Dumaguete City, Negros Oriental.
- Keep primary CTA above the fold on typical phones.

### 5.3 Introduction

- Eyebrow: **WELCOME TO TOFFI'S**.
- Heading: **Every Celebration Deserves Good Food.**
- Copy: “Whether it's a birthday, wedding, family gathering, or corporate event, we're here to help make your occasion special with food everyone can enjoy.”
- Editorial, spacious layout; no generic three-card feature row.

### 5.4 Services

- Eyebrow: **OUR SERVICES**.
- Heading: **Catering for Every Occasion**.
- Copy: “From intimate gatherings to bigger celebrations, explore catering options for your next event.”
- Featured categories (subject to owner confirmation): Weddings, Birthdays, Corporate & Government Events, Family & Private Gatherings, Buffet Catering, Packed Meals.
- Use two larger image-led cards plus four supporting cards or a similarly deliberate composition; not ten identical cards.
- Each card: title, concise non-promissory description, relevant photo, accessible interaction.
- Additional confirmed categories may appear as a simple list below.

### 5.5 About

- Split image/text composition with a generous photo crop.
- Eyebrow: **ABOUT TOFFI'S**.
- Heading: **Food That Brings People Together.**
- Copy: “Based in Dumaguete City, Toffi's Catering & Services helps bring food to gatherings, celebrations, and special occasions.”
- Secondary copy: “We believe sharing a meal is one of the best parts of any celebration.”
- CTA: **Let's Talk About Your Event** → Messenger.
- Avoid claims about experience, staff, sourcing, or guarantees.

### 5.6 Occasions

- Heading: **Whatever the Occasion, Let's Make It Special.**
- Wedding, birthday, corporate, and family gathering tiles, only if those categories are approved.
- Asymmetrical editorial imagery; each tile routes to inquiry or the corresponding service anchor.
- Avoid duplicating the Services section; if it feels repetitive, merge the two.

### 5.7 Gallery

- Heading: **A Look at What We Do** only when authentic Toffi's photos exist.
- Prefer real, owner-provided photos of food, buffet presentation, and events.
- Use an asymmetrical responsive grid; optional lightweight, keyboard-accessible lightbox.
- If only stock photos are available, **do not** describe them as Toffi's actual work. Instead label them “Catering inspiration” with clear stock-image disclosure, or omit the gallery until genuine photos are supplied.
- No scraping Facebook images without permission. No fabricated event captions.

### 5.8 Why Choose Us

Only use defensible, supplied facts:
- **Options for different occasions** — Explore the available catering categories.
- **Easy to inquire** — Message directly through Facebook.
- **Based in Dumaguete** — Local business location.

No invented testimonials, review counts, awards, ratings, guarantees, or statistics. This section may be omitted if redundant.

### 5.9 Contact and inquiry

- Eyebrow: **GET IN TOUCH**.
- Heading: **Let's Plan Something Delicious.**
- Copy: “Planning a celebration or gathering? Send us a message and tell us about your event.”
- Main CTA: **Message Us on Messenger**.
- Show address and Facebook page. Show hours only after verification. Render phone/email/WhatsApp only when present.
- Directions button: build a Google Maps search link from `encodeURIComponent(address)`; never invent coordinates.

**Optional frontend-only inquiry composer:**
- Fields: Full Name, Contact Number, Event Type, Event Date, Estimated Number of Guests, Event Location, Additional Details.
- Appropriate input types, labels, validation, and privacy-conscious wording.
- On action, generate a readable plain-text inquiry and **copy to clipboard**; show success/failure feedback.
- Separate **Open Messenger** link. Do not falsely claim the inquiry was sent. Explain that the customer must paste/send it in Messenger.
- Handle clipboard failures gracefully; offer a selectable text fallback.
- No backend, no fake form submission, no collection/storage of personal information.

### 5.10 Final CTA

- Deep emerald background; strong editorial headline.
- H2: **Your Next Celebration Starts Here.**
- Copy: “Tell us what you're planning, and let's talk about your catering needs.”
- CTA: **Send Us a Message** → Messenger/Facebook.

### 5.11 Footer

- Wordmark, tagline, navigation, Facebook, address, verified hours only, current year.
- Calm, minimal layout, appropriate contrast and focus states.

## 6. Image sourcing and handling

1. Prefer owner-approved, authentic Toffi's photographs.
2. If unavailable, use properly licensed, stable editorial stock photos temporarily. Do not guess Unsplash IDs or use unreliable random image endpoints.
3. Never imply stock imagery depicts actual Toffi's dishes, staff, or events.
4. Keep all image paths and alt text configurable.
5. Use `next/image`, explicit dimensions or `fill` with sized containers, and responsive `sizes`.
6. Use `priority`/preload only for the true LCP hero asset; lazy-load below-fold images.
7. Maintain consistent crops and intentional focal points. Optimize formats and avoid layout shift.
8. Do not leave broken image URLs, gray placeholders, or “image here” boxes in the shipped UI.
9. If no appropriate licensed image is available, design a strong typographic section rather than misrepresenting photos.

## 7. Navigation, links, and interaction contracts

- Internal links point to actual section IDs and account for sticky header with `scroll-margin-top`.
- Messenger link: `https://m.me/toffiscatering`, only after verifying it works; fallback to `https://www.facebook.com/toffiscatering`.
- Phone: `tel:` only if configured.
- Email: `mailto:` only if configured.
- WhatsApp: `https://wa.me/` only if a valid number is configured (digits only, international format).
- Directions: `https://www.google.com/maps/search/?api=1&query=<encoded address>`.
- External links should use safe `rel` attributes if opening new tabs.
- Buttons must perform actions; no empty `href="#"` or dead UI.
- Optional mobile sticky Messenger CTA must not overlap content, menu, or footer; respect safe-area insets.

## 8. Accessibility

Aim for WCAG 2.2 AA:
- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`) and one H1.
- Meaningful heading order and descriptive link text.
- Keyboard-operable menu, accordion/lightbox (if built), and inquiry composer.
- Visible focus rings and appropriate color contrast.
- `aria` attributes only when appropriate; native controls first.
- Alt text describes informative photos; decorative images use empty alt.
- Tap targets comfortable on mobile.
- Honor `prefers-reduced-motion`.
- No keyboard traps or inaccessible overlays.

## 9. SEO and structured data

- Title: **Toffi's Catering & Services | Catering in Dumaguete City**.
- Description: **Explore catering options for weddings, birthdays, corporate events, and special occasions with Toffi's Catering & Services in Dumaguete City.** Adjust if service categories remain unverified.
- Implement Next.js Metadata API, Open Graph and social previews, semantic HTML, `sitemap.ts`, `robots.ts`.
- Configure `NEXT_PUBLIC_SITE_URL` for canonical and sitemap URLs; do not invent a live domain. Avoid emitting a bogus canonical if unset.
- Add `LocalBusiness`/appropriate schema.org JSON-LD with only verified information; do not add fake reviews, price ranges, coordinates, or unconfirmed opening hours.
- Ensure social preview imagery is real/approved and sized correctly.
- Favor natural local SEO phrasing over keyword stuffing.

## 10. Performance and responsive design

- Target Lighthouse 90+ performance, 95+ accessibility, 95+ best practices, 95+ SEO; these are goals, not promises.
- Minimize JavaScript and third-party dependencies; default to Server Components.
- Use optimized images, local font loading via `next/font`, and stable layouts.
- Avoid unnecessary carousels, parallax, loaders, and heavy animation.
- Test layout widths: 320, 375, 390, 430, 768, 1024, 1440px.
- No horizontal overflow, unreadable hero text, clipped buttons, or inaccessible mobile navigation.
- Confirm behavior in mobile browsers and Facebook in-app browser when practical.

## 11. Content and privacy rules

- Write concise, warm, owner-like copy. Avoid hype such as “#1”, “award-winning”, “best”, “premier”, or unsubstantiated guarantees.
- Do not invent years in business, customer counts, staff, customer quotes, package prices, menu items, or service details.
- Hide absent contact fields instead of displaying placeholders.
- Do not persist inquiry form data or transmit it to an unconfigured service.
- Treat owner-supplied address, hours, and service list as requiring final confirmation before public launch.

## 12. Quality assurance checklist

### Functionality
- [ ] All nav links scroll to real sections.
- [ ] Mobile menu opens/closes and supports keyboard interaction.
- [ ] Every Messenger CTA has a valid destination/fallback.
- [ ] Directions URL uses the configured address.
- [ ] Missing phone/email/WhatsApp are hidden.
- [ ] Optional inquiry composer copies accurate text and handles errors.
- [ ] No dead buttons or fake success messages.

### Visual and responsive
- [ ] Hero looks premium at desktop and mobile sizes.
- [ ] Text remains legible on photography.
- [ ] Cards have deliberate image ratios and consistent spacing.
- [ ] No horizontal overflow at 320–1440px.
- [ ] Header, CTA, and footer remain usable on mobile.
- [ ] Stock photos are not represented as real Toffi's events.

### Engineering
- [ ] ESLint passes.
- [ ] `npx tsc --noEmit` passes.
- [ ] `npm run build` passes.
- [ ] No known hydration warnings or console errors.
- [ ] No broken assets or imports.
- [ ] `README.md` explains setup, editing, images, deployment, and verification items.
- [ ] `.env.example` documents optional environment variables.

### SEO and accessibility
- [ ] Page metadata and OG information present.
- [ ] Canonical and sitemap use the actual configured domain.
- [ ] Structured data contains only verified details.
- [ ] Keyboard focus and reduced-motion support work.
- [ ] Headings, image alt text, and form labels are appropriate.

## 13. Implementation sequence for Codex

**Phase 1 — Inspect and scaffold:** inspect repo; create or extend Next.js setup; configure fonts, Tailwind tokens, TypeScript, ESLint.

**Phase 2 — Content and primitives:** define typed business config; implement reusable container, button, headings, link utilities.

**Phase 3 — Homepage:** implement header, hero, intro, services, about, optional occasions/gallery/why-us, contact, final CTA, footer. Remove redundant sections.

**Phase 4 — Interactions:** mobile menu, scroll navigation, optional inquiry composer, lightbox only if worthwhile.

**Phase 5 — Polish:** image art direction, responsive refinements, contrast, focus, motion preferences, page transitions if necessary.

**Phase 6 — Production:** metadata, structured data, sitemap/robots, image optimization, Vercel config, README.

**Phase 7 — Validate:** run lint, TypeScript, build. If browser tools exist, inspect at target viewports and fix visual issues. Report tests actually performed and any remaining unverified items.

## 14. Definition of done

Deliver an actual functioning Next.js repository, not a design proposal or static HTML mockup. It should look custom-designed, prioritize Messenger inquiries, load quickly, work well on mobile, and remain easy to update through the business configuration file.

At completion, provide:
1. Short summary of implemented sections and design decisions.
2. Commands to run locally and deploy to Vercel.
3. Exact results of lint, typecheck, and build.
4. List of business facts and assets still awaiting owner confirmation (hours, address, services, Messenger URL, genuine photos, domain).
5. Any limitations or unfinished work, stated clearly.

**Final instruction: Build the working website now. Do not stop after planning.**
