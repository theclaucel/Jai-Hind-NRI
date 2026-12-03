import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';
import type {Plugin} from 'vite';
import {CONTACT_PHONE, FAQS, SERVICE_GROUPS} from './src/data';

// Every HTML file is a page of the site: index.html, about.html, contact.html and the ones in services/
const pageFiles = [
  'index.html',
  'about.html',
  'ourworks.html',
  'contact.html',
  ...fs
    .readdirSync(path.resolve(__dirname, 'services'))
    .filter((file) => file.endsWith('.html'))
    .map((file) => `services/${file}`),
];
const pages = Object.fromEntries(pageFiles.map((file) => [file.replace(/\.html$/, ''), path.resolve(__dirname, file)]));

// Pages are served without .html (/about, /services/x). Hosts like Netlify and Cloudflare Pages do this themselves; this does the same for the dev and preview servers.
const cleanUrls = (): Plugin => {
  // Must return nothing: Vite would call a returned function (connect's use() returns the app) as a post-hook
  const rewrite = (server: {middlewares: {use: (fn: (req: any, res: any, next: () => void) => void) => void}}): void => {
    server.middlewares.use((req, _res, next) => {
      const [pathname, query = ''] = (req.url ?? '').split('?');
      if (pathname !== '/' && !pathname.includes('.') && !pathname.startsWith('/@') && !pathname.startsWith('/src/') && !pathname.startsWith('/node_modules/')) {
        req.url = pathname.replace(/\/$/, '') + '.html' + (query ? '?' + query : '');
      }
      next();
    });
  };
  return {name: 'clean-urls', configureServer: rewrite, configurePreviewServer: rewrite};
};

const SITE_NAME = 'Jai Hind NRI Properties';
const canonicalPath = (htmlPath: string) => htmlPath === '/index.html' ? '/' : htmlPath.replace(/\.html$/, '');
const breadcrumbLabels: Record<string, string> = {
  '/about.html': 'About us',
  '/ourworks.html': 'Our works',
  '/contact.html': 'Contact',
};

function structuredData(siteUrl: string, htmlPath: string) {
  const pageAddress = `${siteUrl}${canonicalPath(htmlPath)}`;
  const areaServed = {'@type': 'State', name: 'Tamil Nadu', containedInPlace: {'@type': 'Country', name: 'India'}};
  const business = {
    '@type': 'ProfessionalService',
    '@id': `${siteUrl}/#business`,
    name: SITE_NAME,
    url: `${siteUrl}/`,
    description: 'Property care, management, construction and repair in Tamil Nadu for NRI owners, with photo and video updates on WhatsApp.',
    telephone: CONTACT_PHONE,
    logo: `${siteUrl}/apple-touch-icon.png`,
    image: `${siteUrl}/og-image.jpg`,
    areaServed,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services',
      itemListElement: SERVICE_GROUPS.map((group) => ({
        '@type': 'Offer',
        itemOffered: {'@type': 'Service', name: group.title, url: `${siteUrl}/services/${group.id}`},
      })),
    },
  };

  const graph: object[] = [business];

  if (htmlPath === '/index.html') {
    graph.push({
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: SITE_NAME,
      inLanguage: 'en',
      publisher: {'@id': `${siteUrl}/#business`},
    });
    // The questions and answers displayed on the home page.
    graph.push({
      '@type': 'FAQPage',
      mainEntity: FAQS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {'@type': 'Answer', text: item.answer},
      })),
    });
  }

  const group = SERVICE_GROUPS.find((item) => htmlPath === `/services/${item.id}.html`);
  if (group) {
    graph.push({
      '@type': 'Service',
      '@id': `${pageAddress}#service`,
      name: group.title,
      serviceType: group.title,
      description: group.tagline,
      url: pageAddress,
      provider: {'@id': `${siteUrl}/#business`},
      areaServed,
    });
  }

  const breadcrumbLabel = group?.title ?? breadcrumbLabels[htmlPath];
  if (breadcrumbLabel) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        {'@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/`},
        {'@type': 'ListItem', position: 2, name: breadcrumbLabel, item: pageAddress},
      ],
    });
  }

  return {'@context': 'https://schema.org', '@graph': graph};
}

// Fills in the site address, and adds the canonical link, the address for share previews and the structured data to every
// page; also writes robots.txt and sitemap.xml into the build. All of that needs the real domain (siteUrl); without it the
// share image path stays relative and the rest is left out.
const seoPlugin = (siteUrl: string): Plugin => {
  let ssrBuild = false;
  return {
    name: 'site-seo',
    configResolved(config) {
      ssrBuild = Boolean(config.build.ssr);
    },
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const filled = html.replaceAll('__SITE_URL__', siteUrl);
        if (!siteUrl) return filled;
        const htmlPath = '/' + path.relative(__dirname, ctx.filename).split(path.sep).join('/');
        if (!pageFiles.includes(htmlPath.slice(1))) return filled;
        const address = `${siteUrl}${canonicalPath(htmlPath)}`;
        const json = JSON.stringify(structuredData(siteUrl, htmlPath)).replace(/</g, '\\u003c');
        return filled.replace(
          '</head>',
          `    <link rel="canonical" href="${address}" />\n    <meta property="og:url" content="${address}" />\n    <script type="application/ld+json">${json}</script>\n  </head>`,
        );
      },
    },
    generateBundle() {
      if (ssrBuild) return;
      const robots = ['User-agent: *', 'Allow: /'];
      if (siteUrl) {
        const entries = pageFiles
          .map((file) => `  <url><loc>${siteUrl}${canonicalPath(`/${file}`)}</loc></url>`)
          .join('\n');
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
        });
        robots.push('', `Sitemap: ${siteUrl}/sitemap.xml`);
      }
      this.emitFile({type: 'asset', fileName: 'robots.txt', source: `${robots.join('\n')}\n`});
    },
    closeBundle() {
      if (!siteUrl && !ssrBuild) {
        console.warn('\n[seo] SITE_URL is not set, so the canonical links, structured data and sitemap.xml were left out. Build with SITE_URL=https://your-domain (or put it in .env.production) to include them.\n');
      }
    },
  };
};

export default defineConfig(({command, mode}) => {
  // Production builds from Git can emit SEO metadata without a local .env file.
  const env = loadEnv(mode, process.cwd(), '');
  const productionUrl = command === 'build' && mode === 'production' ? 'https://jaihindnriproperties.com' : '';
  const siteUrl = (process.env.SITE_URL ?? env.SITE_URL ?? productionUrl).replace(/\/$/, '');

  return {
    plugins: [cleanUrls(), react(), tailwindcss(), seoPlugin(siteUrl)],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        input: pages,
      },
    },
  };
});
