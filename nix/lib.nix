{
  nixpkgs,
}:
let
  eachSystem = import ./each-system.nix {
    inherit nixpkgs;
  };
in
{
  inherit eachSystem;

  mkWranglerWebApp =
    pkgs: args:
    import ./derivation-types/wrangler-web-app.nix {
      inherit (pkgs)
        lib
        stdenvNoCC
        pnpm
        fetchPnpmDeps
        pnpmConfigHook
        ;
      nodejs = pkgs.nodejs_26;
    } args;
}
