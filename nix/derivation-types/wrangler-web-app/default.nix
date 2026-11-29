/**
  Compose a pnpm project deployed with Wrangler.

  `mkWranglerWebApp` returns the deploy bundle as `.#<app>`:

    $out/worker/_worker.js
    $out/assets/…

  The dependency workspace and rapports stay on that derivation as
  `.#<app>.dependencies` and `.#<app>.rapports`. `.#<app>.rapports.<name>` is one rapport.

  The three builders come from the derivation-types scope. This function
  names them and threads the project through; it does not carry the toolchain.
*/
{
  mkPnpmProjectDependencies,
  mkPnpmProjectRapports,
  mkWranglerProjectBundle,
}:
{
  root,
  meta,
}:
let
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
