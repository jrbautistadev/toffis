# Toffi’s Catering & Services

A mobile-first, one-page catering website for Dumaguete City. It uses Next.js App Router, React, TypeScript, Tailwind CSS v4 and npm. The primary inquiry links open the supplied Facebook page until the owner verifies the direct Messenger link.

## Local development

Use Node.js 22 LTS and npm. Install dependencies with `npm ci` and run `npm run dev`. Open the local URL printed in the terminal. The first compilation needs access to Google Fonts to download Cormorant Garamond and DM Sans. Next.js serves the resulting font assets locally.

## Editing the site

Edit `src/config/business.ts` for page content, inquiry destinations, service visibility, address, navigation and photography. The services are suggested inquiry topics. Set a service’s `enabled` flag to false to hide it. Confirm availability and update the wording and verification flag before advertising specific offerings. Hours appear only when verified. Optional phone, email and international WhatsApp contact details appear when configured.

Colors and layout are in `src/app/globals.css`. Replace photographs in `public/images` and update their paths and alt text in the configuration. The current imagery is licensed catering inspiration. See [photography credits](public/images/CREDITS.md). Keep the stock disclosure unless the images have all been replaced with approved originals. The social preview is a branded 1200 × 630 PNG. Replace it when changing the wordmark.

## Checks and deployment

Run `npm run lint`, `npx tsc --noEmit` and `npm run build`. To preview the production build, run `npm start`.

Import the repository into Vercel with the Next.js preset and npm, or run `npx vercel` for a preview and `npx vercel --prod` for production. Set `NEXT_PUBLIC_SITE_URL` to the confirmed production origin in the Vercel project before building. For local use, copy `.env.example` to `.env.local`. With no domain configured, the sitemap has no entries and canonical and social image URLs are omitted.

## Owner verification before launch

- Check the supplied street address and the resulting Google Maps search.
- Confirm which service categories are available and approve the descriptions.
- Verify the Facebook page and Messenger thread on a signed-in device. Set `messengerVerified` to true after the direct link reaches the correct inbox.
- Confirm proposed opening hours before enabling them.
- Supply approved photos and a production domain.
- Check the inquiry handoff in Facebook’s mobile in-app browser.
