/**
 * Bundle the homepage Worker and stage static assets for OpenTofu.
 *
 * The Cloudflare provider uploads `content_file` bytes unchanged and every
 * file under `assets.directory`. Wrangler bundles `_worker.js` (the shim
 * imports the rest of `.svelte-kit`) and skips `.assetsignore` entries.
 * This program does those steps at plan time.
 *
 * stdin: JSON query from the `external` data source
 * stdout: JSON `{"worker", "assets", "main_module"}`
 *
 * Node runs this file directly (type stripping). `.mts` keeps it an ES
 * module without a package.json.
 */

import { spawnSync } from "node:child_process";
import {
  accessSync,
  closeSync,
  constants,
  copyFileSync,
  mkdirSync,
  openSync,
  rmSync,
} from "node:fs";
import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { stdin } from "node:process";

interface BundleQuery {
  svelte_kit: string;
  out_dir: string;
  source_hash: string;
}

async function main(): Promise<void> {
  const query = JSON.parse(await readStdin()) as BundleQuery;
  const svelteKit = path.resolve(query.svelte_kit);
  const outDir = path.resolve(query.out_dir);
  const homepage = path.dirname(svelteKit);
  const assetSource = path.join(svelteKit, "cloudflare");
  const bundleDir = path.join(outDir, "worker");
  const assetDestination = path.join(outDir, "assets");

  if (!(await isDirectory(assetSource))) {
    fail(`missing adapter output at ${assetSource}`);
  }

  mkdirSync(bundleDir, { recursive: true });
  const logPath = path.join(outDir, "wrangler.log");
  const logFd = openSync(logPath, "w");
  let status: number | null = null;
  try {
    const [bin, prefix] = findWrangler(homepage);
    const result = spawnSync(
      bin,
      [...prefix, "deploy", "--dry-run", "--outdir", bundleDir],
      {
        cwd: homepage,
        stdio: ["ignore", logFd, logFd],
      },
    );
    status = result.status;
    if (result.error) fail(`failed to start wrangler: ${result.error.message}`);
  } finally {
    closeSync(logFd);
  }
  if (status !== 0) {
    const tail = await readFile(logPath, "utf8");
    fail(`wrangler deploy --dry-run failed:\n${tail.slice(-4000)}`);
  }

  const worker = path.join(bundleDir, "_worker.js");
  if (!(await isFile(worker))) fail(`wrangler did not write ${worker}`);

  await stageAssets(assetSource, assetDestination);
  process.stdout.write(
    `${JSON.stringify({
      worker,
      assets: assetDestination,
      main_module: path.basename(worker),
    })}\n`,
  );
}

/** Package Wrangler when Node can see it, otherwise the `wrangler` on PATH. */
function findWrangler(homepage: string): [string, string[]] {
  const node = which("node");
  const local = path.join(
    homepage,
    "node_modules",
    "wrangler",
    "bin",
    "wrangler.js",
  );
  if (node && isPresent(local)) return [node, [local]];
  const found = which("wrangler");
  if (found) return [found, []];
  fail(`wrangler is not on PATH and ${local} is not installed`);
}

function which(commandName: string): string | undefined {
  for (const directory of (process.env.PATH ?? "").split(path.delimiter)) {
    if (!directory) continue;
    const candidate = path.join(directory, commandName);
    try {
      accessSync(candidate, constants.X_OK);
      return candidate;
    } catch {
      // Keep searching PATH.
    }
  }
  return undefined;
}

function isPresent(file: string): boolean {
  try {
    accessSync(file, constants.F_OK);
    return true;
  } catch {
    return false;
  }
}

async function stageAssets(source: string, destination: string): Promise<void> {
  const patterns = await ignorePatterns(source);
  rmSync(destination, { recursive: true, force: true });
  let copied = 0;
  for await (const file of files(source)) {
    const relative = path.relative(source, file).split(path.sep).join("/");
    if (ignored(relative, patterns)) continue;
    const target = path.join(destination, relative);
    mkdirSync(path.dirname(target), { recursive: true });
    copyFileSync(file, target);
    copied += 1;
  }
  if (copied === 0) fail(`asset staging copied no files from ${source}`);
}

async function* files(directory: string): AsyncGenerator<string> {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) yield* files(absolute);
    else if (entry.isFile()) yield absolute;
  }
}

async function ignorePatterns(assetDirectory: string): Promise<string[]> {
  // Wrangler always drops these, then appends .assetsignore (gitignore-style).
  const patterns = ["/.assetsignore", "/_redirects", "/_headers"];
  const ignoreFile = path.join(assetDirectory, ".assetsignore");
  if (await isFile(ignoreFile)) {
    patterns.push(...(await readFile(ignoreFile, "utf8")).split("\n"));
  }
  return patterns
    .map((pattern) => pattern.trim())
    .filter((pattern) => pattern.length > 0 && !pattern.startsWith("#"));
}

function ignored(relative: string, patterns: string[]): boolean {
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

async function isDirectory(file: string): Promise<boolean> {
  try {
    return (await stat(file)).isDirectory();
  } catch {
    return false;
  }
}

async function isFile(file: string): Promise<boolean> {
  try {
    return (await stat(file)).isFile();
  } catch {
    return false;
  }
}

async function readStdin(): Promise<string> {
  const chunks: Buffer[] = [];
  for await (const chunk of stdin) chunks.push(Buffer.from(chunk));
  return Buffer.concat(chunks).toString("utf8");
}

function fail(message: string): never {
  process.stderr.write(`${message}\n`);
  process.exit(1);
}

await main();
