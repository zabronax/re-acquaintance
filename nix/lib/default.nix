{
  nixpkgs,
}:
{
  eachSystem = import ./each-system {
    inherit nixpkgs;
  };
}
