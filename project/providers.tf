terraform {
  required_providers {
    github = {
      source  = "integrations/github"
      version = "~> 6.13"
    }

    infisical = {
      source  = "infisical/infisical"
      version = "~> 0.20.23"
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

# ===========================
# = Provider configurations =
# ===========================

provider "github" {
  token = ephemeral.infisical_secret.github_token.value
}
