/**
  Pure builders for a pnpm project. `mkWebApp` returns the built runtime as
  `.#<app>`. The dependency workspace and rapports stay on that derivation as
  `.#<app>.dependencies` and `.#<app>.rapports.*`.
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
    Run `pnpm run build` in a writable copy of the dependency workspace and
    copy `outputDir` (a path relative to the project root) onto `$out`.

    The directory is a parameter because adapters do not share one output path.
    `@sveltejs/adapter-cloudflare` 8 is a particularly awkward case: Wrangler
    `assets.directory` (`.svelte-kit/cloudflare`) holds the static files and
    `_worker.js`, but that worker imports `../cloudflare-tmp/server.js`, which
    imports `../output/server`. Those relative paths only survive together when
    `outputDir` is `.svelte-kit`. The server bundle then only needs Node
    built-ins and `cloudflare:workers`.
  */
  mkPnpmProjectBuildArtefact =
    {
      lib,
      stdenvNoCC,
      nodejs,
      pnpm,
      packageJson,
      dependencies,
      outputDir,
      meta,
      passthru,
    }:
    stdenvNoCC.mkDerivation {
      pname = packageJson.name;
      version = packageJson.version;
      src = dependencies;
      inherit meta passthru;

      nativeBuildInputs = [
        nodejs
        pnpm
      ];

      # `pnpm run build` is the package script plus pnpm's own prelude: lockfile
      # and supply-chain checks, pending lifecycle scripts (`prepare`, native
      # postinstalls), and whatever those tools fetch (the registry, Inlang
      # plugins on jsDelivr). The JS build is not a closed input. Leave it.
      # pnpm and wrangler also write under $HOME.
      buildPhase = ''
        runHook preBuild
        export HOME=$TMPDIR
        pnpm run build
        runHook postBuild
      '';

      installPhase = ''
        runHook preInstall
        if [[ ! -d ${lib.escapeShellArg outputDir} ]]; then
          echo "pnpm run build did not create ${outputDir}" >&2
          exit 1
        fi
        mkdir -p "$out"
        cp -a -- ${lib.escapeShellArg outputDir}/. "$out/"
        runHook postInstall
      '';
    };

  /**
    Bind the toolchain, install the pnpm workspace, then return the runtime
    derivation. `meta` is the callsite package metadata. Dependencies and
    rapports are attributes of that derivation, so `nix build .#<app>` is the
    runtime.

    SvelteKit web app factory (pnpm only). `root` is a flake path (git-filtered tree).
    `outputDir` is the project-relative directory `pnpm run build` fills in.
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
    {
      root,
      outputDir,
      meta,
    }:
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
    mkPnpmProjectBuildArtefact {
      inherit
        lib
        stdenvNoCC
        nodejs
        pnpm
        outputDir
        meta
        ;
      inherit (workspace) packageJson dependencies;
      passthru = {
        inherit (workspace) dependencies;
        inherit rapports;
      };
    };
in
mkWebApp
