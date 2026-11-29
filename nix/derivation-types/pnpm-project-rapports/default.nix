/**
  Build rapport derivations from `${src}/nix/rapports.nix` against the offline
  dependency workspace. A missing rapports file yields an empty attrset.

  Each rapport runs with `dependencies` as its source (`dontUnpack`), so the
  phase sees the installed tree rather than a fresh unpack of `root`.
*/
{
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
    }:
    stdenvNoCC.mkDerivation {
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
        ${rapportPhase}
        runHook postInstall
      '';
    };

  rapportsFile = "${src}/nix/rapports.nix";
in
if builtins.pathExists rapportsFile then import rapportsFile { inherit mkRapport; } else { }
