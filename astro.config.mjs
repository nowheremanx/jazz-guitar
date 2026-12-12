import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";

export default defineConfig({
  site: "https://nowheremanx.github.io",
  base: "/jazz-guitar",
  integrations: [mdx()],
  i18n: { defaultLocale: "en", locales: ["en"], routing: { prefixDefaultLocale: true } }
});
