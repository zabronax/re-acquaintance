/**
  Pure builders for a pnpm project, composed by `mkWebApp` into the flake
  package shape `.#<app>.dependencies` and `.#<app>.rapports.*`.
*/
let
  /**
    Copy `root` (a flake path; drop any on-disk `node_modules`) and install
    dependencies from the pnpm store.

    `pnpm-deps.hash` sits next to `package.json`. Regenerate it after lockfile
    changes: clear the file, build `.#<app>.dependencies`, and copy the `got:` line.

    Returns the filtered source, parsed `package.json`, and the installed workspace
    so composition can thread them into rapports without recomputing them.
  */
  mkPnpmProjectDependencies =
    {
      lib,
      stdenvNoCC,
      nodejs,
      pnpm,
      fetchPnpmDeps,
      pnpmConfigHook,
      root,
    }:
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
    in
    {
      inherit src packageJson dependencies;
    };

  /**
    Build rapport derivations from `${src}/nix/rapports.nix` against the offline
    dependency workspace. A missing rapports file yields an empty attrset.

    Each rapport runs with `dependencies` as its source (`dontUnpack`), so the
    phase sees the installed tree rather than a fresh unpack of `root`.
  */
  mkPnpmProjectRapports =
    {
      stdenvNoCC,
      nodejs,
      pnpm,
      src,
      packageJson,
      dependencies,
    }:
    let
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
    in
    if builtins.pathExists rapportsFile then import rapportsFile { inherit mkRapport; } else { };

  /**
    Bind the toolchain, install the pnpm workspace, then attach rapports.

    SvelteKit web app factory (pnpm only). `root` is a flake path (git-filtered tree).
  */
  mkWebApp =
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
      workspace = mkPnpmProjectDependencies {
        inherit
          lib
          stdenvNoCC
          nodejs
          pnpm
          fetchPnpmDeps
          pnpmConfigHook
          root
          ;
      };

      rapports = mkPnpmProjectRapports {
        inherit stdenvNoCC nodejs pnpm;
        inherit (workspace) src packageJson dependencies;
      };
    in
    {
      inherit (workspace) dependencies;
      inherit rapports;
    };
in
mkWebApp
