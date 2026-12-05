// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import cloudflare from "@astrojs/cloudflare";
import { siteUrl } from "./src/site.mjs";
import { languages, pages, pagePath } from "./src/i18n/routing";

const indexedPaths = new Set(languages.flatMap(({ code }) => pages.map(page => pagePath(code, page))));

export default defineConfig({
	site: siteUrl,
	trailingSlash: "always",
	build: { inlineStylesheets: "always" },
	integrations: [sitemap({
		filter: (url) => indexedPaths.has(new URL(url).pathname),
		i18n: { defaultLocale: "en", locales: Object.fromEntries(languages.map(({ code, tag }) => [code, tag])) },
	})],
	adapter: cloudflare({
		imageService: "compile",
		platformProxy: {
			enabled: true,
		},
	}),
});
