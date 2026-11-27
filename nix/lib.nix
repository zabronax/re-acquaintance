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

  mkWebApp =
    pkgs: args:
    import ./derivation-types/web-app.nix {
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
