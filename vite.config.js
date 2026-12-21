import { writeFile, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

const DEFAULT_SITE_URL = 'https://www.chillghar.com';

const STATIC_ROUTES = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/services', priority: '0.9', changefreq: 'weekly' },
  { path: '/how-it-works', priority: '0.8', changefreq: 'monthly' },
  { path: '/pricing', priority: '0.8', changefreq: 'weekly' },
  { path: '/safety', priority: '0.8', changefreq: 'monthly' },
  { path: '/cities', priority: '0.8', changefreq: 'monthly' },
  { path: '/become-a-pro', priority: '0.7', changefreq: 'monthly' },
  { path: '/about', priority: '0.6', changefreq: 'monthly' },
  { path: '/contact', priority: '0.6', changefreq: 'monthly' },
  { path: '/faq', priority: '0.7', changefreq: 'monthly' },
  { path: '/legal/terms', priority: '0.3', changefreq: 'yearly' },
  { path: '/legal/privacy', priority: '0.3', changefreq: 'yearly' },
  { path: '/legal/cancellation', priority: '0.3', changefreq: 'yearly' },
];

function seoAssetsPlugin(siteUrl) {
  let outDir = 'dist';
  return {
    name: 'chillghar-seo-assets',
    configResolved(config) {
      outDir = config.build.outDir || 'dist';
    },
    transformIndexHtml(html) {
      if (!siteUrl) return html;
      return html
        .replace('content="/og-image.png"', `content="${siteUrl}/og-image.png"`)
        .replace('content="/twitter-card.png"', `content="${siteUrl}/twitter-card.png"`)
        .replace(
          '</head>',
          `    <link rel="canonical" href="${siteUrl}/" />\n    <meta property="og:url" content="${siteUrl}/" />\n  </head>`
        );
    },
    async closeBundle() {
      const baseUrl = siteUrl || DEFAULT_SITE_URL;
      const { SERVICES } = await import('./src/data/services.js');
      const serviceRoutes = SERVICES.map((s) => ({
        path: `/services/${s.slug}`,
        priority: '0.8',
        changefreq: 'weekly',
      }));
      const today = new Date().toISOString().slice(0, 10);
      const urls = [...STATIC_ROUTES, ...serviceRoutes]
        .map(
          ({ path, priority, changefreq }) =>
            `  <url>\n    <loc>${baseUrl}${path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`
        )
        .join('\n');

      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
      await writeFile(resolve(outDir, 'sitemap.xml'), sitemap, 'utf8');

      if (siteUrl) {
        const robotsPath = resolve(outDir, 'robots.txt');
        const robots = await readFile(robotsPath, 'utf8');
        if (!robots.includes('Sitemap:')) {
          await writeFile(robotsPath, `${robots.trimEnd()}\nSitemap: ${siteUrl}/sitemap.xml\n`, 'utf8');
        }
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteUrl = (env.VITE_SITE_URL || DEFAULT_SITE_URL).trim().replace(/\/+$/, '');

  return {
    plugins: [react(), seoAssetsPlugin(siteUrl)],
    build: { sourcemap: false, chunkSizeWarningLimit: 600 },
  };
});
