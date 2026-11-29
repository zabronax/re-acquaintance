# Nix derivation

The **nix-derivation** module builds one flake package and returns its store path. It does not interpret the output. Callers decide what the path means.

## Responsibilities

This module **owns**:

- **Building a named package** — `nix build <flake>#<package>` on every plan, through the `external` data source.
- **Returning the store path** — `out` is the absolute path Nix printed. The module does not copy or rewrite that directory.

A Cloudflare Worker published from that path is [`cloudflare-worker`](../cloudflare-worker/README.md).

## Usage

```hcl
module "homepage_bundle" {
  source = "../../modules/nix-derivation"

  flake   = abspath("${path.root}/../../..")
  package = "homepage"
}
```

`flake` is an absolute path. Plan and apply need `nix` and `node` on `PATH`.

## Requirements

| Name     | Version            |
| -------- | ------------------ |
| OpenTofu | >= 1.13            |
| node     | runs `build.mts`   |
| nix      | builds the package |

## Providers

| Name               | Version  |
| ------------------ | -------- |
| hashicorp/external | ~> 2.4.2 |

## Data sources

| Name    | Type     |
| ------- | -------- |
| package | external |

## Inputs

| Name    | Description                                           | Type     | Default | Required |
| ------- | ----------------------------------------------------- | -------- | ------- | -------- |
| flake   | Absolute path to the flake that contains the package. | `string` | —       | yes      |
| package | Flake package name to build.                          | `string` | —       | yes      |

## Outputs

| Name | Description                      |
| ---- | -------------------------------- |
| out  | Store path of the built package. |
