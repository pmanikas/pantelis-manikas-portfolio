// Runs after `ng build`. Adds the sitemap, the app shell and the redirects from
// old project addresses to the build, and fails if a page came out without
// its content (for example because the API went down halfway), so that it never gets deployed.
import { copyFile, readFile, writeFile } from 'node:fs/promises';
import { DIST_DIR, SITE_URL, WORK_DIR } from './config.mjs';

const pages = JSON.parse(await readFile(`${WORK_DIR}/pages.json`, 'utf8'));
const REDIRECTS_MARKER = '# {{project redirects}}';
const titles = new Map();
const problems = [];

for (const { path, title } of pages) {
  const html = await readFile(`${DIST_DIR}${decodeURIComponent(path)}/index.html`, 'utf8').catch(() => '');
  const pageTitle = html.match(/<title>(.*?)<\/title>/)?.[1];

  if (!html) problems.push(`${path}: was not prerendered`);
  else {
    if (!/<h1[\s>]/.test(html)) problems.push(`${path}: has no main heading`);
    if (/name="robots" content="noindex"/.test(html)) problems.push(`${path}: is marked noindex`);
    if (!html.includes(`<link rel="canonical" href="${SITE_URL}${path}"`)) problems.push(`${path}: wrong or missing canonical`);
    if (title && /Project not found/.test(html)) problems.push(`${path}: project failed to load`);
    if ((path === '/' || path.startsWith('/projects')) && !title && !html.includes('projects__item__title')) {
      problems.push(`${path}: lists no projects`);
    }
    if (titles.has(pageTitle)) problems.push(`${path}: same title as ${titles.get(pageTitle)}`);
    titles.set(pageTitle, path);
  }
}

// The app shell is the page without content, for URLs that only render in the browser (see .htaccess)
const notFoundPage = await readFile(`${DIST_DIR}/404/index.html`, 'utf8');
const shell = notFoundPage
  .replace(/<app-root[\s\S]*<\/app-root>/, '<app-root></app-root>')
  .replace(/<script id="ng-state"[\s\S]*?<\/script>/, '')
  .replace(/<meta name="robots"[^>]*>/, '')
  .replace(/<title>.*?<\/title>/, '<title>Pantelis Manikas</title>');
if (/Page not found<\/h1>|ng-state|noindex/.test(shell)) problems.push('app shell: still has content from the 404 page');

// Project addresses used to end in the project's id
const redirects = pages.filter(({ id }) => id && !pages.some(({ path }) => path.endsWith(`/${id}`)))
  .map(({ id, path }) => `RewriteRule ^projects/[^/]+/${id}/?$ ${SITE_URL}${path} [R=301,L]`);
const htaccess = await readFile(`${DIST_DIR}/.htaccess`, 'utf8');
if (!htaccess.includes(REDIRECTS_MARKER)) problems.push(`.htaccess: has no "${REDIRECTS_MARKER}" line`);

if (problems.length) {
  console.error(`The build has ${problems.length} problem(s):\n- ${problems.join('\n- ')}`);
  process.exit(1);
}

await writeFile(`${DIST_DIR}/app-shell.html`, shell);
await writeFile(`${DIST_DIR}/.htaccess`, htaccess.replace(REDIRECTS_MARKER, redirects.join('\n')));
await copyFile(`${WORK_DIR}/sitemap.xml`, `${DIST_DIR}/sitemap.xml`);
console.log(`Checked ${pages.length} prerendered pages and added the sitemap, app shell and ${redirects.length} redirects`);
