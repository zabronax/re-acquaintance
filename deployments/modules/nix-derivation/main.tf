terraform {
  required_providers {
    external = {
      source  = "hashicorp/external"
      version = "~> 2.4.2"
    }
  }
}

variable "flake" {
  description = "Absolute path to the flake that contains the package."
  type        = string
}

variable "package" {
  description = "Flake package name to build."
  type        = string
}

data "external" "package" {
  program = ["node", "${path.module}/build.mts"]

  query = {
    flake   = var.flake
    package = var.package
  }
}

output "out" {
  description = "Store path of the built package."
  value       = data.external.package.result.out
}
