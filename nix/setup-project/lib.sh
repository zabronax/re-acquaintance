# Shared helpers for setup-project scripts. Source from the same directory.

setup_project_root() {
	cd "$(git rev-parse --show-toplevel)"
}

rule() {
	printf '%s\n' "$(printf '%*s' "$1" '' | tr ' ' '-')"
}

ok() {
	printf '%s: %s\n' "$1" "$2"
}

need() {
	printf '  %s\n' "$1"
}
