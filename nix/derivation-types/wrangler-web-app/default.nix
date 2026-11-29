/**
  Compose a pnpm project deployed with Wrangler.

  `mkWranglerWebApp` returns the deploy bundle as `.#<app>`:

    $out/worker/_worker.js
    $out/assets/…

  The dependency workspace and rapports stay on that derivation as
  `.#<app>.dependencies` and `.#<app>.rapports.*`.
*/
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
  mkPnpmProjectDependencies = import ../pnpm-project-dependencies {
    inherit
      lib
      stdenvNoCC
      nodejs
      pnpm
      fetchPnpmDeps
      pnpmConfigHook
      ;
  };

  mkPnpmProjectRapports = import ../pnpm-project-rapports {
    inherit
      stdenvNoCC
      nodejs
      pnpm
      ;
  };

  mkWranglerProjectBundle = import ../wrangler-project-bundle {
    inherit
      lib
      stdenvNoCC
      nodejs
      pnpm
      ;
  };

  workspace = mkPnpmProjectDependencies {
    inherit root;
  };

  rapports = mkPnpmProjectRapports {
    inherit (workspace)
      src
      packageJson
      dependencies
      ;
  };
in
mkWranglerProjectBundle {
  inherit meta;
  inherit (workspace) packageJson dependencies;
  passthru = {
    inherit (workspace) dependencies;
    inherit rapports;
  };
}
