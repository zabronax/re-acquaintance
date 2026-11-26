locals {
  environments = {
    development = "dev"
  }
  folders = {
    vendors = "/vendors"
  }
}

resource "infisical_project" "this" {
  name = local.metadata.project_name
  slug = local.metadata.project_name
  type = "secret-manager"

  description           = local.metadata.project_description
  has_delete_protection = true
}

resource "infisical_secret_folder" "vendors" {
  name             = "vendors"
  project_id       = infisical_project.this.id
  environment_slug = local.environments.development
  folder_path      = local.folders.vendors

  description  = "Secrets for 3rd party vendors"
  force_delete = false
}

# ==========
# = GitHub =
# ==========

variable "github_token" {
  description = "Token for managing the GitHub repository. Remember to bump the related version number when rolling over."
  type        = string
  ephemeral   = true
  sensitive   = true
  default     = ""
}

locals {
  # Increment this value when needing to provide a new GitHub token value
  github_token_version = 1
}

resource "infisical_secret" "github_token" {
  name         = "github_token"
  workspace_id = infisical_project.this.id
  env_slug     = local.environments.development
  folder_path  = local.folders.vendors

  value_wo         = var.github_token
  value_wo_version = local.github_token_version

  secret_reminder = {
    repeat_days = 7
    note        = "Rotate using GitHub admin rights"
  }
}

ephemeral "infisical_secret" "github_token" {
  name         = "github_token"
  workspace_id = infisical_project.this.id
  env_slug     = local.environments.development
  folder_path  = local.folders.vendors
}
