// Runs before `ng build`. Lists every public page, so that Angular can prerender them
// (.prerender/routes.txt), and writes the matching sitemap (.prerender/sitemap.xml).
import { mkdir, writeFile } from 'node:fs/promises';
import { API_ROOT, SITE_URL, WORK_DIR } from './config.mjs';

const response = await fetch(`${API_ROOT}projects/`);
if (!response.ok) throw new Error(`Could not load the projects: HTTP ${response.status}`);

const projects = await response.json();
if (!Array.isArray(projects) || !projects.length) throw new Error('The API returned no projects');

// The same rule as src/app/shared/utils/slug.ts
const slug = ({ title, _id }) => title
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '') || _id;

const types = [...new Set(projects.map((project) => project.type).filter(Boolean))];

const pages = [
  { path: '/' },
  { path: '/about' },
  { path: '/projects' },
  ...types.map((type) => ({ path: `/projects/${encodeURIComponent(type)}` })),
  ...projects.filter((project) => project.type).map((project) => ({
    path: `/projects/${encodeURIComponent(project.type)}/${slug(project)}`,
    id: project._id,
    lastmod: project.modified_date?.slice(0, 10),
    title: project.title,
  })),
  { path: '/blog' },
  { path: '/contact' },
  { path: '/privacy' },
];

const paths = pages.map(({ path }) => path);
const duplicate = paths.find((path, index) => paths.indexOf(path) !== index);
if (duplicate) throw new Error(`Two projects share the address ${duplicate}. Rename one of them in the admin.`);

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(({ path, lastmod }) =>
  `  <url><loc>${SITE_URL}${path}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`;

await mkdir(WORK_DIR, { recursive: true });
await writeFile(`${WORK_DIR}/routes.txt`, [...pages.map(({ path }) => path), '/404'].join('\n'));
await writeFile(`${WORK_DIR}/pages.json`, JSON.stringify(pages));
await writeFile(`${WORK_DIR}/sitemap.xml`, sitemap);

console.log(`Found ${pages.length} public pages to prerender`);
