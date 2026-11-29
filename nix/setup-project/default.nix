{
  writeShellApplication,
  git,
  jq,
}:
{
  metadata,
}:
writeShellApplication {
  name = "setup-project";
  runtimeInputs = [
    git
    jq
  ];
  text = ''
    cd "$(git rev-parse --show-toplevel)"
    here=nix/setup-project
    "$here/welcome" ${metadata}
    "$here/components"
    "$here/host"
    "$here/vendors"
    printf '\n\n'
  '';
}
