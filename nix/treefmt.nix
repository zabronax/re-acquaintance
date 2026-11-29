# One formatter for the tree. Nix and OpenTofu are selected by file type.
# Prettier is selected by file type, then dispatched to whichever package
# owns the nearest config.
{
  pkgs,
  lib,
  ...
}:
let
  formatWithNearestPrettier = pkgs.writeShellScriptBin "format-with-nearest-prettier" ''
    export PATH=${lib.makeBinPath [ pkgs.nodejs_26 ]}:$PATH
    export FORMAT_NODE=${lib.getExe pkgs.nodejs_26}
    exec ${lib.getExe pkgs.python3} ${./format-with-nearest-prettier.py} "$@"
  '';
in
{
  projectRootFile = "flake.nix";

  programs.nixfmt.enable = true;
  programs.terraform.enable = true;

  settings.formatter.prettier = {
    command = "${formatWithNearestPrettier}/bin/format-with-nearest-prettier";
    includes = [
      "*.cjs"
      "*.css"
      "*.cts"
      "*.html"
      "*.js"
      "*.json"
      "*.json5"
      "*.jsx"
      "*.md"
      "*.mdx"
      "*.mjs"
      "*.mts"
      "*.scss"
      "*.svelte"
      "*.svx"
      "*.ts"
      "*.tsx"
      "*.yaml"
      "*.yml"
    ];
    excludes = [
      "pnpm-lock.yaml"
      "**/pnpm-lock.yaml"
      "yarn.lock"
      "**/yarn.lock"
      "bun.lock"
      "**/bun.lock"
      "bun.lockb"
      "**/bun.lockb"
      "worker-configuration.d.ts"
      "**/worker-configuration.d.ts"
    ];
  };
}
