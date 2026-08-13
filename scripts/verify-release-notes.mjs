import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const packageJson = JSON.parse(readFileSync(path.join(repoRoot, 'package.json'), 'utf8'));
const changelog = readFileSync(path.join(repoRoot, 'CHANGELOG.md'), 'utf8');
const escapedVersion = packageJson.version.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const entryPattern = new RegExp(`^## \\[${escapedVersion}\\] - \\d{4}-\\d{2}-\\d{2}$`, 'm');
const entry = changelog.match(entryPattern);

if (!entry || entry.index === undefined) {
  throw new Error(`CHANGELOG.md is missing a dated entry for ${packageJson.version}.`);
}

const nextEntryIndex = changelog.indexOf('\n## ', entry.index + entry[0].length);
const entryBody = changelog.slice(entry.index, nextEntryIndex === -1 ? undefined : nextEntryIndex);

if (!/^[-*] /m.test(entryBody)) {
  throw new Error(`CHANGELOG.md entry ${packageJson.version} must contain at least one consumer-facing change.`);
}

console.log(`Verified release notes for ${packageJson.version}.`);
