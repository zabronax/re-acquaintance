# Components required for deployment of the homepage

locals {
  repo_root         = abspath("${path.root}/../../..")
  homepage_wrangler = jsondecode(file("${local.repo_root}/packages/homepage/wrangler.jsonc"))
}

data "external" "homepage_bundle" {
  program = ["node", "${path.module}/prepare-homepage.mts"]

  query = {
    flake   = local.repo_root
    package = "homepage"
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
      content_file = data.external.homepage_bundle.result.headers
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
