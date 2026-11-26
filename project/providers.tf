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

variable "github_token" {
  description = "Token for managing the GitHub repository"
  ephemeral   = true
  sensitive   = true
}

provider "github" {
  token = var.github_token
}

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
