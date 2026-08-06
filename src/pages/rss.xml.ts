import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { SITE } from "../consts";
import { getEssays } from "../lib/essays";

export async function GET(context: APIContext) {
  const essays = await getEssays();

  return rss({
    title: `${SITE.title} — ${SITE.tagline}`,
    description: SITE.description,
    site: context.site ?? "http://localhost:4321",
    trailingSlash: false,
    items: essays.map((essay) => ({
      title: essay.data.title,
      description: essay.data.description,
      pubDate: essay.data.publishedAt,
      link: `/ensaios/${essay.id}`,
      categories: [essay.data.section],
      author: SITE.author.name,
    })),
    customData: `<language>pt-BR</language>`,
  });
}
