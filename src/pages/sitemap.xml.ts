import { getCollection } from 'astro:content';
import { siteConfig } from '../data/siteConfig';

export async function GET() {
  const posts = await getCollection('portfolio', ({ data }) => !data.draft);
  const routes = ['/', '/about/', '/contact/', '/portfolio/',
    ...posts.map(post => '/portfolio/' + encodeURIComponent(post.slug.split('/')[0]) + '/')];
  const urls = routes.map(path => '<url><loc>' + siteConfig.url + path + '</loc></url>');
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls.join('\n') + '</urlset>', {headers:{'Content-Type':'application/xml'}});
}
