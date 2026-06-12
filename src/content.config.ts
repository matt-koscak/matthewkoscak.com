import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// The "blog" collection. Every Markdown file in src/content/blog/ is a post.
//
// The schema below defines the "frontmatter": the small block of settings at
// the top of each post file (between the --- lines). Astro checks every post
// against this schema when the site builds, so if you forget a required field
// or make a typo, you'll get a clear error instead of a broken page.
//
// Files whose names start with an underscore (like _template.md) are ignored
// by the loader, so the template never becomes a published page.
const blog = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: "./src/content/blog" }),
  schema: z.object({
    // The post's title, shown at the top of the page and in the post list.
    title: z.string(),
    // The publish date, written as YYYY-MM-DD (e.g. 2026-06-11).
    date: z.coerce.date(),
    // A one-sentence summary used for search engines and link previews.
    description: z.string(),
    // Optional list of tags. Not shown on the site, but included as categories
    // in the RSS feed. You can leave this out entirely.
    tags: z.array(z.string()).default([]),
    // Set to true to hide a post from the live site. Defaults to false.
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
