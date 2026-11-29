# Wrangler project bundle

**wrangler-project-bundle** builds a pnpm project and installs the Worker bundle OpenTofu uploads. `deploy.json` at the output root is the contract for the Cloudflare worker module.

## Responsibilities

This type **owns**:

- **The production build** — `pnpm run build`, then `wrangler deploy --dry-run`.
- **The upload layout** — The bundled worker, static assets with Wrangler metadata removed, and `_headers` when the asset directory has one.
- **The deploy manifest** — Compatibility, the asset binding, and module paths, written to `$out/deploy.json`.

## Usage

```nix
mkWranglerProjectBundle = import ../wrangler-project-bundle {
  inherit lib stdenvNoCC nodejs pnpm;
};

bundle = mkWranglerProjectBundle {
  inherit (workspace) packageJson dependencies;
  inherit meta;
  passthru = { };
};
# $out/deploy.json, $out/worker/_worker.js, $out/assets/
```
