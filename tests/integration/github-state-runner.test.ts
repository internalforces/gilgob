import { spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { expect, it } from 'vitest';

const runner = 'scripts/test-github-states.mjs';
const fixture = 'tests/fixtures/github/state-cache.json';
const outputs = ['dist', '.cache', '.astro', 'node_modules/.vite', 'node_modules/.astro', 'test-results'];

// Stand in for Playwright to force a mid-run failure and inspect the working tree during each build.
const fakeCli = `
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const { GITHUB_EXPECT_STATE: state, ROOT, TMPDIR, FAIL_AT } = process.env;
if (process.env.GITHUB_TOKEN !== '' || !process.cwd().startsWith(TMPDIR + '/')) process.exit(2);
let cache = 'empty';
if (existsSync('.cache/github-stats.json')) {
  const { fetchedAt } = JSON.parse(readFileSync('.cache/github-stats.json', 'utf8'));
  cache = Date.now() - Date.parse(fetchedAt) > 12 * 60 * 60 * 1000 ? 'stale' : 'ready';
}
for (const path of ${JSON.stringify(outputs)}) {
  mkdirSync(path, { recursive: true });
  writeFileSync(join(path, 'marker'), state);
  if (readFileSync(join(ROOT, path, 'marker'), 'utf8') !== 'original') process.exit(3);
}
appendFileSync(join(ROOT, 'runs'), state + '/' + cache + '\\n');
if (state === FAIL_AT) process.exit(1);
writeFileSync(process.env.PLAYWRIGHT_JSON_OUTPUT_FILE, JSON.stringify({
  stats: { expected: 1, skipped: 0, unexpected: 0, flaky: 0 },
}));
`;

it.each([
  { scenario: 'success', failAt: '', expected: ['empty', 'ready', 'stale'], status: 0 },
  { scenario: 'ready failure', failAt: 'ready', expected: ['empty', 'ready'], status: 1 },
])('keeps repository outputs intact and cleans up after $scenario', ({ failAt, expected, status }) => {
  const root = realpathSync(mkdtempSync(join(tmpdir(), 'github-state-runner-test-')));
  const repo = join(root, 'repo');
  const scratch = join(root, 'scratch');
  try {
    mkdirSync(scratch);
    for (const path of [...outputs, 'content', 'public', 'src', 'tests/e2e', 'node_modules/@playwright/test']) {
      mkdirSync(join(repo, path), { recursive: true });
    }
    for (const path of outputs) writeFileSync(join(repo, path, 'marker'), 'original');
    for (const path of [runner, fixture, 'package.json', 'astro.config.mjs', 'tsconfig.json', 'playwright.config.ts']) {
      mkdirSync(dirname(join(repo, path)), { recursive: true });
      cpSync(path, join(repo, path));
    }
    const playwright = join(repo, 'node_modules/@playwright/test');
    writeFileSync(join(playwright, 'package.json'), JSON.stringify({ exports: { './cli': './cli.mjs' } }));
    writeFileSync(join(playwright, 'cli.mjs'), fakeCli);

    const result = spawnSync(process.execPath, [runner], {
      cwd: repo, timeout: 15_000, encoding: 'utf8',
      env: { ...process.env, ROOT: repo, TMPDIR: scratch, FAIL_AT: failAt, GITHUB_TOKEN: 'test-only' },
    });
    expect(result.status, result.stderr).toBe(status);
    expect(readFileSync(join(repo, 'runs'), 'utf8').trim().split('\n')).toEqual(expected.map((state) => `${state}/${state}`));
    for (const path of outputs) expect(readFileSync(join(repo, path, 'marker'), 'utf8')).toBe('original');
    expect(readdirSync(scratch)).toEqual([]);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
