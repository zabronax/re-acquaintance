/**
  Build rapport derivations from `${src}/nix/rapports.nix` against the offline
  dependency workspace. A missing rapports file yields an aggregate with no
  children.

  The result is that aggregate. `.#<app>.rapports` links every rapport, and
  `.#<app>.rapports.<name>` is that rapport. Each rapport runs with
  `dependencies` as its source (`dontUnpack`), so the phase sees the installed
  tree rather than a fresh unpack of `root`.
*/
{
  lib,
  pkgs,
  linkFarm,
  stdenvNoCC,
  nodejs,
  pnpm,
}:
{
  src,
  packageJson,
  dependencies,
}:
let
  mkRapport =
    {
      name,
      rapportPhase,
      nativeBuildInputs ? [ ],
      env ? { },
      # Extra mkDerivation attributes. Darwin browser tests need
      # `__darwinAllowLocalNetworking` so Chromium can reach Vitest on localhost.
      extraAttrs ? { },
    }:
    stdenvNoCC.mkDerivation (
      {
        pname = "${packageJson.name}-rapport-${name}";
        version = packageJson.version;
        src = dependencies;
        dontUnpack = true;
        dontBuild = true;
        nativeBuildInputs = [
          nodejs
          pnpm
        ]
        ++ nativeBuildInputs;
        inherit env;
        installPhase = ''
          runHook preInstall
          mkdir -p "$out"
          echo ${name} > "$out/name"
          cd ${dependencies}
          # The workspace is already installed. Skip pnpm's pre-script
          # reinstall, which would re-verify the lockfile against the registry.
          export pnpm_config_verify_deps_before_run=false
          ${rapportPhase}
          runHook postInstall
        '';
      }
      // extraAttrs
    );

  rapportsFile = "${src}/nix/rapports.nix";
  checks =
    if builtins.pathExists rapportsFile then import rapportsFile { inherit mkRapport pkgs; } else { };
  aggregate = linkFarm "${packageJson.name}-rapports" (
    lib.mapAttrsToList (name: path: {
      inherit name path;
    }) checks
  );
in
aggregate // checks
