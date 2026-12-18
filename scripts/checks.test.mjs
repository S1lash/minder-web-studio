import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const helper = (name) => fileURLToPath(new URL(name, import.meta.url));

function fixture(t) {
  const directory = mkdtempSync(join(tmpdir(), 'web studio contract '));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  return (name, content) => {
    const file = join(directory, name);
    writeFileSync(file, content);
    return file;
  };
}

function run(name, ...args) {
  return spawnSync(process.execPath, [helper(name), ...args], { encoding: 'utf8' });
}

test('normal lint commands scan the first and sole target', (t) => {
  const file = fixture(t);
  const issue = file('bad.css', 'body { width: 100vw; }');
  const good = file('good.css', 'body { width: 100%; }');
  assert.equal(run('lint.mjs', issue).status, 0);
  assert.match(run('lint.mjs', issue).stdout, /full-vw/);
  assert.match(run('lint.mjs', issue, good).stdout, /full-vw/);
});

test('literal checks allow valid typography, black and audience-specific copy', (t) => {
  const file = fixture(t);
  const css = file('brand.css', 'body { color: #000; font-family: Inter, sans-serif; }');
  const code = file('strings.js', 'export const label = "Inter";');
  const html = file('copy.html', '<h1>Elevate</h1><p>SYSTEM // 2026</p>');
  const result = run('lint.mjs', '--json', css, code, html);
  assert.equal(result.status, 0);
  assert.deepEqual(JSON.parse(result.stdout), []);
});

test('lint reports requested checks that cannot run and uses the declared contrast role', (t) => {
  const file = fixture(t);
  const plan = file('plan.md', 'large: #888 on #fff\nui: #888 on #fff\n');
  assert.equal(run('lint.mjs', '--plan', plan).status, 0);
  writeFileSync(plan, 'text: fg: #eee / bg: #fff\n');
  assert.equal(run('lint.mjs', '--plan', plan).status, 1);
  writeFileSync(plan, 'text: rgba(0, 0, 0, 0) on #fff\n');
  assert.equal(run('lint.mjs', '--plan', plan).status, 1);
  writeFileSync(plan, 'text: #000 on #ffffff00\n');
  assert.equal(run('lint.mjs', '--plan', plan).status, 2);
  writeFileSync(plan, 'No color pair was declared.\n');
  assert.equal(run('lint.mjs', '--plan', plan).status, 2);
  assert.equal(run('lint.mjs', '--plan', plan + '.missing').status, 2);
});

test('lint detects literal JSX image and focus issues and a simple unlabeled HTML field', (t) => {
  const file = fixture(t);
  const jsx = file('component.tsx', 'export const Picture = () => <img src="/a.png" tabIndex={2} />;');
  const html = file('form.html', '<form><input id="email" type="email"><button>Go</button></form>');
  const good = file('labeled.html', '<form><label>Email <input type="email"></label><input aria-label="City"></form>');
  const result = run('lint.mjs', '--json', jsx, html, good);
  assert.equal(result.status, 1);
  assert.deepEqual(JSON.parse(result.stdout).map(({ rule }) => rule).sort(),
    ['field-label', 'img-alt', 'img-dims', 'positive-tabindex']);
});

test('image checks recognize Vue bindings and Svelte attribute shorthand', (t) => {
  const file = fixture(t);
  const vue = file('picture.vue', '<template><img :src="photo" v-bind:alt="description" :width="w" :height="h"></template>');
  const svelte = file('picture.svelte', '<img {src} {alt} {width} {height}>');
  const unresolved = file('bound.vue', '<template><img v-bind="picture"></template>');
  const missing = file('missing.vue', '<template><img :src="photo" :width="w" :height="h"></template>');
  const supported = run('lint.mjs', '--json', vue, svelte, unresolved);
  assert.equal(supported.status, 0);
  assert.deepEqual(JSON.parse(supported.stdout).map(({ rule }) => rule), ['img-alt-unresolved']);
  const invalid = run('lint.mjs', '--json', missing);
  assert.equal(invalid.status, 1);
  assert.deepEqual(JSON.parse(invalid.stdout).map(({ rule }) => rule), ['img-alt']);
});

test('crawl keeps base, conditional, and unrecognized theme evidence distinct', (t) => {
  const file = fixture(t);
  const css = file('theme.css', ':root{--surface:#fff;--font-ui:Inter,sans-serif}\n[data-theme="dark"] {--surface:#121212}\n');
  file('component.js', "import { ThemeProvider } from '@mui/material/styles';");
  const result = run('context.mjs', 'crawl', join(css, '..'));
  const data = JSON.parse(result.stdout);
  assert.equal(data.tokens.color['--surface'], '#fff');
  assert.equal(data.tokens.type['--font-ui'], 'Inter,sans-serif');
  assert.equal(data.theming.mechanism, 'data-theme');
  assert.deepEqual(data.declarations.filter((entry) => entry.name === '--surface').map(({ value }) => value),
    ['#fff', '#121212']);
  assert.equal(run('context.mjs', 'crawl', css).status, 2);
});

test('crawl surfaces design system source candidates across ecosystems without claiming token evidence', (t) => {
  const file = fixture(t);
  const root = join(file('DESIGN.md', '# Local design guide'), '..');
  mkdirSync(join(root, '.storybook'));
  mkdirSync(join(root, 'manifests'));
  mkdirSync(join(root, 'design-system'));
  mkdirSync(join(root, 'node_modules'));
  file('.storybook/main.ts', '');
  file('manifests/components.json', '{}');
  file('custom-elements.json', '{}');
  file('registry.json', '{}');
  file('components.json', '{}');
  file('theme.tokens.json', '{}');
  file('design-system/README.md', '# Usage');
  file('node_modules/DESIGN.md', '# Dependency');
  file('notes.md', 'An unrelated note.');
  const result = run('context.mjs', 'crawl', root);
  assert.equal(result.status, 0);
  const data = JSON.parse(result.stdout);
  assert.equal(data.confidence, 'none');
  assert.deepEqual(data.designSourceCandidates.map(({ kind, file }) => [kind, file]).sort(), [
    ['component-config', 'components.json'],
    ['custom-elements-manifest', 'custom-elements.json'],
    ['design-guide', 'DESIGN.md'],
    ['design-guide', 'design-system/README.md'],
    ['registry', 'registry.json'],
    ['storybook-config', '.storybook/main.ts'],
    ['storybook-manifest', 'manifests/components.json'],
    ['tokens', 'theme.tokens.json'],
  ].sort());
});

test('summary preserves discovery counts and bounds output while full evidence remains available', (t) => {
  const file = fixture(t);
  const source = Array.from({ length: 2000 }, (_, index) => `--item-color-${index}: #123456;`).join('');
  const root = join(file('theme.css', ':root{' + source + '}'), '..');
  file('DESIGN.md', '# Guide');
  const full = JSON.parse(run('context.mjs', 'crawl', root).stdout);
  const result = run('context.mjs', 'crawl', root, '--summary');
  assert.equal(result.status, 0);
  const summary = JSON.parse(result.stdout);
  assert.equal(full.declarations.length, 2000);
  assert.equal(summary.declarations.count, 2000);
  assert.equal(summary.tokenNames.color.count, 2000);
  assert.equal(summary.designSourceCandidates.count, 1);
  assert.ok(summary.tokenNames.color.sample.length < 2000);
  assert.ok(result.stdout.length < 5000);

  mkdirSync(join(root, '.minder-web-studio'));
  file('.minder-web-studio/design-system.md', '--item-color-0: #ff0000\n');
  const resumed = JSON.parse(run('context.mjs', 'resume', root, '--summary').stdout);
  assert.equal(resumed.drift.count, 1);
  assert.equal(resumed.context.declarations.count, 2000);
});

test('resume surfaces changed and removed tokens and ignores nested symlinks', (t) => {
  const file = fixture(t);
  const base = join(file('theme.css', ':root { --font-ui: Georgia; }'), '..');
  mkdirSync(join(base, '.minder-web-studio'));
  file('.minder-web-studio/design-system.md', '--font-ui: Inter\n--old-color: #444\n');
  mkdirSync(join(base, 'outside'));
  file('outside/unrelated.css', ':root { --outside-color: #424242; }');
  mkdirSync(join(base, 'app'));
  file('app/theme.css', ':root { --font-ui: Georgia; }');
  mkdirSync(join(base, 'app/.minder-web-studio'));
  file('app/.minder-web-studio/design-system.md', '--font-ui: Inter\n--old-color: #444\n');
  symlinkSync(join(base, 'outside'), join(base, 'app', 'outside-link'), process.platform === 'win32' ? 'junction' : 'dir');
  const resume = JSON.parse(run('context.mjs', 'resume', join(base, 'app')).stdout);
  assert.deepEqual(resume.drift.map(({ token }) => token).sort(), ['--font-ui', '--old-color']);
  const crawl = JSON.parse(run('context.mjs', 'crawl', join(base, 'app')).stdout);
  assert.equal(crawl.tokens.color['--outside-color'], undefined);
});

test('registry keeps identities, matches Unicode, and refuses an ID collision', (t) => {
  const file = fixture(t);
  const profile = file('profile.mjs', '');
  const directory = join(profile, '..');
  writeFileSync(profile, 'import os from "node:os"; os.homedir = () => ' + JSON.stringify(directory) + ';');
  const context = (...args) => spawnSync(process.execPath, ['--import', profile, helper('context.mjs'), ...args], { encoding: 'utf8' });
  const store = join(directory, '.minder-web-studio');
  mkdirSync(store);
  mkdirSync(join(directory, 'one'));
  mkdirSync(join(directory, 'two'));
  const one = join(directory, 'one'), two = join(directory, 'two');
  assert.equal(context('register', one, '--id', 'one', '--name', 'Queue', '--direction', 'minimalist',
    '--brief', 'Очередь заявок оператора').status, 0);
  assert.equal(context('register', two, '--id', 'one').status, 2);
  assert.deepEqual(JSON.parse(context('recent', '--similar', 'Очередь заявок оператора').stdout).recent_directions,
    ['minimalist']);
  assert.equal(JSON.parse(context('resolve', 'Queue').stdout).project.id, 'one');
  mkdirSync(join(two, '.minder-web-studio'));
  writeFileSync(join(two, '.minder-web-studio/state.json'), '{"id":"one"}');
  writeFileSync(join(store, 'config.json'), JSON.stringify({ projects_home: directory }));
  assert.equal(JSON.parse(context('self-heal', 'Queue').stdout).status, 'relinked');
  assert.equal(JSON.parse(context('resolve', 'Queue').stdout).project.path, realpathSync(two));
  writeFileSync(join(store, 'config.json'), '{');
  assert.equal(context('register', one, '--name', 'Another queue').status, 2);
  assert.equal(JSON.parse(context('resolve', 'Another queue').stdout).status, 'none');
});

test('literal source findings keep their line and flag dangling form labels', (t) => {
  const file = fixture(t);
  const html = file('page.html', [
    '<script>',
    'const heading = "Queue";',
    '</script>',
    '<input title="Name">',
    '<input aria-labelledby="unknown">',
    '<script>',
    'document.querySelector("main").innerHTML = heading;',
    '</script>',
  ].join('\n'));
  const result = run('lint.mjs','--json', html);
  assert.equal(result.status, 1);
  assert.deepEqual(JSON.parse(result.stdout).map(({rule, line}) => [rule, line]).sort(),
    [['field-label', 4], ['field-label', 5], ['innerHTML-dynamic', 7]]);
});

test('Claude installation renders family commands and preserves an unrelated entry', (t) => {
  const config = join(fixture(t)('config-marker', ''), '..', 'claude-config');
  const install = (...args) => spawnSync(process.execPath, [helper('install-claude.mjs'), ...args], {
    encoding: 'utf8', env: { ...process.env, CLAUDE_CONFIG_DIR: config },
  });
  const windows = process.platform === 'win32';
  const mainName = windows ? 'minder-web-studio-skill' : 'minder:web-studio';
  const reviewName = windows ? 'minder-web-studio-motion-review-skill' : 'minder:web-studio:motion-review';
  const main = join(config, 'skills', mainName);
  const review = join(config, 'skills', reviewName);
  mkdirSync(review, { recursive: true });
  writeFileSync(join(review, 'SKILL.md'), 'unmanaged example\n');
  assert.equal(install().status, 1);
  assert.equal(existsSync(main), false);
  assert.equal(readFileSync(join(review, 'SKILL.md'), 'utf8'), 'unmanaged example\n');
  rmSync(review, { recursive: true });
  const first = install();
  assert.equal(first.status, 0, first.stderr);
  assert.match(readFileSync(join(main, 'SKILL.md'), 'utf8'), /^name: minder:web-studio$/m);
  assert.match(readFileSync(join(review, 'SKILL.md'), 'utf8'), /^name: minder:web-studio:motion-review$/m);
  assert(existsSync(join(realpathSync(main), '../../scripts/context.mjs')));
  assert(existsSync(join(realpathSync(review), '../minder-web-studio/reference/motion.md')));
  assert.equal(install('--check').status, 0);
  assert.equal(install().status, 0);
  const altered = join(main, 'reference/design-system.md');
  writeFileSync(altered, 'changed snapshot\n');
  assert.equal(install('--check').status, 1);
  assert.equal(install().status, 1);
  assert.equal(readFileSync(altered, 'utf8'), 'changed snapshot\n');
});
