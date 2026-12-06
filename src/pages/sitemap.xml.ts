import type { APIRoute } from 'astro';
import { getProjects } from '../lib/projects';

export const prerender = false;

const staticPaths = ['/', '/projects', '/studio', '/contact', '/submit', '/privacy', '/terms'];

const escapeXml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => {
    const map: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&apos;',
    };
    return map[char] ?? char;
  });

export const GET: APIRoute = async ({ site }) => {
  const origin = (site ?? new URL('https://wynterrosegold.com')).origin;
  const projects = await getProjects();

  const urls = [
    ...staticPaths.map((path) => ({
      loc: new URL(path, origin).href,
      priority: path === '/' ? '1.0' : '0.7',
    })),
    ...projects.map((project) => ({
      loc: new URL(`/projects/${project.slug}`, origin).href,
      priority: '0.8',
    })),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    ({ loc, priority }) => `  <url>
    <loc>${escapeXml(loc)}</loc>
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: {
      'content-type': 'application/xml; charset=utf-8',
      'cache-control': 'public, max-age=3600',
    },
  });
};
