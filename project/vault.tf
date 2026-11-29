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
  folder_path      = "/"

  description  = "Secrets for 3rd party vendors"
  force_delete = false
}

resource "infisical_secret_folder" "deployment" {
  name             = "deployment"
  project_id       = infisical_project.this.id
  environment_slug = local.environments.development
  folder_path      = "/"

  description  = "Secrets for deployment"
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
  github_token_version = 2
}

resource "infisical_secret" "github_token" {
  name         = "github_token"
  workspace_id = infisical_project.this.id
  env_slug     = local.environments.development
  folder_path  = infisical_secret_folder.vendors.path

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
  folder_path  = infisical_secret_folder.vendors.path

  depends_on = [infisical_secret.github_token]
}

# ==============
# = Cloudflare =
# ==============

variable "cloudflare_token" {
  description = "Token for managing the Cloudflare. Remember to bump the related version number when rolling over."
  type        = string
  ephemeral   = true
  sensitive   = true
  default     = ""
}

variable "cloudflare_email" {
  description = "Email the Cloudflare Super Admin. Remember to bump the related version number when rolling over."
  type        = string
  ephemeral   = true
  sensitive   = true
  default     = ""
}

locals {
  # Increment this value when needing to provide a new Cloudflare token value
  cloudflare_token_version = 2
  cloudflare_email_version = 1
}

resource "infisical_secret" "cloudflare_token" {
  name         = "cloudflare_token"
  workspace_id = infisical_project.this.id
  env_slug     = local.environments.development
  folder_path  = infisical_secret_folder.vendors.path

  value_wo         = var.cloudflare_token
  value_wo_version = local.cloudflare_token_version

  secret_reminder = {
    repeat_days = 7
    note        = "Rotate using Cloudflare admin rights"
  }
}

resource "infisical_secret" "cloudflare_email" {
  name         = "cloudflare_email"
  workspace_id = infisical_project.this.id
  env_slug     = local.environments.development
  folder_path  = infisical_secret_folder.vendors.path

  value_wo         = var.cloudflare_email
  value_wo_version = local.cloudflare_email_version
}

ephemeral "infisical_secret" "cloudflare_token" {
  name         = "cloudflare_token"
  workspace_id = infisical_project.this.id
  env_slug     = local.environments.development
  folder_path  = infisical_secret_folder.vendors.path

  depends_on = [infisical_secret.cloudflare_token]
}

ephemeral "infisical_secret" "cloudflare_email" {
  name         = "cloudflare_email"
  workspace_id = infisical_project.this.id
  env_slug     = local.environments.development
  folder_path  = infisical_secret_folder.vendors.path

  depends_on = [infisical_secret.cloudflare_email]
}
