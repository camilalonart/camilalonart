const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

const ROOT = path.resolve(__dirname, '..', '..');
const IMAGE_EXTENSIONS = new Set(['.webp', '.jpg', '.jpeg', '.png', '.heic', '.heif', '.avif', '.gif', '.svg']);
const VIDEO_EXTENSIONS = new Set(['.mp4', '.mov', '.m4v', '.avi', '.mkv', '.webm', '.ogv']);

function mediaType(filename) {
  const extension = path.extname(filename).toLowerCase();
  return IMAGE_EXTENSIONS.has(extension) ? 'image' : VIDEO_EXTENSIONS.has(extension) ? 'video' : 'other';
}

function assertInside(root, target) {
  const relative = path.relative(root, target);
  if (relative === '..' || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) {
    throw new Error(`Path must stay inside ${root}: ${target}`);
  }
}

function assertNoSymlinks(root, target) {
  assertInside(root, target);
  let current = root;
  for (const part of ['', ...path.relative(root, target).split(path.sep).filter(Boolean)]) {
    if (part) current = path.join(current, part);
    let stat;
    try {
      stat = fs.lstatSync(current);
    } catch (error) {
      if (error.code === 'ENOENT') return;
      throw error;
    }
    if (stat.isSymbolicLink()) throw new Error(`Symlinks/reparse links are not supported: ${current}`);
  }
}

// Evaluate only literal data reachable from the default export, never source code.
// Comments, unused strings and helper functions are not catalog references.
function readPortfolio(source, filename = 'artPortfolio.ts') {
  const file = ts.createSourceFile(filename, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  if (file.parseDiagnostics.length) {
    throw new Error(`Invalid TypeScript in ${filename}: ${ts.flattenDiagnosticMessageText(file.parseDiagnostics[0].messageText, '\n')}`);
  }
  const declarations = new Map();
  let exported;
  for (const statement of file.statements) {
    if (ts.isVariableStatement(statement) && (statement.declarationList.flags & ts.NodeFlags.Const)) {
      for (const declaration of statement.declarationList.declarations) {
        if (ts.isIdentifier(declaration.name)) declarations.set(declaration.name.text, declaration.initializer);
      }
    }
    if (ts.isExportAssignment(statement) && !statement.isExportEquals) exported = statement.expression;
  }
  const visiting = new Set();
  function value(node) {
    if (!node) throw new Error(`Missing literal/default export in ${filename}`);
    if (ts.isParenthesizedExpression(node) || ts.isAsExpression(node) || ts.isSatisfiesExpression(node)) return value(node.expression);
    if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
    if (ts.isNumericLiteral(node)) return Number(node.text);
    if (node.kind === ts.SyntaxKind.TrueKeyword) return true;
    if (node.kind === ts.SyntaxKind.FalseKeyword) return false;
    if (node.kind === ts.SyntaxKind.NullKeyword) return null;
    if (ts.isIdentifier(node) && declarations.has(node.text)) {
      if (visiting.has(node.text)) throw new Error(`Circular data declaration: ${node.text}`);
      visiting.add(node.text);
      const result = value(declarations.get(node.text));
      visiting.delete(node.text);
      return result;
    }
    if (ts.isArrayLiteralExpression(node)) return node.elements.map(value);
    if (ts.isObjectLiteralExpression(node)) {
      const result = Object.create(null);
      for (const property of node.properties) {
        if (!ts.isPropertyAssignment(property) || !(ts.isIdentifier(property.name) || ts.isStringLiteral(property.name))) {
          throw new Error(`Unsupported catalog property in ${filename}: ${property.getText(file).slice(0, 100)}`);
        }
        const key = property.name.text;
        if (Object.hasOwn(result, key)) throw new Error(`Duplicate catalog property: ${key}`);
        result[key] = value(property.initializer);
      }
      return result;
    }
    throw new Error(`Unsupported non-literal catalog data in ${filename}: ${node.getText(file).slice(0, 100)}`);
  }
  const result = value(exported);
  if (!result || typeof result !== 'object' || Array.isArray(result)) throw new Error('Portfolio default export must be an object');
  return result;
}

function inventory({ root = ROOT, scope = 'traditionalArt', dataFile = path.join(root, 'src', 'data', 'artPortfolio.ts') } = {}) {
  if (!['traditionalArt', 'oldArt'].includes(scope)) throw new Error(`Unsupported art scope: ${scope}`);
  const publicRoot = path.join(root, 'public');
  const directory = path.join(publicRoot, 'images', 'art', scope);
  const prefix = `/images/art/${scope}/`;
  assertNoSymlinks(root, directory);
  const files = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name < b.name ? -1 : a.name > b.name ? 1 : 0)) {
      const full = path.join(dir, entry.name);
      if (entry.isSymbolicLink()) throw new Error(`Symlinks/reparse links are not supported: ${full}`);
      if (entry.isDirectory()) walk(full);
      else if (entry.isFile()) {
        files.push({ path: `/${path.relative(publicRoot, full).split(path.sep).join('/')}`, type: mediaType(entry.name) });
      }
    }
  }
  walk(directory);
  const references = new Set();
  function collect(value) {
    if (typeof value === 'string' && value.startsWith(prefix)) {
      const parts = value.slice(prefix.length).split('/');
      if (parts.some(part => !part || part === '.' || part === '..') || /[\\?#\0]/.test(value)) {
        throw new Error(`Invalid catalog media path: ${value}`);
      }
      references.add(value);
    } else if (Array.isArray(value)) value.forEach(collect);
    else if (value && typeof value === 'object') Object.values(value).forEach(collect);
  }
  collect(readPortfolio(fs.readFileSync(dataFile, 'utf8'), dataFile));
  const referenced = [...references].sort().map(ref => ({ path: ref, type: mediaType(ref) }));
  const availablePaths = new Set(files.map(item => item.path));
  const referencedAvailable = [];
  const referencedMissing = [];
  for (const item of referenced) {
    // Enumerated paths are case-sensitive even on Windows, matching static hosting.
    (availablePaths.has(item.path) ? referencedAvailable : referencedMissing).push(item);
  }
  const unreferenced = files.filter(item => !references.has(item.path));
  const groups = { inventory: files, referenced, referencedAvailable, referencedMissing, unreferenced };
  const counts = {};
  for (const [name, items] of Object.entries(groups)) {
    counts[name] = {
      total: items.length,
      images: items.filter(item => item.type === 'image').length,
      videos: items.filter(item => item.type === 'video').length,
      other: items.filter(item => item.type === 'other').length,
    };
  }
  return { schemaVersion: 1, scope: prefix, counts, ...groups };
}

function legacyExports(report, oldArt = false) {
  const allImages = new Set(report.inventory.filter(item => item.type === 'image').map(item => item.path));
  const referencedImages = new Set(report.referenced.map(item => item.path));
  return {
    [oldArt ? 'allOldArtImages' : 'allImages']: allImages,
    [oldArt ? 'referencedOldArtImages' : 'referencedImages']: referencedImages,
    // Historical consumer uses "missingImages" to mean available, unlisted images.
    missingImages: report.unreferenced.filter(item => item.type === 'image').map(item => item.path),
    notFoundImages: report.referencedMissing.map(item => item.path),
    report,
  };
}

function printReport(report, oldArt = false) {
  const legacy = legacyExports(report, oldArt);
  console.log(oldArt ? '\n📊 OLDART IMAGE SYNC REPORT\n' : '\n📊 IMAGE SYNC REPORT\n');
  console.log(`${oldArt ? 'Total images in /public/images/art/oldArt' : 'Total images in folder'}: ${report.counts.inventory.images}`);
  console.log(`Total images referenced in ${oldArt ? 'earlyFirstPaintings' : 'artPortfolio.ts'}: ${report.counts.referenced.images}`);
  console.log(`Videos: ${report.counts.inventory.videos} available; ${report.counts.referenced.videos} referenced; ${report.counts.referencedMissing.videos} missing`);
  if (legacy.missingImages.length) {
    console.log(`\n❌ MISSING FROM artPortfolio.ts (${legacy.missingImages.length}):`);
    console.log('  Available unreferenced images — candidates for manual curation, not missing files.');
    const shown = oldArt ? legacy.missingImages.slice(0, 20) : legacy.missingImages;
    shown.forEach(item => console.log(`  "${item}"`));
    if (shown.length < legacy.missingImages.length) console.log(`  ... and ${legacy.missingImages.length - shown.length} more`);
  }
  if (legacy.notFoundImages.length) {
    console.log(`\n⚠️  REFERENCED BUT NOT FOUND (${legacy.notFoundImages.length}):`);
    report.referencedMissing.forEach(item => console.log(`  "${item.path}" [${item.type}]`));
  }
  if (!legacy.missingImages.length && !legacy.notFoundImages.length) console.log(oldArt ? '\n✅ All oldArt images are synced!' : '\n✅ All images are synced!');
}

function runCli(scope, args = process.argv.slice(2)) {
  try {
    const seen = new Set();
    for (const arg of args) {
      if (!['--json', '--strict', '--help'].includes(arg) || seen.has(arg)) throw new Error(`Invalid or duplicate argument: ${arg}`);
      seen.add(arg);
    }
    if (seen.has('--help')) {
      console.log('Read-only art inventory: [--json] [--strict]\n--strict exits 1 for missing references; errors exit 1. No files are changed.');
      return;
    }
    const report = inventory({ scope });
    if (seen.has('--json')) console.log(JSON.stringify(report, null, 2));
    else printReport(report, scope === 'oldArt');
    if (seen.has('--strict') && report.referencedMissing.length) process.exitCode = 1;
    return report;
  } catch (error) {
    console.error(`Art media inventory failed: ${error.message}`);
    process.exitCode = 1;
  }
}

module.exports = { ROOT, mediaType, assertInside, assertNoSymlinks, readPortfolio, inventory, legacyExports, printReport, runCli };
