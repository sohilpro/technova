import fs from 'node:fs';
import path from 'node:path';

const SRC = 'src';
const LIB = path.join(SRC, 'lib');

function resolveLib(spec) {
	const base = path.join(LIB, spec);
	if (fs.existsSync(base) && fs.statSync(base).isFile()) return spec;
	for (const e of ['.ts', '.js']) if (fs.existsSync(base + e)) return spec + e;
	for (const e of ['.ts', '.js']) {
		if (fs.existsSync(path.join(base, 'index' + e))) return `${spec}/index${e}`;
	}
	return null;
}

const toImport = (file) => '#lib/' + file.replace(/\.ts$/, '.js');

function walk(dir, out = []) {
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) walk(full, out);
		else if (/\.(ts|js|svelte)$/.test(entry.name)) out.push(full);
	}
	return out;
}

let changed = 0;
for (const file of walk(SRC)) {
	const original = fs.readFileSync(file, 'utf8');
	let text = original.replace(/(['"])\$lib\/([^'"]+)\1/g, (m, q, spec) => {
		const resolved = resolveLib(spec);
		if (!resolved) {
			console.warn(`⚠️  پیدا نشد: $lib/${spec}  (در ${file})`);
			return m;
		}
		return `${q}${toImport(resolved)}${q}`;
	});
	text = text.replace(/(['"])\$app\/environment\1/g, '$1$app/env$1');

	if (text !== original) {
		fs.writeFileSync(file, text);
		changed++;
		console.log('✅', file);
	}
}
console.log(`\nتمام شد؛ ${changed} فایل تغییر کرد.`);