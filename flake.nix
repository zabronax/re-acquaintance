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
    in
    rec {
      apps = projectLib.eachSystem supportedSystems (
        { pkgs, ... }:
        {
          setup-project = {
            type = "app";
            program = pkgs.lib.getExe (
              projectLib.mkSetupProject pkgs {
                metadata = ./metadata.json;
              }
            );
          };
        }
      );

      devShells = projectLib.eachSystem supportedSystems (
        { pkgs, system, ... }:
        {
          default = pkgs.mkShell {
            name = "development";
            packages = with pkgs; [
              opentofu
              infisical
              gh # GitHub CLI
              cf # Cloudflare CLI
              wrangler
              nodejs_26
              pnpm
            ];
            shellHook = ''
              ${apps.${system}.setup-project.program}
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
        { pkgs, ... }:
        (treefmt-nix.lib.evalModule pkgs ./nix/treefmt.nix).config.build.wrapper
      );
    };
}
