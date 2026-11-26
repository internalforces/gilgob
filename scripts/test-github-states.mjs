import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { cpSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const fixture = JSON.parse(readFileSync(join(root, 'tests/fixtures/github/state-cache.json'), 'utf8'));
const cli = fileURLToPath(import.meta.resolve('@playwright/test/cli'));
const work = mkdtempSync(join(tmpdir(), 'gilgob-github-states-'));
let child;
let interrupted;

function prepareWorkspace() {
  const inputs = [
    'package.json', 'astro.config.mjs', 'tsconfig.json', 'playwright.config.ts',
    'content', 'public', 'src', 'scripts', 'tests/e2e',
  ];
  for (const path of inputs) {
    cpSync(join(root, path), join(work, path), {
      recursive: true,
      filter: (source) => basename(source) !== '.obsidian',
    });
  }
  // Share installed packages and executables, but let Astro and Vite write their own caches.
  mkdirSync(join(work, 'node_modules'));
  for (const name of readdirSync(join(root, 'node_modules'))) {
    if (!name.startsWith('.') || name === '.bin') {
      symlinkSync(join(root, 'node_modules', name), join(work, 'node_modules', name), 'dir');
    }
  }
  mkdirSync(join(work, '.cache'));
}

function interrupt(signal) {
  interrupted = signal;
  child?.kill('SIGINT'); // Let Playwright stop its workers and preview server before cleanup.
}

async function runState(state) {
  if (state !== 'empty') {
    const age = state === 'stale' ? 24 * 60 * 60 * 1000 : 0;
    const fetchedAt = new Date(Date.now() - age);
    const shift = fetchedAt.getTime() - Date.parse(fixture.fetchedAt);
    const events = fixture.events.map((event) => ({
      ...event, createdAt: new Date(Date.parse(event.createdAt) + shift).toISOString(),
    }));
    writeFileSync(join(work, '.cache/github-stats.json'), JSON.stringify({ ...fixture, fetchedAt, events }));
  }
  const spec = state === 'empty' ? 'github-empty-state' : 'github-fixture-state';
  const report = join(work, state + '.json');
  console.log(`\nGitHub 상태 테스트 [${state}]`);
  child = spawn(process.execPath, [
    cli, 'test', `tests/e2e/${spec}.spec.ts`, '--workers=1', '--retries=0',
    '--reporter=list,json',
  ], {
    cwd: work,
    stdio: 'inherit',
    env: {
      ...process.env,
      CI: '1',
      GITHUB_TOKEN: '',
      GITHUB_EXPECT_STATE: state,
      PLAYWRIGHT_JSON_OUTPUT_FILE: report,
    },
  });
  const [code, signal] = await once(child, 'close');
  child = undefined;
  if (interrupted || code !== 0) throw new Error(`${state}: Playwright 종료 (${interrupted || signal || code})`);
  const { stats } = JSON.parse(readFileSync(report, 'utf8'));
  if (stats.expected !== 1 || stats.skipped || stats.unexpected || stats.flaky) {
    throw new Error(`${state}: 해당 상태의 테스트 1개가 통과해야 합니다.`);
  }
}

try {
  for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.on(signal, interrupt);
  prepareWorkspace();
  for (const state of ['empty', 'ready', 'stale']) await runState(state);
} finally {
  rmSync(work, { recursive: true, force: true });
}
