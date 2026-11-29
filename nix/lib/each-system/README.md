# each system

**each-system** builds one attribute per system. The callback receives that system's package set.

## Responsibilities

This helper **owns**:

- **Per-system package sets** — Import `nixpkgs` once for each system in the list.
- **The attribute set** — One attribute per system, named by the system, holding whatever the callback returns.

## Usage

```nix
eachSystem = import ./each-system { inherit nixpkgs; };

devShells = eachSystem [ "x86_64-linux" "aarch64-darwin" ] (
  { pkgs, ... }: {
    default = pkgs.mkShell { };
  }
);
```
