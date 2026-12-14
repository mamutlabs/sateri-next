/**
 * generate-sitemap.mjs
 * Genera public/sitemap.xml consultando Firestore via REST API.
 * Incluye: estáticas + hubs + blog + herramientas + sector pages + Santiago pages.
 * Uso: node generate-sitemap.mjs
 */
import { writeFileSync } from 'fs';
import { getAllSantiagoSlugs } from './lib/santiago-pages.js';
import { getAllServiciosNuevosSlugs } from './lib/servicios-nuevos.js';
import { getAllHubSlugs } from './lib/hub-data.js';
import { getAllSlugs as getAllBlogSlugs } from './lib/blog-data.js';

const PROJECT  = 'hacpen-ai-industrial';
const DATABASE = 'ai-studio-8d8b5450-7cfb-4bdf-953f-a488ca9f3c8e';
const BASE_URL = 'https://sateri.do';
const TODAY    = new Date().toISOString().split('T')[0];

const STATIC_PAGES = [
  { url: '/',                              priority: '1.0', changefreq: 'weekly'  },
  { url: '/contact',                       priority: '0.8', changefreq: 'monthly' },
  { url: '/herramientas/calculadora-btu',  priority: '0.7', changefreq: 'monthly' },
  { url: '/blog',                          priority: '0.8', changefreq: 'weekly'  },
  { url: '/privacidad',                    priority: '0.3', changefreq: 'yearly'  },
  { url: '/terminos',                      priority: '0.3', changefreq: 'yearly'  },
];

async function getPublishedPages() {
  const endpoint = `https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/${DATABASE}/documents:runQuery`;
  const body = {
    structuredQuery: {
      from: [{ collectionId: 'pages' }],
      where: {
        fieldFilter: {
          field: { fieldPath: 'status' },
          op: 'EQUAL',
          value: { stringValue: 'published' },
        },
      },
    },
  };

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!res.ok) throw new Error(`Firestore error: ${res.status}`);
  const results = await res.json();

  return results
    .filter(r => r.document)
    .map(r => ({
      slug: r.document.name.split('/').pop(),
      updateTime: r.document.updateTime?.split('T')[0] || TODAY,
    }));
}

function urlEntry(loc, lastmod, changefreq, priority) {
  return `
  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
}

async function generate() {
  console.log('Obteniendo páginas de Firestore...');
  const firestorePages = await getPublishedPages();
  console.log(`${firestorePages.length} páginas de sector encontradas.`);

  const staticEntries = STATIC_PAGES.map(p =>
    urlEntry(`${BASE_URL}${p.url}`, TODAY, p.changefreq, p.priority)
  );

  const hubEntries = getAllHubSlugs().map(slug =>
    urlEntry(`${BASE_URL}/servicios/${slug}`, TODAY, 'weekly', '0.9')
  );

  const blogEntries = getAllBlogSlugs().map(slug =>
    urlEntry(`${BASE_URL}/blog/${slug}`, TODAY, 'monthly', '0.7')
  );

  // Cada URL una sola vez: servicios nuevos > Santiago > Firestore
  // (pulido-de-pisos-en-santiago está en más de una fuente).
  const nuevosSlugs = getAllServiciosNuevosSlugs();
  const santiagoSlugs = getAllSantiagoSlugs().filter(s => !nuevosSlugs.includes(s));
  const yaIncluidos = new Set([...nuevosSlugs, ...santiagoSlugs]);

  const nuevosEntries = nuevosSlugs.map(slug =>
    urlEntry(`${BASE_URL}/servicio/${slug}`, TODAY, 'weekly', '0.8')
  );

  const sectorEntries = firestorePages
    .filter(({ slug }) => !yaIncluidos.has(slug))
    .map(({ slug, updateTime }) =>
      urlEntry(`${BASE_URL}/servicio/${slug}`, updateTime, 'monthly', '0.7')
    );

  const santiagoEntries = santiagoSlugs.map(slug =>
    urlEntry(`${BASE_URL}/servicio/${slug}`, TODAY, 'weekly', '0.8')
  );

  const all = [...staticEntries, ...hubEntries, ...blogEntries, ...nuevosEntries, ...santiagoEntries, ...sectorEntries];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${all.join('')}
</urlset>`;

  writeFileSync('./public/sitemap.xml', sitemap);
  console.log(`✓ public/sitemap.xml generado:`);
  console.log(`  - ${STATIC_PAGES.length} estáticas`);
  console.log(`  - ${hubEntries.length} hubs`);
  console.log(`  - ${blogEntries.length} blog`);
  console.log(`  - ${nuevosEntries.length} servicios nuevos`);
  console.log(`  - ${santiagoEntries.length} servicios Santiago`);
  console.log(`  - ${sectorEntries.length} servicios por sector`);
  console.log(`  TOTAL: ${all.length} URLs`);
}

generate().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
