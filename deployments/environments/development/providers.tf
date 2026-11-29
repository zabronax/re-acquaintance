terraform {
  required_providers {
    infisical = {
      source  = "infisical/infisical"
      version = "~> 0.20.23"
    }

    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 5.29.0"
    }

    external = {
      source  = "hashicorp/external"
      version = "~> 2.4.2"
    }
  }
}

# ==================
# = Secret Manager =
# ==================
variable "infisical_client_id" {
  description = "Client ID to use for interacting with Infisical"
  ephemeral   = true
  sensitive   = true
}

variable "infisical_client_secret" {
  description = "Client secret for interacting with Infisical"
  ephemeral   = true
  sensitive   = true
}

provider "infisical" {
  host = "https://eu.infisical.com"
  auth = {
    universal = {
      client_id     = var.infisical_client_id
      client_secret = var.infisical_client_secret
    }
  }
}

# ===============
# = Deployments =
# ===============

ephemeral "infisical_secret" "deployment_cloudflare_token" {
  name         = "deployment_cloudflare_token"
  workspace_id = local.infisical_project_id
  env_slug     = local.environment
  folder_path  = local.secret_folder
}

provider "cloudflare" {
  api_token = ephemeral.infisical_secret.deployment_cloudflare_token.value
}
