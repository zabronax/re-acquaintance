/**
  Homepage Nix rapports — commands, artefacts, and tooling live here.
  `mkWranglerWebApp` returns the bundle as `.#homepage`. The dependency workspace and
  rapports stay on that derivation (`.#homepage.dependencies`, `.#homepage.rapports.*`).

  Rapports run against the **offline `dependencies` tree** (no `prepare` / generated
  Paraglide output). That can differ from `nix develop` until those steps are part
  of the workspace or a rapport phase.

  A rapport derivation succeeds when the check **ran**; non-compliance is recorded
  in `$out` (`exit`, `log`) rather than failing the build.
*/
{ mkRapport }:
let
  record = id: cmd: ''
    set +e
    ${cmd} > "$out/${id}.log" 2>&1
    echo $? > "$out/${id}.exit"
    set -e
  '';
in
{
  lint = mkRapport {
    name = "lint";
    rapportPhase = record "lint" "pnpm run lint";
  };

  i18n = mkRapport {
    name = "i18n";
    rapportPhase = record "i18n" "pnpm run i18n:check";
  };
}
