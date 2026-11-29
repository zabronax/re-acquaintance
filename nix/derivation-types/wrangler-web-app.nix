/**
  Pure builders for a pnpm project deployed with Wrangler.

  `mkWranglerWebApp` returns the deploy bundle as `.#<app>`:

    $out/worker/_worker.js
    $out/assets/…

  The dependency workspace and rapports stay on that derivation as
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
    Run `pnpm run build`, then `wrangler deploy --dry-run`, and install the
    bundle Wrangler would upload.

    `@sveltejs/adapter-cloudflare` leaves a shim at
    `.svelte-kit/cloudflare/_worker.js` that imports `../cloudflare-tmp` and
    `../output`. Those paths only resolve inside the project tree, so Wrangler
    bundles there. The installed output is just `worker/` and `assets/`.
    Dry-run skips the upload API. `HOME` is empty so it does not read a
    Wrangler login either.
  */
  mkWranglerProjectBundle =
    {
      stdenvNoCC,
      nodejs,
      pnpm,
      packageJson,
      dependencies,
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
      # and supply-chain checks, and pending lifecycle scripts (`prepare`,
      # native postinstalls). The homepage script reads its Inlang plugins from
      # node_modules instead of jsDelivr; the sandbox still has no network.
      # pnpm and wrangler also write under $HOME.
      buildPhase = ''
        runHook preBuild
        export HOME=$TMPDIR
        export XDG_CONFIG_HOME=$TMPDIR
        export CI=true
        export WRANGLER_SEND_METRICS=false
        pnpm run build
        node node_modules/wrangler/bin/wrangler.js deploy --dry-run --outdir "$PWD/.wrangler-bundle"
        runHook postBuild
      '';

      installPhase = ''
        runHook preInstall
        node ${./../stage-wrangler-output.mjs} "$PWD" "$PWD/.wrangler-bundle" "$out"
        runHook postInstall
      '';
    };

  /**
    Bind the toolchain, install the pnpm workspace, then return the Wrangler
    bundle. `meta` is the callsite package metadata. Dependencies and rapports
    are attributes of that derivation, so `nix build .#<app>` is the bundle.
  */
  mkWranglerWebApp =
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
    mkWranglerProjectBundle {
      inherit
        stdenvNoCC
        nodejs
        pnpm
        meta
        ;
      inherit (workspace) packageJson dependencies;
      passthru = {
        inherit (workspace) dependencies;
        inherit rapports;
      };
    };
in
mkWranglerWebApp
