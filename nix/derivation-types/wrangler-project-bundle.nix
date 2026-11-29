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
{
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
}
