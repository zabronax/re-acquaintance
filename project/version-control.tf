terraform {
  required_providers {
    github = {
      source  = "integrations/github"
      version = "~> 6.13"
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

resource "github_repository" "main_repository" {
  visibility = "private"

  name         = local.metadata.project_name
  description  = local.metadata.project_description
  homepage_url = local.metadata.project_homepage
  topics       = local.metadata.project_tags

  has_discussions = false
  has_issues      = false
  has_projects    = false
  has_wiki        = false
}

output "source_control" {
  description = "Information pertaining to source control"
  sensitive   = false
  value = {
    primary_repo_url = github_repository.main_repository.http_clone_url
  }
}
