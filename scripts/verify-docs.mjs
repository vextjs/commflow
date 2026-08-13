import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';

const repoRoot = process.cwd();
const distRoot = path.join(repoRoot, 'website', 'dist');
const docsRoot = path.join(repoRoot, 'docs');
const packageJson = JSON.parse(readFileSync(path.join(repoRoot, 'package.json'), 'utf8'));
const currentVersion = packageJson.version;

if (!existsSync(distRoot)) {
  throw new Error('website/dist does not exist. Run npm run docs:build first.');
}

function walk(dir, predicate, entries = []) {
  for (const name of readdirSync(dir)) {
    const fullPath = path.join(dir, name);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      walk(fullPath, predicate, entries);
      continue;
    }
    if (predicate(fullPath)) entries.push(fullPath);
  }
  return entries;
}

const htmlFiles = walk(distRoot, (file) => file.endsWith('.html'));
const markdownFiles = walk(docsRoot, (file) => file.endsWith('.md') || file.endsWith('.mdx'));
const docsSourceFiles = [
  ...markdownFiles,
  path.join(docsRoot, 'en', '_meta.json'),
  path.join(docsRoot, 'en', '_nav.json'),
  path.join(docsRoot, 'zh', '_meta.json'),
  path.join(docsRoot, 'zh', '_nav.json'),
  path.join(repoRoot, 'README.md'),
  path.join(repoRoot, 'website', 'rspress.config.ts')
];

const requiredRoutes = [
  'index.html',
  'user-manual.html',
  'runtime-guides.html',
  'request.html',
  'sse.html',
  'rpc.html',
  'socket.html',
  'configuration.html',
  'errors-and-retries.html',
  'vext-integration.html',
  'quick-start.html',
  'manifest-api.html',
  'transports.html',
  'troubleshooting.html',
  'doc-index.html',
  'request-preview.html',
  'zh/index.html',
  'zh/user-manual.html',
  'zh/runtime-guides.html',
  'zh/request.html',
  'zh/sse.html',
  'zh/rpc.html',
  'zh/socket.html',
  'zh/configuration.html',
  'zh/errors-and-retries.html',
  'zh/vext-integration.html',
  'zh/quick-start.html',
  'zh/manifest-api.html',
  'zh/transports.html',
  'zh/troubleshooting.html',
  'zh/doc-index.html',
  'zh/request-preview.html'
];

const missingRoutes = requiredRoutes.filter((route) => !existsSync(path.join(distRoot, route)));
if (missingRoutes.length > 0) {
  throw new Error(`Missing generated routes:\n${missingRoutes.join('\n')}`);
}

const packageVersionPattern = /\b0\.\d+\.\d+\b/g;
const staleVersionHits = [];
for (const file of docsSourceFiles) {
  const content = readFileSync(file, 'utf8');
  for (const match of content.matchAll(packageVersionPattern)) {
    if (match[0] !== currentVersion) {
      staleVersionHits.push(`${path.relative(repoRoot, file)} :: ${match[0]}`);
    }
  }
}

if (staleVersionHits.length > 0) {
  throw new Error(`Docs contain a package version different from package.json (${currentVersion}):\n${staleVersionHits.join('\n')}`);
}

const navSource = readFileSync(path.join(repoRoot, 'website', 'rspress.config.ts'), 'utf8');
const englishSidebarSource = navSource.slice(
  navSource.indexOf('const englishSidebar'),
  navSource.indexOf('const chineseSidebar')
);
const chineseSidebarSource = navSource.slice(
  navSource.indexOf('const chineseSidebar'),
  navSource.indexOf('export default defineConfig')
);

function requireBefore(source, first, second, label) {
  const firstIndex = source.indexOf(first);
  const secondIndex = source.indexOf(second);
  if (firstIndex === -1 || secondIndex === -1 || firstIndex >= secondIndex) {
    throw new Error(`${label} must place ${first} before ${second}.`);
  }
}

requireBefore(navSource, `Current Release ${currentVersion}`, 'Product Guide (Planned APIs)', 'English top navigation');
requireBefore(navSource, `当前发布版本 ${currentVersion}`, '产品功能手册（规划 API）', 'Chinese top navigation');
requireBefore(englishSidebarSource, `Current Release ${currentVersion}`, 'Product Guide (Planned APIs)', 'English sidebar');
requireBefore(chineseSidebarSource, `当前发布版本 ${currentVersion}`, '产品功能手册（规划 API）', 'Chinese sidebar');

const navMirrorExpectations = {
  en: {
    currentText: `Current Release ${currentVersion}`,
    currentLink: '/quick-start',
    plannedText: 'Product Guide (Planned APIs)',
    plannedLink: '/user-manual'
  },
  zh: {
    currentText: `当前发布版本 ${currentVersion}`,
    currentLink: '/zh/quick-start',
    plannedText: '产品功能手册（规划 API）',
    plannedLink: '/zh/user-manual'
  }
};

for (const [locale, expectation] of Object.entries(navMirrorExpectations)) {
  const navPath = path.join(docsRoot, locale, '_nav.json');
  const navItems = JSON.parse(readFileSync(navPath, 'utf8'));
  const currentIndex = navItems.findIndex((item) => item.text === expectation.currentText);
  const plannedIndex = navItems.findIndex((item) => item.text === expectation.plannedText);

  if (currentIndex === -1 || plannedIndex === -1 || currentIndex >= plannedIndex) {
    throw new Error(`${path.relative(repoRoot, navPath)} must place the current release before planned APIs.`);
  }

  if (navItems[currentIndex].link !== expectation.currentLink || navItems[plannedIndex].link !== expectation.plannedLink) {
    throw new Error(`${path.relative(repoRoot, navPath)} has a navigation link that differs from the runtime config.`);
  }
}

for (const locale of ['en', 'zh']) {
  const metaPath = path.join(docsRoot, locale, '_meta.json');
  const meta = JSON.parse(readFileSync(metaPath, 'utf8'));
  const names = meta.filter((item) => item.type === 'file').map((item) => item.name);
  const docIndexMetaIndex = meta.findIndex((item) => item.type === 'file' && item.name === 'doc-index');
  const expectedDocumentationLabel = locale === 'en' ? 'Documentation' : '文档入口';
  if (new Set(names).size !== names.length) {
    throw new Error(`${path.relative(repoRoot, metaPath)} contains duplicate file entries.`);
  }
  if (names.indexOf('quick-start') === -1 || names.indexOf('user-manual') === -1 || names.indexOf('quick-start') > names.indexOf('user-manual')) {
    throw new Error(`${path.relative(repoRoot, metaPath)} must place Quick Start before the planned product guide.`);
  }
  if (names.indexOf('doc-index') === -1 || names.indexOf('request-preview') === -1 || names.indexOf('doc-index') > names.indexOf('request-preview')) {
    throw new Error(`${path.relative(repoRoot, metaPath)} must place the documentation index before Design Preview.`);
  }
  if (docIndexMetaIndex < 1 || meta[docIndexMetaIndex - 1].type !== 'section-header' || meta[docIndexMetaIndex - 1].label !== expectedDocumentationLabel) {
    throw new Error(`${path.relative(repoRoot, metaPath)} must group the documentation index under ${expectedDocumentationLabel}.`);
  }
}

const plannedPages = {
  en: ['user-manual', 'runtime-guides', 'request', 'sse', 'rpc', 'socket', 'configuration', 'errors-and-retries'],
  zh: ['user-manual', 'runtime-guides', 'request', 'sse', 'rpc', 'socket', 'configuration', 'errors-and-retries']
};
const plannedPageHits = [];
for (const [locale, pages] of Object.entries(plannedPages)) {
  const marker = locale === 'en' ? /\*\*Planned (APIs|product guide|adapter API)/ : /\*\*规划\s*(API|功能手册|adapter API)/;
  for (const page of pages) {
    const file = path.join(docsRoot, locale, `${page}.md`);
    if (!marker.test(readFileSync(file, 'utf8'))) {
      plannedPageHits.push(path.relative(repoRoot, file));
    }
  }
}

if (plannedPageHits.length > 0) {
  throw new Error(`Planned API pages need a visible availability marker:\n${plannedPageHits.join('\n')}`);
}

for (const locale of ['en', 'zh']) {
  const rpcPath = path.join(docsRoot, locale, 'rpc.md');
  const rpc = readFileSync(rpcPath, 'utf8');
  const requiredRpcMarkers = [
    '// src/routes/rpc.ts',
    '// src/plugins/commflow-rpc.ts',
    'export default defineRoutes',
    'export default definePlugin'
  ];
  const missingRpcMarkers = requiredRpcMarkers.filter((marker) => !rpc.includes(marker));
  if (missingRpcMarkers.length > 0 || rpc.includes('export const rpcRoutes')) {
    throw new Error(`RPC VextJS example must keep route and plugin files separate in ${path.relative(repoRoot, rpcPath)}.`);
  }

  const vextPath = path.join(docsRoot, locale, 'vext-integration.md');
  const vext = readFileSync(vextPath, 'utf8');
  const currentVextMarkers = ['app.fetch.create()', "app.extend('userClient'"];
  const missingVextMarkers = currentVextMarkers.filter((marker) => !vext.includes(marker));
  const replacementBoundary = locale === 'en' ? 'does not replace `app.fetch`' : '不替换 `app.fetch`';
  if (missingVextMarkers.length > 0 || !vext.includes(replacementBoundary)) {
    throw new Error(`VextJS current-client alternative is incomplete in ${path.relative(repoRoot, vextPath)}.`);
  }
}

const finalUserPages = markdownFiles.filter((file) => {
  const normalized = file.replaceAll('\\', '/');
  return /\/docs\/(en|zh)\/(quick-start|manifest-api|transports|troubleshooting|doc-index|user-manual|runtime-guides|request|sse|rpc|socket|configuration|errors-and-retries|vext-integration)\.md$/.test(normalized);
});

const bannedNarrative = [
  /实现前需要冻结/,
  /后续\s*(RPC|request|SSE|socket).*应/,
  /用于后续实现和验收/,
  /must be frozen during implementation/i,
  /future `commflow` RPC should/i,
  /plugin that registers the server entry/i
];

const narrativeHits = [];
for (const file of finalUserPages) {
  const content = readFileSync(file, 'utf8');
  for (const pattern of bannedNarrative) {
    if (pattern.test(content)) {
      narrativeHits.push(`${path.relative(repoRoot, file)} :: ${pattern}`);
    }
  }
}

if (narrativeHits.length > 0) {
  throw new Error(`Final-user docs contain maintainer/planning narrative:\n${narrativeHits.join('\n')}`);
}

const allHtml = htmlFiles.map((file) => readFileSync(file, 'utf8')).join('\n');
const requiredRenderedText = [
  'Shared Capability Truth Matrix',
  'Transport Scenario Coverage Matrix',
  '能力适用真相矩阵',
  '协议场景覆盖矩阵',
  'The host route owns the RPC path',
  '宿主 route 负责 RPC 路径',
  `Current Release ${currentVersion}`,
  `当前发布版本 ${currentVersion}`,
  'Use A Dedicated VextJS Client Today',
  '今天先用 VextJS 的专用 client',
  'Documentation Index',
  '文档地图'
];

const missingText = requiredRenderedText.filter((text) => !allHtml.includes(text));
if (missingText.length > 0) {
  throw new Error(`Generated docs are missing required contract text:\n${missingText.join('\n')}`);
}

const navigationPatch = readFileSync(
  path.join(repoRoot, 'website', 'components', 'NavigationA11yPatch.tsx'),
  'utf8'
);
const obsoleteNavigationSelectors = [
  'rspress-sidebar',
  '[class*="sidebar" i]',
  "button.className.includes('active')"
];

const requiredNavigationPatchMarkers = [
  "const navScreenSelector = '.rp-nav-screen--open';",
  "event.key === 'Enter' || event.key === ' '",
  'event.stopPropagation();'
];

if (requiredNavigationPatchMarkers.some((marker) => !navigationPatch.includes(marker)) || obsoleteNavigationSelectors.some((selector) => navigationPatch.includes(selector))) {
  throw new Error('Mobile navigation accessibility patch must use the Rspress primary navigation panel, not a sidebar or stale button state.');
}

const hrefPattern = /\s(?:href|src)="([^"#?][^"#?]*)(?:[#?][^"]*)?"/g;
const brokenLinks = [];

function existsGeneratedPath(target) {
  if (existsSync(target)) return true;
  if (existsSync(`${target}.html`)) return true;
  if (existsSync(path.join(target, 'index.html'))) return true;
  return false;
}

for (const htmlFile of htmlFiles) {
  const html = readFileSync(htmlFile, 'utf8');
  const htmlDir = path.dirname(htmlFile);
  for (const match of html.matchAll(hrefPattern)) {
    const href = match[1];
    if (/^(https?:|mailto:|tel:|data:|javascript:)/i.test(href)) continue;
    if (href.startsWith('/static/') || href.startsWith('/commflow/static/')) continue;
    if (href.startsWith('/')) {
      const local = href.replace(/^\/commflow\/?/, '');
      const target = path.join(distRoot, local || 'index.html');
      if (!existsGeneratedPath(target)) brokenLinks.push(`${path.relative(distRoot, htmlFile)} -> ${href}`);
      continue;
    }
    const target = path.resolve(htmlDir, href);
    if (!existsGeneratedPath(target)) brokenLinks.push(`${path.relative(distRoot, htmlFile)} -> ${href}`);
  }
}

if (brokenLinks.length > 0) {
  throw new Error(`Broken generated links:\n${brokenLinks.join('\n')}`);
}

console.log(`Verified ${htmlFiles.length} generated HTML files and ${finalUserPages.length} final-user source pages.`);
