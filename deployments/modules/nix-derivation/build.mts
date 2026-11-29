/**
 * Build one flake package and print its store path.
 *
 * stdin: JSON `{ "flake", "package" }`
 * stdout: JSON `{ "out" }`
 */

import { spawnSync } from "node:child_process";
import { stdin } from "node:process";
import path from "node:path";

interface BuildQuery {
  flake: string;
  package: string;
}

async function main(): Promise<void> {
  const query = JSON.parse(await readStdin()) as BuildQuery;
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

  process.stdout.write(`${JSON.stringify({ out })}\n`);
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
