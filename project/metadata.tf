locals {
  metadata = jsondecode(file("../${path.root}/metadata.json"))
}
