data "infisical_projects" "this" {
  slug = "re-acquaintance"
}

data "cloudflare_account" "this" {
  filter = {
    name = "re-acquaintance"
  }
}

locals {
  infisical_project_id  = data.infisical_projects.this.id
  cloudflare_account_id = data.cloudflare_account.this.id
  environment           = "dev"
  secret_folder         = "/deployment"
}
