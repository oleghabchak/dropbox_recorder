/**
 * Conventions that neither ESLint nor the build can see.
 *
 * The headline check is the `undefined` class: a SCSS block containing only nested `&__x` rules never
 * emits its parent class, and `classNames()` does not filter its first argument — so
 * `classNames(cls.block, …)` puts the literal string "undefined" in the DOM. Nothing else catches it.
 *
 * A rule a script can prove belongs here rather than in CONVENTIONS.md — when you add one, move it.
 *
 * Run: npm run check:conventions
 */

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { basename, dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import * as sass from 'sass';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'src');

// the layers whose slices are a public contract — `shared`, `app` and `core` are not sliced
const SLICED_LAYERS = ['entities', 'features', 'widgets'];

const walk = (dir, out = []) => {
	for (const entry of readdirSync(dir)) {
		const full = join(dir, entry);

		if (statSync(full).isDirectory()) walk(full, out);
		else out.push(full);
	}

	return out;
};

const files = walk(SRC);
const rel = (file) => relative(ROOT, file);

const findings = [];
const report = (file, line, message) => findings.push({ file: rel(file), line, message });

/* ── 1. the `undefined` class ─────────────────────────────────────────────── */

// `@use '@/core/styles/…'` resolves only through the bundler's alias map, so teach sass the same one
const ALIASES = [
	['@/', ''],
	['@core/', 'core/'],
	['@app/', 'app/'],
	['@widgets/', 'widgets/'],
	['@features/', 'features/'],
	['@entities/', 'entities/'],
	['@shared/', 'shared/'],
];

const fromAlias = (url) => {
	for (const [alias, target] of ALIASES) {
		if (url.startsWith(alias)) return join(SRC, target, url.slice(alias.length));
	}

	return null;
};

const aliasImporter = {
	findFileUrl(url) {
		const path = fromAlias(url);

		return path ? new URL(pathToFileURL(path)) : null;
	},
};

const emittedCache = new Map();

const emittedClasses = (scssPath) => {
	if (emittedCache.has(scssPath)) return emittedCache.get(scssPath);

	const names = new Set();

	try {
		const { css } = sass.compile(scssPath, { importers: [aliasImporter], style: 'expanded' });

		// every class that survives compilation, from selectors only — never from declarations
		for (const [, name] of css.matchAll(/\.(-?[_a-zA-Z][\w-]*)/g)) names.add(name);
	} catch (error) {
		report(scssPath, 0, `SCSS failed to compile: ${error.message.split('\n')[0]}`);
	}

	emittedCache.set(scssPath, names);

	return names;
};

for (const file of files.filter((f) => /\.tsx?$/.test(f))) {
	const source = readFileSync(file, 'utf8');
	const lines = source.split('\n');

	for (const [, ident, spec] of source.matchAll(/import\s+(\w+)\s+from\s+'([^']+\.module\.scss)'/g)) {
		const scssPath = fromAlias(spec) ?? resolve(dirname(file), spec);
		const emitted = emittedClasses(scssPath);

		if (!emitted.size) continue;

		const used = new Map();

		lines.forEach((raw, index) => {
			// an import path can contain the identifier followed by a dot (`…/model/types/text.types`)
			const text = /^\s*import\b|from\s+'/.test(raw) ? '' : raw;

			for (const [, name] of text.matchAll(new RegExp(`\\b${ident}\\.([A-Za-z_$][\\w$]*)`, 'g'))) {
				if (!used.has(name)) used.set(name, index + 1);
			}
			for (const [, name] of text.matchAll(new RegExp(`\\b${ident}\\[['"]([^'"]+)['"]\\]`, 'g'))) {
				if (!used.has(name)) used.set(name, index + 1);
			}
		});

		for (const [name, line] of used) {
			if (!emitted.has(name)) {
				report(file, line, `\`${ident}.${name}\` has no emitted selector in ${rel(scssPath)}`);
			}
		}
	}
}

/* ── 2. greppable rules ───────────────────────────────────────────────────── */

const RULES = [
	{
		test: /^\s*(?:export\s+)?(?:const\s+)?enum\s+\w+/,
		files: /\.tsx?$/,
		message: 'no `enum` — use a `const` object plus a union type of the same name (§3)',
	},
	{
		test: /\b100vh\b/,
		files: /\.scss$/,
		message: 'use `100dvh` — a mobile toolbar makes `100vh` taller than the viewport (§9)',
	},
	{
		test: /\bdynamic\s*\(/,
		files: /\.tsx?$/,
		only: (file) => !/\.async\.tsx?$/.test(file),
		message: 'a lazy component lives in `X.async.tsx` — an inline `dynamic()` is a new component identity per render (§2, §5.3)',
	},
];

for (const file of files) {
	const lines = readFileSync(file, 'utf8').split('\n');

	for (const rule of RULES) {
		if (!rule.files.test(file)) continue;
		if (rule.only && !rule.only(file)) continue;

		lines.forEach((text, index) => {
			if (rule.test.test(text)) report(file, index + 1, rule.message);
		});
	}
}

/* ── 3. slice shape ───────────────────────────────────────────────────────── */

/*
 * A slice is a public contract, so it needs an entry point; and a file has to sit in a segment,
 * because "where does this go?" is answered once per file and re-litigated forever otherwise.
 * Path-based, so it proves only what a path can prove — a hook named without `use` is still yours.
 */
const sliceOf = (file) => {
	const parts = relative(SRC, file).split(sep);

	return SLICED_LAYERS.includes(parts[0]) && parts.length > 2 ? parts : null;
};

const slicesSeen = new Set();

for (const file of files) {
	const parts = sliceOf(file);

	if (!parts) continue;

	const [layer, slice, ...rest] = parts;

	slicesSeen.add(join(SRC, layer, slice));

	if (rest.length === 1 && rest[0] !== 'index.ts') {
		report(file, 1, 'a file at slice root belongs in a segment — lib/, model/ or ui/ (§2)');
	}

	if (rest[0] === 'model' && /^use[A-Z]/.test(basename(file))) {
		report(file, 1, 'a hook belongs in `lib/hooks/`, not under `model/` (§2)');
	}
}

for (const slice of slicesSeen) {
	if (!files.includes(join(slice, 'index.ts'))) {
		report(join(slice, 'index.ts'), 1, 'every slice needs a barrel — it is the only entry point other slices may use (§2)');
	}
}

/* ── report ───────────────────────────────────────────────────────────────── */

if (!findings.length) {
	console.log(`✓ conventions: ${files.length} files checked, nothing to report`);
	process.exit(0);
}

for (const { file, line, message } of findings) console.error(`${file}:${line}  ${message}`);
console.error(`\n✖ ${findings.length} problem${findings.length > 1 ? 's' : ''}`);
process.exit(1);
