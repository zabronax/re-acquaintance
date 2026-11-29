# Homepage Worker. The bundle manifest comes from the Nix package. This
# stack chooses the account, the deployed name, and the tags.

locals {
  repo_root = abspath("${path.root}/../../..")
}

module "homepage_bundle" {
  source = "../../modules/nix-derivation"

  flake   = local.repo_root
  package = "homepage"
}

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

output "homepage" {
  description = "Details about the homepage deployment."
  sensitive   = false
  ephemeral   = false

  value = {
    url          = module.homepage.url
    preview_urls = module.homepage.preview_urls
  }
}
