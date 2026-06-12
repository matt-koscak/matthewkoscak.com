// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  // Your live site address. This is used to build absolute URLs for the
  // sitemap, RSS feed, and social (Open Graph) tags. If your domain ever
  // changes, update this one line.
  site: "https://matthewkoscak.com",

  integrations: [sitemap()],

  markdown: {
    // Syntax highlighting for code blocks. We use two quiet, low-contrast
    // themes: one for light mode and one for dark mode. The dark theme is
    // activated by CSS in src/styles/global.css based on the reader's system
    // preference, so highlighting always matches the rest of the site.
    shikiConfig: {
      themes: {
        light: "vitesse-light",
        dark: "vitesse-dark",
      },
      wrap: true,
    },
  },
});
