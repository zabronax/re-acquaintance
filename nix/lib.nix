{
  nixpkgs,
}:
{
  eachSystem = import ./each-system.nix {
    inherit nixpkgs;
  };
}
