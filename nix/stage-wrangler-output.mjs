/**
 * Install a Wrangler dry-run bundle into the derivation output.
 *
 * Layout matches the deploy artifact OpenTofu uploads:
 *   $out/worker/_worker.js
 *   $out/worker/_worker.js.map   (when Wrangler emits one)
 *   $out/assets/…                (static files, .assetsignore applied)
 *   $out/_headers                (when the asset directory has one)
 *
 * Wrangler's outdir README is omitted. It contains a generation timestamp.
 *
 * Usage: node stage-wrangler-output.mjs <projectDir> <bundleDir> <outDir>
 */

import { copyFileSync, mkdirSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const [projectDir, bundleDir, outDir] = process.argv.slice(2);
if (!projectDir || !bundleDir || !outDir) {
	process.stderr.write("usage: stage-wrangler-output.mjs <projectDir> <bundleDir> <outDir>\n");
	process.exit(1);
}

const config = JSON.parse(readFileSync(path.join(projectDir, "wrangler.jsonc"), "utf8"));
const assetDirectory = config.assets?.directory;
if (!assetDirectory) {
	process.stderr.write("wrangler.jsonc is missing assets.directory\n");
	process.exit(1);
}

const assetSource = path.resolve(projectDir, assetDirectory);
const worker = path.join(bundleDir, "_worker.js");
if (!statSync(worker, { throwIfNoEntry: false })?.isFile()) {
	process.stderr.write(`wrangler did not write ${worker}\n`);
	process.exit(1);
}

mkdirSync(path.join(outDir, "worker"), { recursive: true });
copyFileSync(worker, path.join(outDir, "worker", "_worker.js"));
const sourceMap = path.join(bundleDir, "_worker.js.map");
if (statSync(sourceMap, { throwIfNoEntry: false })?.isFile()) {
	copyFileSync(sourceMap, path.join(outDir, "worker", "_worker.js.map"));
}

const headers = path.join(assetSource, "_headers");
if (statSync(headers, { throwIfNoEntry: false })?.isFile()) {
	copyFileSync(headers, path.join(outDir, "_headers"));
}

const patterns = ignorePatterns(assetSource);
const assetOut = path.join(outDir, "assets");
mkdirSync(assetOut, { recursive: true });
let copied = 0;
for (const file of files(assetSource)) {
	const relative = path.relative(assetSource, file).split(path.sep).join("/");
	if (ignored(relative, patterns)) continue;
	const target = path.join(assetOut, relative);
	mkdirSync(path.dirname(target), { recursive: true });
	copyFileSync(file, target);
	copied += 1;
}
if (copied === 0) {
	process.stderr.write(`asset staging copied no files from ${assetSource}\n`);
	process.exit(1);
}
process.stderr.write(`staged ${copied} assets\n`);

function ignorePatterns(directory) {
	// Wrangler always drops these, then appends .assetsignore (gitignore-style).
	const patterns = ["/.assetsignore", "/_redirects", "/_headers"];
	const ignoreFile = path.join(directory, ".assetsignore");
	if (statSync(ignoreFile, { throwIfNoEntry: false })?.isFile()) {
		patterns.push(...readFileSync(ignoreFile, "utf8").split("\n"));
	}
	return patterns.map((pattern) => pattern.trim()).filter((pattern) => pattern.length > 0 && !pattern.startsWith("#"));
}

function ignored(relative, patterns) {
	for (const pattern of patterns) {
		if (pattern.startsWith("!")) continue;
		if (pattern.startsWith("/")) {
			if (relative === pattern.slice(1)) return true;
			continue;
		}
		if (!pattern.includes("/")) {
			if (relative.split("/").includes(pattern)) return true;
			continue;
		}
		if (relative === pattern || relative.endsWith(`/${pattern}`)) return true;
	}
	return false;
}

function* files(directory) {
	for (const entry of readdirSync(directory, { withFileTypes: true })) {
		const absolute = path.join(directory, entry.name);
		if (entry.isDirectory()) yield* files(absolute);
		else if (entry.isFile()) yield absolute;
	}
}
