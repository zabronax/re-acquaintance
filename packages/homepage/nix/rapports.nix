/**
  Homepage Nix rapports — commands, artefacts, and tooling live here.
  `mkWranglerWebApp` returns the bundle as `.#homepage`. The dependency workspace and
  rapports stay on that derivation (`.#homepage.dependencies`, `.#homepage.rapports`).

  Rapports run against the **offline `dependencies` tree**, which does not run
  `prepare`. The lint rapport is ESLint. The check rapport is `pnpm run check`
  (Wrangler types, SvelteKit sync, svelte-check). The unit rapport is the Vitest
  client project (`vitest --run --project client`). Formatting is the tree-wide
  `nix fmt` check, not one of these. Lint, check, and unit copy that tree (the
  store path is read-only), then write `$app/tsconfig` and the Paraglide modules
  those commands import. Inlang's plugins are loaded from node_modules; the
  sandbox has no network. Unit tests launch Chrome for Testing from this
  directory (`chrome-for-testing.nix`), the revision Playwright 1.65.1 expects.

  A rapport derivation succeeds when the check **ran**; non-compliance is recorded
  in `$out` (`exit`, `log`) rather than failing the build.
*/
{ mkRapport, pkgs }:
let
  chrome = pkgs.lib.getExe (pkgs.callPackage ./chrome-for-testing.nix { });

  # Subshell so `set -e` stops on the first failure without aborting the
  # builder. `&&` cannot start the next line: Bash treats that as a syntax
  # error, skips the rest, and the derivation still succeeds.
  record = id: cmd: ''
    set +e
    (
      set -e
      ${cmd}
    ) > "$out/${id}.log" 2>&1
    echo $? > "$out/${id}.exit"
    set -e
  '';

  # Writable copy, then SvelteKit's tsconfig and the Paraglide modules.
  prepare = id: ''
    work=$TMPDIR/${id}-workspace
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
          --silent
  '';
in
{
  lint = mkRapport {
    name = "lint";
    rapportPhase = record "lint" ''
      ${prepare "lint"}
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
      export WRANGLER_SEND_METRICS=false
      ${prepare "check"}
      pnpm run check
    '';
  };

  unit = mkRapport {
    name = "unit";
    extraAttrs = pkgs.lib.optionalAttrs pkgs.stdenv.hostPlatform.isDarwin {
      __darwinAllowLocalNetworking = true;
    };
    rapportPhase = record "unit" ''
      export CHROMIUM_EXECUTABLE=${pkgs.lib.escapeShellArg chrome}
      export DBUS_SESSION_BUS_ADDRESS=disabled:
      ${prepare "unit"}
      # `pnpm run -- --run` forwards the extra `--`, and Vitest then treats
      # `--project` as a file filter and runs the visual-regression project too.
      pnpm exec vitest --run --project client
    '';
  };
}
