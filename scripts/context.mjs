#!/usr/bin/env node
// Read observed project context and maintain the optional personal project index.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const store = path.join(os.homedir(), '.minder-web-studio');
const configFile = path.join(store, 'config.json');
const projectsFile = path.join(store, 'projects.jsonl');
const memoryFile = path.join(store, 'design-memory.jsonl');
const format = JSON.stringify({ _format: 1 }) + '\n';
const version = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version;
const omitted = new Set(['node_modules', '.git', '.minder-web-studio', 'dist', 'build', '.next', 'coverage']);
const styles = new Set(['.css', '.scss']);
const scripts = new Set(['.js', '.ts', '.jsx', '.tsx', '.cjs', '.mjs']);
const emptyTokens = () => ({ color: {}, type: {}, space: {}, radius: {} });

function config() {
  const defaults = { _format: 1, projects_home: path.join(os.homedir(), 'minder-web-studio-projects'),
    renderer: 'chrome-mcp', hook_enabled: false, auto_git_init: false };
  return fs.existsSync(configFile) ? { ...defaults, ...JSON.parse(fs.readFileSync(configFile, 'utf8')) } : defaults;
}

function readJsonl(file) {
  if (!fs.existsSync(file)) return [];
  return fs.readFileSync(file, 'utf8').split(/\r?\n/).filter((line) => line.trim())
    .map((line) => JSON.parse(line)).filter((row) => row && !row._format);
}

function projectDirectory(value) {
  const directory = fs.realpathSync(path.resolve(value ?? process.cwd()));
  if (!fs.statSync(directory).isDirectory()) throw new Error('Expected a project directory: ' + directory);
  return directory;
}

function* projectFiles(directory, includeSidecar = false, depth = 0) {
  if (depth > 6) return;
  for (const entry of fs.readdirSync(directory, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const child = path.join(directory, entry.name);
    if (entry.isFile()) yield child;
    else if (entry.isDirectory() && (!omitted.has(entry.name) || (includeSidecar && entry.name === '.minder-web-studio'))) {
      yield* projectFiles(child, includeSidecar, depth + 1);
    }
  }
}

function tokenKind(name, value) {
  if (/font|family/i.test(name)) return 'type';
  if (/radius|round/i.test(name)) return 'radius';
  if (/space|gap|pad|margin/i.test(name)) return 'space';
  if (/color|bg|ink|accent|brand|fg|surface|text/i.test(name) || /#|rgb|oklch|hsl/i.test(value)) return 'color';
  return null;
}

function cssDeclarations(source, file) {
  const text = source.replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, ' '));
  const declarations = [];
  const scopes = [];
  let start = 0, parentheses = 0;
  function flush(end) {
    const candidate = text.slice(start, end).trim();
    const declaration = candidate.match(/^(--[\w-]+)\s*:\s*([\s\S]+)$/);
    if (scopes.length && declaration) {
      const [, name, value] = declaration;
      declarations.push({ name, value: value.trim(), file, scope: scopes.join(' / '),
        base: scopes.length === 1 && /^(?::root|html)(?:\s*,\s*(?::root|html))*$/i.test(scopes[0]) });
    }
  }
  for (const match of text.matchAll(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|[(){};]/g)) {
    const [delimiter] = match;
    if (delimiter === '(') parentheses += 1;
    if (delimiter === ')') parentheses = Math.max(0, parentheses - 1);
    if (parentheses || !'{};'.includes(delimiter)) continue;
    if (delimiter === '{') scopes.push(text.slice(start, match.index).trim());
    else {
      flush(match.index);
      if (delimiter === '}') scopes.pop();
    }
    start = match.index + 1;
  }
  return declarations;
}

function baseTokenEvidence(declarations) {
  const valuesByName = new Map();
  for (const item of declarations) {
    if (!item.base) continue;
    const values = valuesByName.get(item.name) ?? new Set();
    values.add(item.value);
    valuesByName.set(item.name, values);
  }
  const tokens = emptyTokens(), conflicts = [];
  for (const [name, values] of valuesByName) {
    if (values.size > 1) {
      conflicts.push({ name, values: [...values] });
      continue;
    }
    const [value] = values;
    const kind = tokenKind(name, value);
    if (kind) tokens[kind][name] = value;
  }
  return { tokens, conflicts };
}

function themeEvidence(css, js, files) {
  const evidence = [];
  const add = (mechanism, file) => {
    if (!evidence.some((item) => item.mechanism === mechanism && item.file === file)) evidence.push({ mechanism, file });
  };
  const tailwind = files.find((file) => /(?:^|[/\\])tailwind\.config\.(js|ts|cjs|mjs)$/.test(file));
  if (tailwind) {
    const match = fs.readFileSync(tailwind, 'utf8').match(/\bdarkMode\s*:\s*['"](class|media|selector)['"]/);
    if (match) add('tailwind-' + match[1], tailwind);
  }
  for (const { file, text } of js) {
    const code = text.replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, '');
    if (/\b(?:from\s+|import\s*(?:\(\s*)?|require\(\s*)["']next-themes["']/.test(code)) add('next-themes', file);
  }
  for (const { file, text } of css) {
    if (/\[\s*data-theme\b/.test(text)) add('data-theme', file);
    if (/\(\s*prefers-color-scheme\s*:/.test(text)) add('color-scheme-media', file);
  }
  // Library/config evidence can coexist with its generated selectors.
  return { mechanism: evidence[0]?.mechanism ?? 'unknown', evidence };
}

const designSourcePatterns = [
  ['design-guide', /(?:^|\/)(?:design\.md|design-system\.md|design-systems?\/readme\.md)$/i],
  ['storybook-config', /(?:^|\/)\.storybook\/main\.[cm]?[jt]s$/i],
  ['storybook-manifest', /(?:^|\/)manifests\/components\.json$/i],
  ['custom-elements-manifest', /(?:^|\/)custom-elements(?:-manifest)?\.json$/i],
  ['component-config', /(?:^|\/)components\.json$/i],
  ['registry', /(?:^|\/)registry\.json$/i],
  ['tokens', /(?:^|\/)(?:tokens\.json|[^/]+\.tokens\.json|tokens\/(?:[^/]+\/)*[^/]+\.json)$/i],
];

function designSourceCandidates(directory, files) {
  return files.flatMap((file) => {
    const relative = path.relative(directory, file).split(path.sep).join('/');
    const match = designSourcePatterns.find(([, pattern]) => pattern.test(relative));
    return match ? [{ kind: match[0], file: relative }] : [];
  });
}

const summarySampleSize = 8;

function preview(items) {
  return { count: items.length, sample: items.slice(0, summarySampleSize) };
}

function summarizeCrawl(context) {
  return {
    view: 'summary',
    confidence: context.confidence,
    sources: context.sources,
    tokenNames: Object.fromEntries(Object.entries(context.tokens)
      .map(([kind, values]) => [kind, preview(Object.keys(values))])),
    declarations: {
      count: context.declarations.length,
      files: preview([...new Set(context.declarations.map(({ file }) => file))]),
    },
    conflicts: preview(context.conflicts.map(({ name }) => name)),
    theming: { mechanism: context.theming.mechanism, evidence: preview(context.theming.evidence) },
    designSourceCandidates: preview(context.designSourceCandidates),
    ...(context.fallback ? { fallback: context.fallback } : {}),
  };
}

function crawl(directory, options = {}) {
  const files = [...projectFiles(directory)];
  const read = (extensions) => files.filter((file) => extensions.has(path.extname(file).toLowerCase()))
    .map((file) => ({ file: path.relative(directory, file), text: fs.readFileSync(file, 'utf8') }));
  const css = read(styles), js = read(scripts);
  const declarations = css.flatMap(({ file, text }) => cssDeclarations(text, file));
  const { tokens, conflicts } = baseTokenEvidence(declarations);
  const theming = themeEvidence(css, js, files);
  theming.evidence = theming.evidence.map((item) => ({ ...item, file: path.isAbsolute(item.file)
    ? path.relative(directory, item.file) : item.file }));
  const sources = declarations.length ? ['css-vars'] : [];
  if (files.some((file) => /(?:^|[/\\])tailwind\.config\.(js|ts|cjs|mjs)$/.test(file))) sources.push('tailwind-config');
  const inferredColors = [...new Set([...css, ...js].flatMap(({ text }) =>
    [...text.matchAll(/#[\da-f]{6}\b/gi)].map(([value]) => value)))].slice(0, 8);
  const confidence = conflicts.length || (!declarations.length && (sources.length || inferredColors.length)) ? 'low'
    : declarations.length ? 'observed' : 'none';
  const context = { tokens, declarations, conflicts, theming, sources, confidence,
    designSourceCandidates: designSourceCandidates(directory, files),
    ...(confidence === 'none' || confidence === 'low' ? { fallback: 'Verify the relevant live token or component source before choosing styling.' } : {}),
    ...(!declarations.length && inferredColors.length ? { inferredColors } : {}) };
  return options.summary ? summarizeCrawl(context) : context;
}

function resume(directory, options = {}) {
  const sidecar = path.join(directory, '.minder-web-studio');
  if (!fs.existsSync(sidecar) || !fs.lstatSync(sidecar).isDirectory()) return { status: 'no-sidecar' };
  const design = path.join(sidecar, 'design-system.md'), stateFile = path.join(sidecar, 'state.json');
  if (!fs.existsSync(design) || !fs.lstatSync(design).isFile()) return { status: 'no-sidecar' };
  const state = fs.existsSync(stateFile) && fs.lstatSync(stateFile).isFile() ? JSON.parse(fs.readFileSync(stateFile, 'utf8')) : {};
  const context = crawl(directory);
  const recorded = new Map();
  for (const match of fs.readFileSync(design, 'utf8').matchAll(/(--[\w-]+)\s*:\s*([^\n;]+)/g)) {
    const [, token, value] = match;
    const values = recorded.get(token) ?? new Set();
    values.add(value.trim());
    recorded.set(token, values);
  }
  const base = Object.assign({}, ...Object.values(context.tokens));
  const drift = [];
  for (const [token, values] of recorded) {
    const live = base[token] ?? null;
    if (values.size !== 1 || !live || !values.has(live)) {
      drift.push({ token, sidecar: [...values].join(' | '), live,
        reason: !live ? 'not resolved as a base token in scanned sources' : 'recorded value differs or is scoped' });
    }
  }
  const versionMismatch = Boolean(state.skill_version && state.skill_version !== version);
  const action = versionMismatch || drift.length ? 'Verify the live source before using this sidecar.' : 'No drift found in scanned base tokens.';
  if (options.summary) {
    return { status: 'resumed', state: { id: state.id, skill_version: state.skill_version },
      drift: preview(drift.map(({ token, reason }) => ({ token, reason }))),
      versionMismatch, context: summarizeCrawl(context), action };
  }
  return { status: 'resumed', state, drift, versionMismatch, context, action };
}

function withStoreLock(work) {
  fs.mkdirSync(store, { recursive: true });
  const lock = path.join(store, 'write.lock');
  let descriptor;
  try { descriptor = fs.openSync(lock, 'wx'); }
  catch (error) {
    if (error.code === 'EEXIST') throw new Error('Personal registry is locked. Verify the writer before retrying.');
    throw error;
  }
  try { return work(); }
  finally {
    fs.closeSync(descriptor);
    fs.unlinkSync(lock);
  }
}

function writeRows(file, rows) {
  const temporary = fs.mkdtempSync(path.join(store, '.write-'));
  try {
    const candidate = path.join(temporary, 'rows.jsonl');
    fs.writeFileSync(candidate, format + rows.map((row) => JSON.stringify(row) + '\n').join(''));
    fs.renameSync(candidate, file);
  } finally { fs.rmSync(temporary, { recursive: true, force: true }); }
}

function register(directory, values, move) {
  const settings = config();
  return withStoreLock(() => {
    const projects = readJsonl(projectsFile);
    const samePath = (value) => {
      if (!value) return false;
      try { return projectDirectory(value) === directory; }
      catch { return path.resolve(value) === directory; }
    };
    const atDestination = projects.find((row) => samePath(row.path));
    const movedRecord = move ? projects.find((row) => row.id === move.id && row.path === move.path) : null;
    if (move && (!movedRecord || (atDestination && atDestination.id !== move.id))) {
      throw new Error('Personal registry changed or the move destination belongs to another project.');
    }
    const previous = movedRecord ?? atDestination;
    if (values.id && projects.some((row) => row.id === values.id && row !== previous)) {
      throw new Error('That project identity already belongs to a different path.');
    }
    const id = previous?.id ?? values.id ?? path.basename(directory) + '-' + Date.now().toString(36);
    const date = new Date().toISOString().slice(0, 10);
    const record = { ...previous, id, path: directory, skill_version: version, last_touched: date,
      created: previous?.created ?? date, name: values.name ?? previous?.name ?? path.basename(directory),
      slug: values.slug ?? previous?.slug ?? path.basename(directory),
      direction: values.direction ?? previous?.direction ?? null,
      register: values.register ?? previous?.register ?? null,
      brief_gist: values.brief ?? previous?.brief_gist ?? null };
    const design = { direction: record.direction, register: record.register, brief_gist: record.brief_gist,
      palette_hue: values.palette_hue ?? previous?.palette_hue ?? null,
      type_pairing: values.type_pairing ?? previous?.type_pairing ?? null };
    if (record.direction) {
      record.palette_hue = design.palette_hue;
      record.type_pairing = design.type_pairing;
    }
    const memory = record.direction && !move ? readJsonl(memoryFile) : null;
    const latest = memory?.findLast((row) => row.project_id === id);
    const changedDesign = memory && Object.entries(design).some(([key, value]) => latest?.[key] !== value);
    const nextMemory = changedDesign ? [...memory, { project_id: id, ...design, ts: Date.now() }] : null;
    writeRows(projectsFile, [...projects.filter((row) => row !== previous), record]);
    let memoryWarning;
    try { if (nextMemory) writeRows(memoryFile, nextMemory); }
    catch (error) { memoryWarning = error.message; }
    return { registered: id, projects_home: settings.projects_home,
      ...(memoryWarning ? { memoryWarning: 'The project was indexed. Design memory was not updated: ' + memoryWarning } : {}) };
  });
}

function resolveName(name) {
  const matches = readJsonl(projectsFile).filter((row) => row.name === name || row.slug === name);
  if (matches.length === 1) return { status: 'unique', project: matches[0] };
  return matches.length ? { status: 'multiple', matches } : { status: 'none' };
}

function similarity(first, second) {
  const words = (value) => new Set((value ?? '').normalize('NFC').toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []);
  const a = words(first), b = words(second);
  if (!a.size || !b.size) return 0;
  return [...a].filter((word) => b.has(word)).length / Math.sqrt(a.size * b.size);
}

function recent(brief, count) {
  const memory = readJsonl(memoryFile).slice(-50);
  const matches = brief ? memory.filter((row) => similarity(row.brief_gist, brief) >= 0.2) : memory;
  return { recent_directions: matches.map((row) => row.direction).filter(Boolean).slice(-count) };
}

function selfHeal(name) {
  const matches = resolveName(name);
  if (matches.status !== 'unique') return matches;
  const projectsHome = config().projects_home;
  const candidates = [];
  if (fs.existsSync(projectsHome)) {
    const home = projectDirectory(projectsHome);
    for (const file of projectFiles(home, true)) {
      if (path.basename(file) !== 'state.json' || path.basename(path.dirname(file)) !== '.minder-web-studio') continue;
      try {
        if (JSON.parse(fs.readFileSync(file, 'utf8')).id === matches.project.id) {
          candidates.push(path.dirname(path.dirname(file)));
        }
      } catch (error) {
        if (!(error instanceof SyntaxError)) throw error;
      }
    }
  }
  if (candidates.length === 1) {
    register(candidates[0], {}, matches.project);
    return { status: 'relinked', path: candidates[0] };
  }
  return { status: candidates.length ? 'multiple' : 'none', candidates };
}

const contexts = { config, crawl, resume, register, resolve: resolveName, recent, 'self-heal': selfHeal };
const flags = { register: new Set(['id', 'name', 'slug', 'direction', 'register', 'brief', 'palette_hue', 'type_pairing']),
  recent: new Set(['similar', 'n']) };

function main() {
  const [command, ...args] = process.argv.slice(2);
  if (!Object.hasOwn(contexts, command)) throw new Error('Use config, crawl, resume, register, resolve, recent or self-heal.');
  const values = {}, positions = [];
  for (let index = 0; index < args.length; index += 1) {
    const item = args[index];
    if (!item.startsWith('--')) positions.push(item);
    else if (item === '--summary' && ['crawl', 'resume'].includes(command)) values.summary = true;
    else {
      const key = item.slice(2), value = args[++index];
      if (!flags[command]?.has(key) || value === undefined || value.startsWith('--')) throw new Error('Invalid option: ' + item);
      values[key] = value;
    }
  }
  const [target] = positions;
  if (positions.length > 1 || (target && ['recent', 'config'].includes(command))) throw new Error('Unexpected positional input.');
  if (['crawl', 'resume', 'register'].includes(command)) return contexts[command](projectDirectory(target), values);
  if (command === 'recent') {
    const count = Number(values.n ?? 5);
    if (!Number.isSafeInteger(count) || count < 1) throw new Error('--n must be a positive integer.');
    return recent(values.similar, count);
  }
  if (command !== 'config' && !target) throw new Error('Provide a project name.');
  return contexts[command](target);
}

try {
  process.stdout.write(JSON.stringify(main(), null, 2) + '\n');
} catch (error) {
  process.stderr.write('Web Studio context: ' + error.message + '\n');
  process.exitCode = 2;
}
