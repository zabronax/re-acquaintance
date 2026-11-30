/**
  Homepage Nix rapports — commands, artefacts, and tooling live here.
  `mkWranglerWebApp` returns the bundle as `.#homepage`. The dependency workspace and
  rapports stay on that derivation (`.#homepage.dependencies`, `.#homepage.rapports`).

  Rapports run against the **offline `dependencies` tree**, which does not run
  `prepare`. The lint rapport is ESLint. The check rapport is `pnpm run check`
  (Wrangler types, SvelteKit sync, svelte-check). Formatting is the tree-wide
  `nix fmt` check, not either of these. Lint and check copy that tree (the store
  path is read-only), then write `$app/tsconfig` and the Paraglide modules
  type-aware rules need. Inlang's plugins are loaded from node_modules; the
  sandbox has no network.

  A rapport derivation succeeds when the check **ran**; non-compliance is recorded
  in `$out` (`exit`, `log`) rather than failing the build.
*/
{ mkRapport }:
let
  # Brace group so a multi-line command is one shell command. A trailing
  # newline would otherwise leave the redirect attached to an empty command,
  # which truncates the log and records exit 0.
  record = id: cmd: ''
    set +e
    {
      ${cmd}
    } > "$out/${id}.log" 2>&1
    echo $? > "$out/${id}.exit"
    set -e
  '';
in
{
  lint = mkRapport {
    name = "lint";
    rapportPhase = record "lint" ''
      work=$TMPDIR/lint-workspace
      rm -rf "$work"
      cp -a . "$work"
      chmod -R u+w "$work"
      cd "$work"
      export HOME=$TMPDIR
      export CI=true
      node node_modules/@sveltejs/kit/svelte-kit.js sync &&
        NODE_OPTIONS='--import ./nix/offline-inlang-plugins.mjs' \
          node node_modules/@inlang/paraglide-js/bin/run.js compile \
            --project ./project.inlang \
            --outdir ./src/lib/paraglide \
            --strategy url baseLocale \
            --emit-ts-declarations \
            --silent &&
        pnpm run lint
    '';
  };

  i18n = mkRapport {
    name = "i18n";
    rapportPhase = record "i18n" "pnpm run i18n:check";
  };

  check = mkRapport {
    name = "check";
    rapportPhase = record "check" ''
      work=$TMPDIR/check-workspace
      rm -rf "$work"
      cp -a . "$work"
      chmod -R u+w "$work"
      cd "$work"
      export HOME=$TMPDIR
      export CI=true
      export WRANGLER_SEND_METRICS=false
      node node_modules/@sveltejs/kit/svelte-kit.js sync &&
        NODE_OPTIONS='--import ./nix/offline-inlang-plugins.mjs' \
          node node_modules/@inlang/paraglide-js/bin/run.js compile \
            --project ./project.inlang \
            --outdir ./src/lib/paraglide \
            --strategy url baseLocale \
            --emit-ts-declarations \
            --silent &&
        pnpm run check
    '';
  };
}
