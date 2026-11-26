resource "infisical_project" "this" {
  name = local.metadata.project_name
  slug = local.metadata.project_name
  type = "secret-manager"

  description           = local.metadata.project_description
  has_delete_protection = false
}
