terraform {
  required_providers {
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 5.29.0"
    }
  }
}

variable "account_id" {
  description = "Cloudflare account that owns the Worker."
  type        = string
}

variable "name" {
  description = "Deployed Worker name."
  type        = string
}

variable "bundle" {
  description = "Store path of a derivation that installed deploy.json."
  type        = string
}

variable "tags" {
  description = "Tags on the Worker."
  type        = list(string)
  default     = []
}

variable "subdomain_enabled" {
  description = "Serve the Worker on its workers.dev subdomain."
  type        = bool
  default     = true
}

variable "previews_enabled" {
  description = "Serve preview URLs for Worker versions."
  type        = bool
  default     = true
}

variable "percentage" {
  description = "Percentage of traffic served by this version."
  type        = number
  default     = 100
}

locals {
  manifest = jsondecode(file("${var.bundle}/deploy.json"))
}

resource "cloudflare_worker" "this" {
  name       = var.name
  account_id = var.account_id
  tags       = var.tags
  subdomain = {
    enabled          = var.subdomain_enabled
    previews_enabled = var.previews_enabled
  }
}

resource "cloudflare_worker_version" "this" {
  account_id = var.account_id
  worker_id  = cloudflare_worker.this.id

  compatibility_date  = local.manifest.compatibility_date
  compatibility_flags = local.manifest.compatibility_flags
  main_module         = local.manifest.main_module

  assets = {
    directory = local.manifest.assets.directory
  }

  bindings = [{
    name = local.manifest.assets.binding
    type = "assets"
  }]

  modules = local.manifest.modules
}

resource "cloudflare_workers_deployment" "this" {
  account_id  = var.account_id
  script_name = cloudflare_worker.this.name

  strategy = "percentage"
  versions = [{
    version_id = cloudflare_worker_version.this.id
    percentage = var.percentage
  }]
}

output "url" {
  description = "workers.dev URL of the Worker."
  value       = cloudflare_worker.this.subdomain.url
}

output "preview_urls" {
  description = "Preview URLs of the deployed version."
  value       = cloudflare_worker_version.this.urls
}
