# Cloudflare Worker

The **cloudflare-worker** module publishes one Worker from a Nix bundle. The bundle's `deploy.json` describes the version. This module chooses the account, the deployed name, and how traffic is rolled out.

## Responsibilities

This module **owns**:

- **The Worker shell** — Name, tags, and the `workers.dev` subdomain.
- **The version** — Compatibility, asset directory, asset binding, and module files, all taken from `deploy.json`.
- **The deployment** — A percentage rollout of that version.

The store path comes from [`nix-derivation`](../nix-derivation/README.md). This module does not build it.

`deploy.json` at the root of `bundle` has this shape:

```json
{
  "compatibility_date": "2026-11-26",
  "compatibility_flags": ["nodejs_als"],
  "main_module": "_worker.js",
  "assets": {
    "directory": "/nix/store/…/assets",
    "binding": "ASSETS"
  },
  "modules": [
    {
      "name": "_worker.js",
      "content_type": "application/javascript+module",
      "content_file": "/nix/store/…/worker/_worker.js"
    }
  ]
}
```

Paths are absolute. `main_module` matches one `modules[].name`. `assets.directory` is the directory of static files.

## Usage

```hcl
module "homepage" {
  source = "../../modules/cloudflare-worker"

  account_id = local.cloudflare_account_id
  name       = "homepage-web-application"
  bundle     = module.homepage_bundle.out
  tags = [
    "web-application",
    "homepage",
  ]
}
```

The calling configuration supplies the Cloudflare provider. `subdomain_enabled` and `previews_enabled` default to on. `percentage` defaults to `100`.

## Requirements

| Name     | Version |
| -------- | ------- |
| OpenTofu | >= 1.13 |

## Providers

| Name                  | Version   |
| --------------------- | --------- |
| cloudflare/cloudflare | ~> 5.29.0 |

## Resources

| Name | Type                          |
| ---- | ----------------------------- |
| this | cloudflare_worker             |
| this | cloudflare_worker_version     |
| this | cloudflare_workers_deployment |

## Inputs

| Name              | Description                                              | Type           | Default | Required |
| ----------------- | -------------------------------------------------------- | -------------- | ------- | -------- |
| account_id        | Cloudflare account that owns the Worker.                 | `string`       | —       | yes      |
| name              | Deployed Worker name.                                    | `string`       | —       | yes      |
| bundle            | Store path of a derivation that installed `deploy.json`. | `string`       | —       | yes      |
| tags              | Tags on the Worker.                                      | `list(string)` | `[]`    | no       |
| subdomain_enabled | Serve the Worker on its `workers.dev` subdomain.         | `bool`         | `true`  | no       |
| previews_enabled  | Serve preview URLs for Worker versions.                  | `bool`         | `true`  | no       |
| percentage        | Percentage of traffic served by this version.            | `number`       | `100`   | no       |

## Outputs

| Name         | Description                           |
| ------------ | ------------------------------------- |
| url          | `workers.dev` URL of the Worker.      |
| preview_urls | Preview URLs of the deployed version. |
