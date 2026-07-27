import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';

const repoRoot = process.cwd();
const distRoot = path.join(repoRoot, 'website', 'dist');
const docsRoot = path.join(repoRoot, 'docs');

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
  'zh/request-preview.html'
];

const missingRoutes = requiredRoutes.filter((route) => !existsSync(path.join(distRoot, route)));
if (missingRoutes.length > 0) {
  throw new Error(`Missing generated routes:\n${missingRoutes.join('\n')}`);
}

const finalUserPages = markdownFiles.filter((file) => {
  const normalized = file.replaceAll('\\', '/');
  return /\/docs\/(en|zh)\/(user-manual|runtime-guides|request|sse|rpc|socket|configuration|errors-and-retries|vext-integration)\.md$/.test(normalized);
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
  'Host route owns the RPC path',
  '宿主 route 拥有 RPC 路径'
];

const missingText = requiredRenderedText.filter((text) => !allHtml.includes(text));
if (missingText.length > 0) {
  throw new Error(`Generated docs are missing required contract text:\n${missingText.join('\n')}`);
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
