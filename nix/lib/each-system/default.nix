{
  nixpkgs,
}:

systemsList: callback:

nixpkgs.lib.genAttrs systemsList (
  system:
    let
      pkgs = import nixpkgs {
        inherit system;
      };
    in
    callback {
      inherit system pkgs;
    }
)
