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
  # - Read Account information
  policies = [
    # Account introspection
    {
      effect = "allow"
      permission_groups = [
        { id : "c1fde68c7bcc44588cbb6ddbc16d6480" }
      ]
      resources = jsonencode({
        "com.cloudflare.api.account.${cloudflare_account.re_acquaintance.id}" = "*"
      })
    },
    # Worker Admin
    {
      effect = "allow"
      permission_groups = [
        { id = "98d78cd2433d4c3687191bc0244ef948" }
      ],
      resources = jsonencode({
        "com.cloudflare.api.account.${cloudflare_account.re_acquaintance.id}" = "*"
      })
    }
  ]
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
