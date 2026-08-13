import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const packageJson = JSON.parse(readFileSync(path.join(repoRoot, 'package.json'), 'utf8'));
const workspaceRoot = mkdtempSync(path.join(tmpdir(), 'commflow-packed-consumer-'));
const consumerRoot = path.join(workspaceRoot, 'consumer');
const npmCommand = process.platform === 'win32' ? 'npm.cmd' : 'npm';

function run(command, args, cwd) {
  const result = spawnSync(command, args, {
    cwd,
    encoding: 'utf8',
    shell: process.platform === 'win32'
  });

  if (result.status !== 0) {
    throw new Error([
      `${command} ${args.join(' ')} failed in ${cwd}.`,
      result.error?.message,
      result.stdout,
      result.stderr
    ].filter(Boolean).join('\n'));
  }

  return result.stdout.trim();
}

const packOutput = run(npmCommand, [
  'pack',
  '--json',
  '--pack-destination',
  workspaceRoot
], repoRoot);
const packedPackages = JSON.parse(packOutput);

if (!Array.isArray(packedPackages) || packedPackages.length !== 1) {
  throw new Error(`Expected one packed package, received: ${packOutput}`);
}

const tarballPath = path.join(workspaceRoot, packedPackages[0].filename);
if (!existsSync(tarballPath)) {
  throw new Error(`npm pack did not create ${tarballPath}.`);
}

mkdirSync(consumerRoot, { recursive: true });
writeFileSync(path.join(consumerRoot, 'package.json'), `${JSON.stringify({
  name: 'commflow-packed-consumer-check',
  private: true,
  type: 'module'
}, null, 2)}\n`);

run(npmCommand, [
  'install',
  '--ignore-scripts',
  '--no-audit',
  '--no-fund',
  '--offline',
  '--package-lock=false',
  tarballPath
], consumerRoot);

writeFileSync(path.join(consumerRoot, 'verify.mjs'), `
import createCommflowManifest, {
  COMMFLOW_CHANNELS,
  createCommflowManifest as createNamedCommflowManifest
} from 'commflow';
import installedPackage from 'commflow/package.json' with { type: 'json' };

const expectedVersion = process.argv[2];
const expectedChannels = ['request', 'sse', 'rpc', 'socket'];
const defaultManifest = createCommflowManifest();
const namedManifest = createNamedCommflowManifest();

if (installedPackage.name !== 'commflow' || installedPackage.version !== expectedVersion) {
  throw new Error('The installed package metadata does not match the packed release.');
}

if (defaultManifest.name !== 'commflow' || namedManifest.name !== 'commflow') {
  throw new Error('The default or named manifest export is not usable from the packed package.');
}

if (JSON.stringify(COMMFLOW_CHANNELS) !== JSON.stringify(expectedChannels)) {
  throw new Error('Unexpected channel exports: ' + JSON.stringify(COMMFLOW_CHANNELS));
}

console.log('packed consumer import ok');
`.trimStart());

run(process.execPath, ['verify.mjs', packageJson.version], consumerRoot);
console.log(`Verified packed consumer install in ${workspaceRoot}.`);
