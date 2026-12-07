import rss from '@astrojs/rss';
import { getPublishedPosts } from '../lib/posts';
import { SITE, withBase } from '../lib/site';

export async function GET(context) {
  const posts = await getPublishedPosts();

  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items: posts.map((post) => ({
      title: post.title,
      pubDate: post.date,
      description: post.excerpt,
      link: withBase(post.url),
    })),
  });
}
