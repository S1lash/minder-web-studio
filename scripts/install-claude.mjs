#!/usr/bin/env node
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const source = fileURLToPath(new URL('../', import.meta.url));
const configPath = path.resolve(process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), '.claude'));
const config = fs.existsSync(configPath) ? fs.realpathSync(configPath) : configPath;
const skills = path.join(config, 'skills');
const store = path.join(config, 'minder-web-studio', 'versions');
const payload = ['AGENTS.md', 'ATTRIBUTION.md', 'LICENSE', 'LICENSES', 'README.md', 'docs', 'package.json', 'scripts', 'skills'];
const commands = {
  'minder-web-studio': 'minder:web-studio',
  'motion-review': 'minder:web-studio:motion-review',
};
const windows = process.platform === 'win32';

function contentDigest() {
  const digest = createHash('sha256');
  function visit(relative) {
    const entry = path.join(source, relative);
    const metadata = fs.lstatSync(entry);
    if (metadata.isDirectory()) {
      for (const name of fs.readdirSync(entry).sort()) visit(path.join(relative, name));
    } else if (metadata.isFile()) {
      digest.update(relative.split(path.sep).join('/')).update('\0').update(fs.readFileSync(entry)).update('\0');
    } else {
      throw new Error('Unsupported package entry: ' + relative);
    }
  }
  for (const relative of payload) visit(relative);
  return digest.digest('hex');
}

const snapshot = path.join(store, contentDigest());
const entries = Object.entries(commands).map(([slug, command]) => ({
  command,
  link: path.join(skills, windows ? command.replaceAll(':', '-') + '-skill' : command),
  target: path.join(snapshot, 'skills', slug),
}));

function currentTarget(link) {
  const metadata = fs.lstatSync(link, { throwIfNoEntry: false });
  if (!metadata) return null;
  if (!metadata.isSymbolicLink()) throw new Error('Another skill owns ' + link);
  const target = fs.realpathSync(link);
  const relative = path.relative(store, target).split(path.sep);
  if (!/^[0-9a-f]{64}$/.test(relative[0]) || relative[1] !== 'skills' || relative.length !== 3) {
    throw new Error('Another skill owns ' + link);
  }
  return target;
}

function buildSnapshot() {
  if (fs.existsSync(snapshot)) return;
  const staging = fs.mkdtempSync(path.join(store, '.build-'));
  try {
    for (const relative of payload) fs.cpSync(path.join(source, relative), path.join(staging, relative), { recursive: true });
    for (const [slug, command] of Object.entries(commands)) {
      const entry = path.join(staging, 'skills', slug, 'SKILL.md');
      const body = fs.readFileSync(entry, 'utf8');
      const name = new RegExp('^name: ' + slug + '$', 'm');
      if (!body.split('---', 2)[1]?.match(name)) throw new Error('Missing portable skill name: ' + slug);
      fs.writeFileSync(entry, body.replace(name, 'name: ' + command));
    }
    fs.renameSync(staging, snapshot);
  } finally {
    fs.rmSync(staging, { recursive: true, force: true });
  }
}

function updateLinks(changes) {
  const staging = fs.mkdtempSync(path.join(config, '.web-studio-links-'));
  const transitions = changes.map((entry, index) => ({
    ...entry,
    pending: path.join(staging, 'new-' + index),
    backup: path.join(staging, 'old-' + index),
    applied: false,
  }));
  let preserveStaging = false;
  try {
    for (const { target, pending } of transitions) fs.symlinkSync(target, pending, windows ? 'junction' : 'dir');
    for (const step of transitions) {
      if (step.previous) fs.renameSync(step.link, step.backup);
      fs.renameSync(step.pending, step.link);
      step.applied = true;
    }
  } catch (error) {
    try {
      for (const step of transitions.reverse()) {
        if (step.applied) fs.unlinkSync(step.link);
        if (fs.lstatSync(step.backup, { throwIfNoEntry: false })) fs.renameSync(step.backup, step.link);
      }
    } catch (restoreError) {
      preserveStaging = true;
      throw new AggregateError([error, restoreError], 'Restore the activation links from ' + staging);
    }
    throw error;
  } finally {
    if (!preserveStaging) fs.rmSync(staging, { recursive: true, force: true });
  }
}

function main() {
  const [argument, ...rest] = process.argv.slice(2);
  if (rest.length || (argument && argument !== '--check')) throw new Error('Use install-claude.mjs [--check].');
  const pendingChanges = () => entries.map(entry => ({ ...entry, previous: currentTarget(entry.link) }))
    .filter(entry => entry.previous !== entry.target);
  if (pendingChanges().length) {
    if (argument === '--check') throw new Error('Claude Code entry points do not match this checkout.');
    fs.mkdirSync(store, { recursive: true });
    fs.mkdirSync(skills, { recursive: true });
    const lock = path.join(store, '.install');
    fs.mkdirSync(lock);
    try {
      const changes = pendingChanges();
      if (changes.length) {
        buildSnapshot();
        updateLinks(changes);
      }
    } finally {
      fs.rmdirSync(lock);
    }
  }
  console.log('Claude Code: ' + entries.map(entry => '/' + entry.command).join(', '));
}

try {
  main();
} catch (error) {
  console.error('Minder Web Studio: ' + error.message);
  process.exitCode = 1;
}
