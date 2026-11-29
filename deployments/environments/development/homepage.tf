# Components required for deployment of the homepage

locals {
  homepage_root = "${path.root}/../../../packages/homepage"
  svelte_kit    = "${local.homepage_root}/.svelte-kit"

  # adapter-cloudflare writes a shim that imports the rest of .svelte-kit.
  # Wrangler bundles that graph at deploy time. The provider uploads
  # content_file as-is and does not read .assetsignore, so the bundle and a
  # filtered asset directory are prepared before this version is planned.
  homepage_wrangler    = jsondecode(file("${local.homepage_root}/wrangler.jsonc"))
  homepage_build_files = sort(tolist(fileset(local.svelte_kit, "**")))
  homepage_source_hash = sha256(join("", concat(
    [filesha256("${local.homepage_root}/wrangler.jsonc")],
    [for f in local.homepage_build_files : filesha256("${local.svelte_kit}/${f}")],
  )))
}

data "external" "homepage_bundle" {
  program = ["node", "${path.module}/prepare-homepage.mts"]

  query = {
    svelte_kit  = local.svelte_kit
    out_dir     = "${path.root}/.homepage"
    source_hash = local.homepage_source_hash
  }
}

resource "cloudflare_worker" "homepage" {
  name       = "homepage-web-application"
  account_id = local.cloudflare_account_id
  tags = [
    "web-application",
    "homepage",
  ]
  subdomain = {
    enabled          = true
    previews_enabled = true
  }
}

resource "cloudflare_worker_version" "homepage" {
  account_id = local.cloudflare_account_id
  worker_id  = cloudflare_worker.homepage.id

  compatibility_date  = local.homepage_wrangler.compatibility_date
  compatibility_flags = local.homepage_wrangler.compatibility_flags
  main_module         = data.external.homepage_bundle.result.main_module

  assets = {
    directory = data.external.homepage_bundle.result.assets
  }

  bindings = [{
    name = "ASSETS"
    type = "assets"
  }]

  modules = [
    {
      name         = data.external.homepage_bundle.result.main_module
      content_type = "application/javascript+module"
      content_file = data.external.homepage_bundle.result.worker
    },
    {
      name         = "_headers"
      content_type = "text/plain"
      content_file = "${local.svelte_kit}/cloudflare/_headers"
    },
  ]
}

resource "cloudflare_workers_deployment" "homepage" {
  account_id  = local.cloudflare_account_id
  script_name = cloudflare_worker.homepage.name

  strategy = "percentage"
  versions = [{
    version_id = cloudflare_worker_version.homepage.id
    percentage = 100
  }]
}

output "homepage" {
  description = "Details about the homepage deployment."
  sensitive   = false
  ephemeral   = false

  value = {
    url          = cloudflare_worker.homepage.subdomain.url
    preview_urls = cloudflare_worker_version.homepage.urls
  }
}
