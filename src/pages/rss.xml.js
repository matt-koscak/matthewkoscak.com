// Generates the RSS feed at /rss.xml.
//
// The feed includes the FULL text of every published post (converted from
// Markdown to HTML), so readers using an RSS app get the whole article without
// visiting the site. Draft posts are excluded.
import rss from "@astrojs/rss";
import MarkdownIt from "markdown-it";
import sanitizeHtml from "sanitize-html";
import { getPublishedPosts } from "../utils/posts";
import { SITE_TITLE, SITE_DESCRIPTION } from "../consts";

const parser = new MarkdownIt();

export async function GET(context) {
  const posts = await getPublishedPosts();

  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: `/blog/${post.id}/`,
      categories: post.data.tags,
      // Full post text, rendered to clean HTML.
      content: sanitizeHtml(parser.render(post.body), {
        allowedTags: sanitizeHtml.defaults.allowedTags.concat([
          "img",
          "pre",
          "code",
        ]),
      }),
    })),
  });
}
