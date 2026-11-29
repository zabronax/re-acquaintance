resource "cloudflare_account" "re_acquaintance" {
  name = "re-acquaintance"
}

locals {
  development_zone_name = "dev.${local.metadata.project_domain}"
}

# Development deployment token
resource "time_rotating" "dev_token_timeperiod" {
  rotation_days = 30
}

resource "cloudflare_api_token" "development_deployment" {
  name       = "development-deployment"
  status     = "active"
  not_before = time_rotating.dev_token_timeperiod.rfc3339
  expires_on = timeadd(time_rotating.dev_token_timeperiod.rfc3339, "${30 * 24}h")

  # The following policies are required to:
  # - Manage Cloudflare Workers
  policies = []
}

resource "infisical_secret" "deployment_cloudflare_token" {
  name         = "deployment_cloudflare_token"
  workspace_id = infisical_project.this.id
  env_slug     = local.environments.development
  folder_path  = infisical_secret_folder.deployment.path

  value_wo         = cloudflare_api_token.development_deployment.value
  value_wo_version = 2
}

output "deployment_cloudflare_token" {
  description = "Token for Development deployment for cloudflare"
  sensitive   = false
  ephemeral   = false

  value = {
    name         = infisical_secret.deployment_cloudflare_token.name
    workspace_id = infisical_secret.deployment_cloudflare_token.workspace_id
    env_slug     = infisical_secret.deployment_cloudflare_token.env_slug
    folder_path  = infisical_secret.deployment_cloudflare_token.folder_path
  }
}
