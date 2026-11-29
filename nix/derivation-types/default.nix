/**
  Builder scope for Wrangler web apps.

  `callPackage` fills each builder from `pkgs` by argument name. Node 26 is the
  one value this scope replaces. `mkWranglerWebApp pkgs` is the function the
  flake calls with `{ root, meta }`.
*/
{
  mkWranglerWebApp =
    pkgs:
    let
      scope = pkgs.lib.makeScope pkgs.newScope (self: {
        nodejs = pkgs.nodejs_26;

        mkPnpmProjectDependencies = self.callPackage ./pnpm-project-dependencies { };
        mkPnpmProjectRapports = self.callPackage ./pnpm-project-rapports { };
        mkWranglerProjectBundle = self.callPackage ./wrangler-project-bundle { };
        mkWranglerWebApp = self.callPackage ./wrangler-web-app { };
      });
    in
    scope.mkWranglerWebApp;
}
