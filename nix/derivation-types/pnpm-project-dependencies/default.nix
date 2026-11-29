/**
  Copy `root` (a flake path; drop any on-disk `node_modules`) and install
  dependencies from the pnpm store.

  `pnpm-deps.hash` sits next to `package.json`. Regenerate it after lockfile
  changes: clear the file, build `.#<app>.dependencies`, and copy the `got:` line.

  Returns the filtered source, parsed `package.json`, and the installed workspace
  so composition can thread them into rapports without recomputing them.
*/
{
  lib,
  stdenvNoCC,
  nodejs,
  pnpm,
  fetchPnpmDeps,
  pnpmConfigHook,
}:
{ root }:
let
  # Flake copies only tracked files; drop `node_modules` if present on disk beside `root`.
  src = lib.cleanSourceWith {
    name = "web-app";
    src = root;
    filter = path: type: !(type == "directory" && baseNameOf path == "node_modules");
  };

  packageJson = lib.importJSON "${src}/package.json";

  pnpmDepsHash =
    let
      hashFile = "${src}/pnpm-deps.hash";
    in
    if builtins.pathExists hashFile then lib.removeSuffix "\n" (lib.readFile hashFile) else "";

  dependencies = stdenvNoCC.mkDerivation (finalAttrs: {
    # Distinct from the runtime package (`homepage` vs `homepage-deps`).
    pname = "${packageJson.name}-deps";
    version = packageJson.version;
    inherit src;

    nativeBuildInputs = [
      nodejs
      pnpm
      pnpmConfigHook
    ];

    pnpmDeps = fetchPnpmDeps {
      pname = finalAttrs.pname;
      version = finalAttrs.version;
      src = finalAttrs.src;
      inherit pnpm;
      fetcherVersion = 5;
      hash = pnpmDepsHash;
    };

    dontBuild = true;

    installPhase = ''
      runHook preInstall
      mkdir -p "$out"
      for entry in * .[!.]*; do
        [[ "$entry" == "node_modules" ]] && continue
        [[ -e "$entry" ]] || continue
        cp -a -- "$entry" "$out/"
      done
      cp -a node_modules "$out/"
      runHook postInstall
    '';

    meta.description = "SvelteKit web app source with pnpm dependencies installed (offline store)";
  });
in
{
  inherit src packageJson dependencies;
}
