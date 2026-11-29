/**
 * Resolve the homepage deploy bundle for OpenTofu.
 *
 * `nix build .#homepage` produces `worker/_worker.js`, `assets/`, and
 * `_headers`. This program prints those paths. Bundling lives in the
 * derivation, not here.
 *
 * stdin: JSON `{ "flake", "package" }`
 * stdout: JSON `{ "worker", "assets", "headers", "main_module" }`
 */

import { spawnSync } from "node:child_process";
import { stdin } from "node:process";
import path from "node:path";

interface BundleQuery {
  flake: string;
  package: string;
}

async function main(): Promise<void> {
  const query = JSON.parse(await readStdin()) as BundleQuery;
  const flake = path.resolve(query.flake);
  const build = spawnSync(
    "nix",
    ["build", `${flake}#${query.package}`, "--no-link", "--print-out-paths"],
    { cwd: flake, encoding: "utf8" },
  );
  if (build.error) fail(`failed to start nix: ${build.error.message}`);
  if (build.status !== 0) {
    fail(build.stderr || `nix build ${flake}#${query.package} failed`);
  }

  const out = build.stdout
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .at(-1);
  if (!out) fail("nix build did not print an output path");

  process.stdout.write(
    `${JSON.stringify({
      worker: path.join(out, "worker", "_worker.js"),
      assets: path.join(out, "assets"),
      headers: path.join(out, "_headers"),
      main_module: "_worker.js",
    })}\n`,
  );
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
