#!/usr/bin/env node
// Check literal source signals and explicitly declared opaque/compositable contrast pairs.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));

function loadBans() {
  return JSON.parse(fs.readFileSync(path.join(HERE, '..', 'skills', 'minder-web-studio', 'bans.json'), 'utf8'));
}

function srgbToLinear(c) {
  const x = c / 255;
  return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
}

// OKLCH → linear sRGB → sRGB (Björn Ottosson's oklab). L in 0..1, C chroma, H degrees.
function oklchToRgb(L, C, Hdeg) {
  const h = (Hdeg * Math.PI) / 180;
  const a = C * Math.cos(h);
  const b = C * Math.sin(h);
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;
  const l = l_ ** 3, m = m_ ** 3, s = s_ ** 3;
  let r = +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  let g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  let bl = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;
  if ([r, g, bl].some((v) => v < -0.000001 || v > 1.000001)) return null;
  const lin2srgb = (x) => {
    const v = x <= 0.0031308 ? 12.92 * x : 1.055 * Math.pow(Math.max(x, 0), 1 / 2.4) - 0.055;
    return Math.max(0, Math.min(1, v)) * 255;
  };
  return [lin2srgb(r), lin2srgb(g), lin2srgb(bl)];
}

function rgba(source) {
  const text = source.trim();
  if (/^#[\da-f]{3,8}$/i.test(text)) {
    let hex = text.slice(1);
    if (hex.length === 3 || hex.length === 4) hex = [...hex].map((c) => c + c).join('');
    if (hex.length !== 6 && hex.length !== 8) return null;
    const values = hex.match(/../g).map((pair) => parseInt(pair, 16));
    return [...values.slice(0, 3), (values[3] ?? 255) / 255];
  }
  const fn = text.match(/^(rgba?|oklch)\(([^()]*)\)$/i);
  if (!fn) return null;
  const parts = fn[2].trim().split(/[\s,\/]+/);
  if (parts.length < 3 || parts.length > 4 ||
      !parts.every((part) => /^-?(?:\d+(?:\.\d+)?|\.\d+)%?$/.test(part))) return null;
  const percent = (part, max = 1) => part.endsWith('%') ? parseFloat(part) * max / 100 : Number(part);
  const [first, second, third, alpha = '1'] = parts;
  const opacity = percent(alpha);
  if (opacity < 0 || opacity > 1) return null;
  if (fn[1].toLowerCase() === 'oklch') {
    const lightness = percent(first), chroma = percent(second, 0.4), hue = Number(third);
    if (lightness < 0 || lightness > 1 || chroma < 0 || !Number.isFinite(hue)) return null;
    const rgb = oklchToRgb(lightness, chroma, hue);
    return rgb ? [...rgb, opacity] : null;
  }
  const rgb = parts.slice(0, 3).map((part) => percent(part, 255));
  return rgb.every((value) => value >= 0 && value <= 255) ? [...rgb, opacity] : null;
}

function luminance([r, g, b]) {
  return 0.2126 * srgbToLinear(r) + 0.7152 * srgbToLinear(g) + 0.0722 * srgbToLinear(b);
}

function contrastRatio(foreground, background) {
  const fg = rgba(foreground), bg = rgba(background);
  if (!fg || !bg || bg[3] !== 1) return null;
  const composed = fg.slice(0, 3).map((channel, index) => channel * fg[3] + bg[index] * (1 - fg[3]));
  const first = luminance(composed), second = luminance(bg);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

const skipFolders = new Set(['node_modules', '.git', '.minder-web-studio', 'dist', 'build', '.next', 'coverage']);
const markups = new Set(['.html', '.htm', '.svg', '.vue', '.svelte', '.jsx', '.tsx']);
const scriptMarkup = new Set(['.vue', '.svelte', '.jsx', '.tsx']);
const supported = new Set([...markups, '.css', '.js', '.ts', '.mjs', '.cjs']);
const incomplete = new Set(['contrast-none', 'contrast-unparsed']);

function collect(target, files, explicit = true) {
  const stat = fs.lstatSync(target);
  if (stat.isSymbolicLink() && !explicit) return;
  const resolved = explicit ? fs.realpathSync(target) : target;
  const actual = explicit ? fs.statSync(resolved) : stat;
  if (actual.isDirectory()) {
    if (explicit || !skipFolders.has(path.basename(resolved))) {
      for (const name of fs.readdirSync(resolved).sort()) collect(path.join(resolved, name), files, false);
    }
  } else if (actual.isFile() && supported.has(path.extname(resolved).toLowerCase())) {
    files.add(resolved);
  } else if (explicit) {
    throw new Error('Unsupported source file: ' + target);
  }
}

function lineOf(text, index) {
  return text.slice(0, index).split('\n').length;
}

function eraseComments(text, pattern) {
  return text.replace(pattern, (match) => match.replace(/[^\r\n]/g, ' '));
}

function attribute(tag, name) {
  const match = tag.match(new RegExp('(?:^|\\s)' + name + '\\s*=\\s*(?:"([^"]*)"|\\x27([^\\x27]*)\\x27|\\{([^{}]*)\\}|([^\\s>/]+))', 'i'));
  return match ? (match[1] ?? match[2] ?? match[3] ?? match[4]) : null;
}

function scan(file, bans) {
  const text = fs.readFileSync(file, 'utf8');
  const extension = path.extname(file).toLowerCase();
  const isMarkup = markups.has(extension);
  const kind = extension === '.css' ? 'css' : isMarkup ? 'html' : 'js';
  const source = eraseComments(text, /<!--[\s\S]*?-->|\/\*[\s\S]*?\*\//g);
  const findings = [];
  const add = (severity, rule, message, index) => findings.push({file, line: lineOf(text, index), severity, rule, message});
  const scripts = scriptMarkup.has(extension) || kind === 'js' ? [{ text: source, offset: 0 }]
    : kind === 'html' ? [...source.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)]
      .map((match) => ({ text: match[1], offset: match.index + match[0].indexOf('>') + 1 })) : [];
  for (const rule of bans.regexRules) {
    if (rule.id === 'positive-tabindex') continue;
    const inputs = rule.on.includes(kind) ? [{ text: source, offset: 0 }]
      : rule.on.includes('js') ? scripts : [];
    for (const input of inputs) {
      for (const match of input.text.matchAll(new RegExp(rule.pattern, 'g'))) {
        add(rule.severity, rule.id, rule.message, input.offset + match.index);
      }
    }
  }
  for (const match of source.matchAll(/(?:font-family|fontFamily|--font[\w-]*)\s*:\s*([^;}\n]+)/gi)) {
    const names = match[1].split(',').map((value) => value.trim().replace(/^['"]|['"]$/g, ''));
    const flagged = bans.fonts.banned.find((font) => names.some((name) => name.toLowerCase() === font.toLowerCase()));
    if (flagged) add(bans.fonts.severity, 'banned-font', bans.fonts.message + ' (' + flagged + ')', match.index);
  }
  if (!isMarkup) return findings;
  const markup = eraseComments(source, /<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi);
  const tags = [...markup.matchAll(/<([a-z][\w-]*)\b(?:[^>"']|"[^"]*"|'[^']*')*>/gi)];
  const labelIds = new Set(tags.filter((tag) => tag[1].toLowerCase() === 'label')
    .map((tag) => attribute(tag[0], 'for') ?? attribute(tag[0], 'htmlFor')).filter(Boolean));
  const ids = new Set(tags.map((tag) => attribute(tag[0], 'id')).filter(Boolean));
  const labels = [...markup.matchAll(/<label\b[^>]*>[\s\S]*?<\/label>/gi)];
  const tabindex = bans.regexRules.find((rule) => rule.id === 'positive-tabindex');
  for (const tag of tags) {
    const name = tag[1].toLowerCase();
    const [raw] = tag;
    const index = tag.index;
    const tabIndex = attribute(raw, 'tabindex')?.trim();
    if (tabindex && tabIndex !== undefined && /^\+?\d+$/.test(tabIndex) && Number(tabIndex) > 0) {
      add(tabindex.severity, tabindex.id, tabindex.message, index);
    }
    if (name === 'img') {
      if (bans.markup.requireImgAlt && attribute(raw, 'alt') === null && !raw.includes('{...')) {
        add(bans.markup.severity, 'img-alt', 'Literal image needs alt text or empty alt for decoration.', index);
      }
      if (bans.markup.requireImgDimensions && !raw.includes('{...') &&
          (attribute(raw, 'width') === null || attribute(raw, 'height') === null)) {
        add('warn', 'img-dims', 'Verify that the image reserves layout space with dimensions or CSS.', index);
      }
    }
    if (!bans.markup.requireLabelFor || !['.html', '.htm'].includes(extension) ||
        !['input', 'select', 'textarea'].includes(name)) continue;
    const type = (attribute(raw, 'type') ?? '').toLowerCase();
    if (['hidden', 'submit', 'reset', 'button', 'image'].includes(type)) continue;
    const wrapped = labels.some((label) =>
      index > label.index && index < label.index + label[0].length && !attribute(label[0].split('>')[0], 'for'));
    const ariaNames = attribute(raw, 'aria-labelledby')?.trim().split(/\s+/) ?? [];
    if (!wrapped && !labelIds.has(attribute(raw, 'id')) &&
        !attribute(raw, 'aria-label')?.trim() && !ariaNames.some((id) => ids.has(id))) {
      add(bans.markup.severity, 'field-label', 'Form control has no recognizable label in this HTML file.', index);
    }
  }
  for (const tic of bans.copyTics.banned) {
    const re = new RegExp('\\b' + tic + '\\b', 'g');
    for (const match of markup.matchAll(re)) add(bans.copyTics.severity, 'copy-tic', 'Review copy: ' + tic, match.index);
  }
  for (const match of markup.matchAll(new RegExp(bans.copyTics.labelYearPattern, 'g'))) {
    add('warn', 'label-year', 'Review whether this label adds meaning.', match.index);
  }
  return findings;
}

function scanPlan(file, bans) {
  const text = fs.readFileSync(file, 'utf8');
  const color = '(#[\\da-f]{3,8}|(?:rgba?|oklch)\\([^()]+\\))';
  const pair = new RegExp(color + '\\s*(?:on|\\/|→|->)\\s*(?:bg\\s*:\\s*)?' + color, 'gi');
  const findings = [];
  let checked = 0;
  for (const [index, original] of text.split(/\r?\n/).entries()) {
    const line = original.replace(/^\s*(?:[-*]\s+)?/, '');
    const role = line.match(/^(text|large(?: text)?|ui|non-text)\s*(?:\([^)]*\)\s*)?:/i)?.[1]?.toLowerCase();
    const matches = [...line.matchAll(pair)];
    if (role && !matches.length) {
      findings.push({ file, line: index + 1, severity: 'warn', rule: 'contrast-unparsed',
        message: 'Declared contrast pair could not be parsed.' });
    }
    for (const match of matches) {
      const ratio = contrastRatio(match[1], match[2]);
      const minimum = role?.startsWith('large') ? bans.contrast.largeMin
        : role === 'ui' || role === 'non-text' ? bans.contrast.uiMin : bans.contrast.textMin;
      if (ratio === null) {
        findings.push({ file, line: index + 1, severity: 'warn', rule: 'contrast-unparsed',
          message: 'Verify this pair in the rendered backdrop: ' + match[0] });
      } else {
        checked += 1;
        if (ratio < minimum) {
          findings.push({ file, line: index + 1, severity: 'block', rule: 'contrast',
            message: 'Contrast ' + ratio.toFixed(2) + ':1 is below ' + minimum + ':1 (' + match[0] + ').' });
        }
      }
    }
  }
  if (!checked && !findings.length) findings.push({ file, line: 1, severity: 'warn', rule: 'contrast-none',
    message: 'No supported foreground and background pair was declared.' });
  return { findings, checked };
}

function argumentsFor(args) {
  const targets = [];
  let json = false, plan = null, test = false, positional = false;
  for (let index = 0; index < args.length; index += 1) {
    const value = args[index];
    if (positional || !value.startsWith('--')) targets.push(value);
    else if (value === '--') positional = true;
    else if (value === '--json') json = true;
    else if (value === '--test') test = true;
    else if (value === '--plan' && !plan && args[index + 1] && !args[index + 1].startsWith('--')) plan = args[++index];
    else throw new Error('Invalid option: ' + value);
  }
  return { json, plan, targets, test };
}

function report(findings, json, scanned, checked) {
  if (json) {
    process.stdout.write(JSON.stringify(findings, null, 2) + '\n');
    return;
  }
  for (const item of findings) {
    process.stdout.write('[' + item.severity + '] ' + path.relative(process.cwd(), item.file) + ':' +
      item.line + ' ' + item.rule + ' — ' + item.message + '\n');
  }
  process.stdout.write('Scanned ' + scanned + ' source files and checked ' + checked + ' contrast pairs. ' +
    findings.filter((item) => item.severity === 'block').length + ' blocking findings, ' +
    findings.filter((item) => item.severity === 'warn').length + ' warnings.\n');
}

function main() {
  const options = argumentsFor(process.argv.slice(2));
  if (options.test) {
    if (options.targets.length || options.plan || options.json) throw new Error('--test is a standalone command.');
    return spawnSync(process.execPath, ['--test', path.join(HERE, 'checks.test.mjs')], { stdio: 'inherit' }).status ?? 2;
  }
  const files = new Set();
  for (const target of options.targets) collect(path.resolve(target), files);
  if ((!options.targets.length && !options.plan) || (options.targets.length && !files.size)) {
    throw new Error('No supported source files found. Usage: lint.mjs [--json] [--plan <file>] <file|dir>...');
  }
  const bans = loadBans();
  const findings = [...files].flatMap((file) => scan(file, bans));
  const contrast = options.plan ? scanPlan(path.resolve(options.plan), bans) : { findings: [], checked: 0 };
  findings.push(...contrast.findings);
  report(findings, options.json, files.size, contrast.checked);
  if (findings.some((item) => item.severity === 'block')) return 1;
  return findings.some((item) => incomplete.has(item.rule)) ? 2 : 0;
}

try {
  process.exitCode = main();
} catch (error) {
  process.stderr.write('Web Studio lint: ' + error.message + '\n');
  process.exitCode = 2;
}
