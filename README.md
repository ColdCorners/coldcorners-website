# ColdCorners website

The Astro site for [coldcorners.app](https://coldcorners.app/) runs on Cloudflare Workers. The homepage shows how to choose Hot Corners by display, pause them on a timer, restore saved setups, and record a keyboard shortcut. The FAQ, support, privacy policy, and terms of service use the addresses published by ColdCorners and its Mac App Store listing.

English uses the original URLs. The other languages use a language prefix and share the page templates. The copy for each language is in `src/i18n/`.

Cloudflare Workers Builds deploys this repository to the `coldcorners-website` Worker on `coldcorners.app`.

Use Node.js 22 or later. Install the pinned dependencies with `npm ci`, start a local server with `npm run dev`, and run the production build, TypeScript and locale structure checks, and Wrangler deployment dry run with `npm run check`.

Plausible tracks `coldcorners.app` through the `analytics.coldcorners.app` endpoint. The support address is `support@docklock.pro`. The favicon and site icon come from the Mac app. The menu bar symbols use its original SVG artwork.

The homepage, gallery, FAQ, and link previews use screenshots from the local Fastline project. Each gallery image links to its full 2880 by 1800 version. The FAQ uses the original Settings windows. Put a complete localized set in `public/screenshots/<locale>/`. The build picks it up automatically. Languages awaiting an export use the English set at its original URLs.
