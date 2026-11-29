{
  description = "Relearning coding after a year long hiatus.";

  inputs = {
    nixpkgs.url = "github:nixos/nixpkgs?ref=nixos-unstable";
    treefmt-nix = {
      url = "github:numtide/treefmt-nix";
      inputs.nixpkgs.follows = "nixpkgs";
    };
  };

  outputs =
    { nixpkgs, treefmt-nix, ... }:
    let
      projectLib = import ./nix { inherit nixpkgs; };

      supportedSystems = [
        "x86_64-linux"
        "aarch64-darwin"
      ];

      treefmtEval = projectLib.eachSystem supportedSystems (
        { pkgs, ... }:
        treefmt-nix.lib.evalModule pkgs ./nix/treefmt.nix
      );
    in
    {
      devShells = projectLib.eachSystem supportedSystems (
        { pkgs, ... }: {
          default = pkgs.mkShell {
            name = "development";
            packages = with pkgs; [
              opentofu
              infisical
              cf # Cloudflare CLI
              wrangler
              nodejs_26
              pnpm
            ];
            shellHook = ''
              git config core.hooksPath githooks
            '';
          };
        }
      );

      packages = projectLib.eachSystem supportedSystems (
        { pkgs, ... }:
        let
          mkWranglerWebApp = projectLib.mkWranglerWebApp pkgs;
        in
        {
          homepage = mkWranglerWebApp {
            root = ./packages/homepage;
            meta = {
              description = "Multilingual public web front door.";
              platforms = supportedSystems;
            };
          };
        }
      );

      formatter = projectLib.eachSystem supportedSystems (
        { system, ... }:
        treefmtEval.${system}.config.build.wrapper
      );
    };
}
