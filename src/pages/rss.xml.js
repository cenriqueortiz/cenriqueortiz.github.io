import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const essays = (await getCollection('essays')).filter((entry) => entry.data.status === 'published');
  return rss({
    title: 'Carlos Enrique Ortiz — Writing',
    description: 'Essays on systems, architecture, engineering, and artificial intelligence.',
    site: context.site,
    items: essays.map((entry) => ({ title: entry.data.title, description: entry.data.subtitle, pubDate: entry.data.date, link: `/writing/${entry.id}/` })),
  });
}
