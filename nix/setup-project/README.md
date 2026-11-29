# Setup project

**setup-project** is clone-local setup. The default dev shell runs it on enter; `nix run .#setup-project` does the same. Each check is a script in this folder and can be run on its own.

## Responsibilities

This app **owns**:

- **Project description** — A short identity line from `metadata.json` (name and description).
- **Important commands** — The few commands a clone must know, printed with the banner.
- **Project-local components** — Walk, install, and configure clone-local tools (git hooks today).
- **Host dependencies** — Probe the machine against what the project requires and print how to fix a miss.
- **Vendor requirements** — Instructions for SaaS, PaaS, and IaaS relationships and authentication (Infisical today).

It does not format the tree, run tests, or talk to vendor APIs on enter.

## Files

| File          | Owns                                             |
| ------------- | ------------------------------------------------ |
| `welcome`     | Description and important commands.              |
| `components`  | Project-local install and configure.             |
| `host`        | Host probes, requirement counts, and fix guides. |
| `vendors`     | Vendor relationship and authentication guides.   |
| `lib.sh`      | Shared `ok` / `need` / `rule` helpers.           |
| `default.nix` | The flake app that runs those scripts in order.  |

`githooks/setup` is the git-hooks primitive; `components` calls it.

## Usage

```nix
mkSetupProject pkgs {
  metadata = ./metadata.json;
}
# nix run .#setup-project
# ./nix/setup-project/host
```
