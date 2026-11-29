/**
  Run `pnpm run build`, then `wrangler deploy --dry-run`, and install the
  bundle Wrangler would upload.

  `@sveltejs/adapter-cloudflare` leaves a shim at
  `.svelte-kit/cloudflare/_worker.js` that imports `../cloudflare-tmp` and
  `../output`. Those paths only resolve inside the project tree, so Wrangler
  bundles there. Dry-run skips the upload API. `HOME` is empty so it does not
  read a Wrangler login either.

  The dry-run outdir is the bundled worker plus a timestamped README. Static
  files stay in `assets.directory`. OpenTofu uploads a different layout:

    $out/worker/_worker.js
    $out/worker/_worker.js.map   (when Wrangler emits one)
    $out/_headers                (when the asset directory has one)
    $out/assets/…                (asset directory, Wrangler metadata removed)
*/
{
  lib,
  stdenvNoCC,
  nodejs,
  pnpm,
}:
{
  packageJson,
  dependencies,
  meta,
  passthru,
}:
let
  wranglerConfig = builtins.fromJSON (builtins.readFile "${dependencies}/wrangler.jsonc");
  assetDirectory = wranglerConfig.assets.directory or "";
in
assert assetDirectory != "" || throw "wrangler.jsonc is missing assets.directory";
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

    # Bundled worker from the dry-run outdir. The README there carries a
    # generation timestamp, so it stays behind.
    mkdir -p "$out/worker"
    cp -p .wrangler-bundle/_worker.js "$out/worker/_worker.js"
    if [[ -f .wrangler-bundle/_worker.js.map ]]; then
      cp -p .wrangler-bundle/_worker.js.map "$out/worker/_worker.js.map"
    fi

    # OpenTofu uploads _headers as its own text module, not as a static file.
    asset_dir=${lib.escapeShellArg assetDirectory}
    if [[ -f "$asset_dir/_headers" ]]; then
      cp -p "$asset_dir/_headers" "$out/_headers"
    fi

    # Wrangler never uploads .assetsignore, _headers, or _redirects. The
    # asset directory's .assetsignore adds basenames (the adapter lists the
    # shim, routes, headers, and redirects). Comments and negations are skipped.
    declare -A skip=()
    skip[.assetsignore]=1
    skip[_headers]=1
    skip[_redirects]=1
    if [[ -f "$asset_dir/.assetsignore" ]]; then
      while IFS= read -r line || [[ -n "$line" ]]; do
        line="''${line#"''${line%%[![:space:]]*}"}"
        line="''${line%"''${line##*[![:space:]]}"}"
        [[ -z "$line" || "$line" == \#* || "$line" == !* ]] && continue
        line="''${line#/}"
        skip["''${line##*/}"]=1
      done < "$asset_dir/.assetsignore"
    fi

    # Remaining files are the static assets. An empty copy means the asset
    # directory was missing or everything in it was metadata.
    mkdir -p "$out/assets"
    while IFS= read -r -d "" file; do
      rel="''${file#"$asset_dir"/}"
      base="''${rel##*/}"
      [[ -n "''${skip[$base]+x}" ]] && continue
      mkdir -p "$out/assets/$(dirname -- "$rel")"
      cp -p "$file" "$out/assets/$rel"
    done < <(find "$asset_dir" -type f -print0)

    if [[ -z "$(find "$out/assets" -type f -print -quit)" ]]; then
      echo "asset staging copied no files from $asset_dir" >&2
      exit 1
    fi
    runHook postInstall
  '';
}
