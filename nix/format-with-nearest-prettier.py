"""Format paths with the Prettier that belongs to the nearest config.

treefmt chooses files by type. This command groups those paths by the closest
Prettier config walking upward, then runs that directory's installed Prettier.
A package is included by having a config, not by being named in the flake.
"""

import json
import os
import subprocess
import sys
from pathlib import Path

CONFIG_NAMES = (
    "prettier.config.js",
    "prettier.config.mjs",
    "prettier.config.cjs",
    "prettier.config.ts",
    ".prettierrc",
    ".prettierrc.json",
    ".prettierrc.yml",
    ".prettierrc.yaml",
    ".prettierrc.js",
    ".prettierrc.mjs",
    ".prettierrc.cjs",
    ".prettierrc.toml",
)

SKIP_NAMES = {
    "pnpm-lock.yaml",
    "package-lock.json",
    "yarn.lock",
    "bun.lock",
    "bun.lockb",
    "worker-configuration.d.ts",
}


def find_root(start: Path) -> Path:
    current = start.resolve()
    if current.is_file():
        current = current.parent
    for candidate in (current, *current.parents):
        if (candidate / ".git").exists() or (candidate / "flake.nix").is_file():
            return candidate
    return current


def has_config(directory: Path) -> bool:
    for name in CONFIG_NAMES:
        if (directory / name).is_file():
            return True
    package_json = directory / "package.json"
    if not package_json.is_file():
        return False
    try:
        data = json.loads(package_json.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        return False
    return isinstance(data, dict) and "prettier" in data


def nearest_config(path: Path, root: Path) -> Path | None:
    current = path.resolve().parent
    root = root.resolve()
    while True:
        if has_config(current):
            return current
        if current == root or current.parent == current:
            return None
        current = current.parent


def resolve_path(raw: str, cwd: Path) -> Path:
    path = Path(raw)
    if not path.is_absolute():
        path = cwd / path
    return path


def main() -> int:
    cwd = Path.cwd()
    raw_paths = [arg for arg in sys.argv[1:] if arg != "--"]
    if not raw_paths:
        return 0

    node = os.environ.get("FORMAT_NODE")
    if not node:
        sys.stderr.write("FORMAT_NODE is not set.\n")
        return 1

    root = find_root(resolve_path(raw_paths[0], cwd))
    groups: dict[Path, list[Path]] = {}
    for raw in raw_paths:
        path = resolve_path(raw, cwd)
        if not path.is_file() or path.name in SKIP_NAMES:
            continue
        config = nearest_config(path, root)
        if config is None:
            continue
        groups.setdefault(config, []).append(path.resolve())

    for config, files in groups.items():
        prettier_js = config / "node_modules" / "prettier" / "bin" / "prettier.cjs"
        if not prettier_js.is_file():
            sys.stderr.write(
                "prettier is not installed in "
                f"{config}. Install that package's dependencies, then retry.\n"
            )
            return 1
        relative = [os.path.relpath(file, config) for file in files]
        completed = subprocess.run(
            [node, str(prettier_js), "--write", "--ignore-unknown", "--", *relative],
            cwd=config,
            check=False,
        )
        if completed.returncode != 0:
            return completed.returncode
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
