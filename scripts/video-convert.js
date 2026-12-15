#!/usr/bin/env node
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const { ROOT, assertInside, assertNoSymlinks } = require('./lib/art-media-report.cjs');

const RAW_EXTENSIONS = new Set(['.mov', '.avi', '.mp4', '.m4v', '.mkv']);
const HELP = `Usage: node scripts/video-convert.js [--dir <path>] [--convert] [--overwrite]
Preview is read-only and needs no ffmpeg. Relative directories resolve from the repository root.
Only public/images/art and its descendants are allowed; symlinks are rejected.
--convert requires ffmpeg on PATH and writes H.264 silent *_opt.mp4 and *_poster.webp.
Existing nonempty outputs are preserved; an incomplete pair generates only its missing member.
--overwrite explicitly replaces BOTH derived outputs, including existing/empty files.
Review the preview first. Raw originals are NEVER deleted or overwritten.`;

function parseArgs(args, root = ROOT) {
  const options = { root, convert: false, overwrite: false, dir: path.join(root, 'public', 'images', 'art'), help: false };
  const seen = new Set();
  for (let index = 0; index < args.length; index++) {
    const arg = args[index];
    if (!['--convert', '--overwrite', '--dir', '--help'].includes(arg) || seen.has(arg)) throw new Error(`Invalid or duplicate argument: ${arg}`);
    seen.add(arg);
    if (arg === '--dir') {
      const value = args[++index];
      if (!value || value.startsWith('--')) throw new Error('--dir requires a directory');
      options.dir = path.resolve(root, value);
    } else options[arg.slice(2)] = true;
  }
  return options;
}

function outputExists(root, file) {
  assertNoSymlinks(root, file);
  try {
    const stat = fs.lstatSync(file);
    if (!stat.isFile()) throw new Error(`Output must be a regular file: ${file}`);
    if (stat.nlink > 1) throw new Error(`Hard-linked outputs are not supported: ${file}`);
    return stat;
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
}

function planVideos(options) {
  const { root, dir, overwrite } = options;
  const artRoot = path.join(root, 'public', 'images', 'art');
  assertInside(artRoot, dir);
  assertNoSymlinks(root, dir);
  if (!fs.statSync(dir).isDirectory()) throw new Error(`Not a directory: ${dir}`);
  const plan = [];
  const destinations = new Set();
  function walk(directory) {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true }).sort((a, b) => a.name < b.name ? -1 : a.name > b.name ? 1 : 0)) {
      const source = path.join(directory, entry.name);
      if (entry.isSymbolicLink()) throw new Error(`Symlinks/reparse links are not supported: ${source}`);
      if (entry.isDirectory()) {
        if (entry.name.startsWith('.art-video-')) throw new Error(`Interrupted conversion staging directory requires inspection: ${source}`);
        walk(source);
        continue;
      }
      const extension = path.extname(entry.name);
      const base = path.basename(entry.name, extension);
      if (!entry.isFile() || !RAW_EXTENSIONS.has(extension.toLowerCase()) || /_(opt|poster)$/i.test(base)) continue;
      const outputs = [
        { type: 'video', path: path.join(directory, `${base}_opt.mp4`) },
        { type: 'poster', path: path.join(directory, `${base}_poster.webp`) },
      ];
      for (const output of outputs) {
        const key = output.path.toLowerCase();
        if (destinations.has(key)) throw new Error(`Multiple originals map to the same output: ${output.path}`);
        destinations.add(key);
        const stat = outputExists(root, output.path);
        if (stat && stat.size === 0 && !overwrite) throw new Error(`Empty/partial output requires inspection and explicit --overwrite: ${output.path}`);
        output.action = stat ? (overwrite ? 'replace' : 'keep') : 'create';
      }
      plan.push({ source, outputs });
    }
  }
  walk(dir);
  return plan;
}

function runFfmpeg(args, spawn = spawnSync, stdio = 'inherit') {
  const result = spawn('ffmpeg', args, { stdio, windowsHide: true });
  if (result.error) throw new Error(`Cannot run ffmpeg: ${result.error.message}. Install ffmpeg for your platform and add it to PATH.`);
  if (result.status !== 0) throw new Error(`ffmpeg failed (${result.signal || result.status})`);
}

function convertVideo(item, options, spawn = spawnSync) {
  assertNoSymlinks(options.root, item.source);
  const parent = path.dirname(item.source);
  // Staging stays beside the originals, never in the OS temp directory.
  const staging = fs.mkdtempSync(path.join(parent, '.art-video-'));
  try {
    const pending = item.outputs.filter(output => output.action !== 'keep');
    for (const output of pending) {
      const staged = path.join(staging, path.basename(output.path));
      const settings = output.type === 'video'
        ? ['-vcodec', 'libx264', '-crf', '23', '-preset', 'slow', '-vf', "scale='min(1920,iw)':-2", '-an', '-movflags', '+faststart']
        : ['-vframes', '1', '-vf', "scale='min(1920,iw)':-2"];
      runFfmpeg(['-nostdin', '-i', item.source, ...settings, '-n', staged], spawn);
      if (!fs.statSync(staged).isFile() || fs.statSync(staged).size === 0) throw new Error(`ffmpeg produced an empty output: ${staged}`);
    }
    // Publish only after every requested derivative succeeded. No raw file is a destination.
    for (const output of pending) {
      const staged = path.join(staging, path.basename(output.path));
      const existing = outputExists(options.root, output.path);
      if (existing && !options.overwrite) throw new Error(`Output appeared during conversion; preserving it: ${output.path}`);
      if (options.overwrite) fs.renameSync(staged, output.path);
      else fs.linkSync(staged, output.path);
    }
  } finally {
    fs.rmSync(staging, { recursive: true, force: true });
  }
}

function main(args = process.argv.slice(2), dependencies = {}) {
  const options = parseArgs(args, dependencies.root || ROOT);
  if (options.help) {
    console.log(HELP);
    return;
  }
  const plan = planVideos(options);
  const pending = plan.filter(item => item.outputs.some(output => output.action !== 'keep'));
  console.log(options.convert ? '🎬  Processing videos (originals retained)...\n' : '🔍  Dry run — pass --convert to actually process files\n');
  if (options.overwrite) console.log('⚠️  --overwrite: BOTH derived outputs may be replaced. Raw originals are retained.');
  for (const item of plan) {
    console.log(`${item.outputs.every(output => output.action === 'keep') ? '⏭  skip' : '🎬  [plan]'}  ${path.relative(options.root, item.source)}`);
    item.outputs.forEach(output => console.log(`       → [${output.action}] ${path.relative(options.root, output.path)}`));
  }
  const spawn = dependencies.spawn || spawnSync;
  if (options.convert && pending.length) {
    runFfmpeg(['-version'], spawn, 'pipe');
    for (const item of pending) {
      try {
        convertVideo(item, options, spawn);
      } catch (error) {
        throw new Error(`${item.source}: ${error.message}`);
      }
    }
  }
  console.log(`\n${options.convert ? 'Processed' : 'Would process'}: ${pending.length}  |  Skipped (already done): ${plan.length - pending.length}`);
  return plan;
}

if (require.main === module) {
  try {
    main();
  } catch (error) {
    console.error(`Video conversion failed: ${error.message}`);
    process.exitCode = 1;
  }
}

module.exports = { parseArgs, planVideos, convertVideo, main };
