{
  lib,
  stdenvNoCC,
  nodejs,
  pnpm,
  fetchPnpmDeps,
  pnpmConfigHook,
}:

/**
  SvelteKit web app factory (pnpm only). Returns an attrset of derivations so
  flake targets look like `.#<app>.dependencies` and later `.#<app>.rapports.*`.

  `root` is a flake path (git-filtered tree). Regenerate `pnpm-deps.hash` after
  lockfile changes: clear the file, build `.#<app>.dependencies`, copy `got:`.
*/
args:
let
  root = args.root;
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
    pname = packageJson.name;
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
      fetcherVersion = 4;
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

  mkRapport =
    {
      name,
      rapportPhase,
      nativeBuildInputs ? [ ],
      env ? { },
    }:
    stdenvNoCC.mkDerivation {
      pname = "${packageJson.name}-rapport-${name}";
      version = packageJson.version;
      src = dependencies;
      dontUnpack = true;
      dontBuild = true;
      nativeBuildInputs = [
        nodejs
        pnpm
      ]
      ++ nativeBuildInputs;
      inherit env;
      installPhase = ''
        runHook preInstall
        mkdir -p "$out"
        echo ${name} > "$out/name"
        cd ${dependencies}
        ${rapportPhase}
        runHook postInstall
      '';
    };

  rapportsFile = "${src}/nix/rapports.nix";

  rapports =
    if builtins.pathExists rapportsFile then import rapportsFile { inherit mkRapport; } else { };
in
{
  inherit dependencies rapports;
}
