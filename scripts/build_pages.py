"""Copy the browser-facing files into an empty GitHub Pages staging directory."""

import argparse
from pathlib import Path
from shutil import copy2


ROOT = Path(__file__).resolve().parents[1]
ENTRY_FILES = (
    "index.html", "styles.css", "styles-data.js", "catalog.js",
    "preview.html", "preview.css", "preview.js",
    "v2/index.html", "v2/references.html", "v2/compare.css", "v2/preview.css", "v2/preview.js",
)
ASSET_DIRS = (
    "shared", "web", "software", "style-demo", "previews/styles", "previews/examples",
    "v2/shared", "v2/web", "v2/software",
)
ASSET_TYPES = {".html", ".css", ".js", ".svg", ".webp", ".png", ".jpg", ".woff2"}


def build(destination: Path) -> None:
    if destination.exists() and any(destination.iterdir()):
        raise ValueError("Pages staging directory must be empty")
    files = [ROOT / name for name in ENTRY_FILES]
    for name in ASSET_DIRS:
        directory = ROOT / name
        if not directory.is_dir():
            raise FileNotFoundError(name)
        files.extend(path for path in directory.iterdir() if path.suffix in ASSET_TYPES)
    for source in files:
        relative = source.relative_to(ROOT)
        if not source.is_file() or source.resolve().relative_to(ROOT) != relative:
            raise ValueError(f"Expected an ordinary site file: {relative}")
    for source in files:
        target = destination / source.relative_to(ROOT)
        target.parent.mkdir(parents=True, exist_ok=True)
        copy2(source, target)
    (destination / ".nojekyll").touch()
    print(f"Prepared {len(files)} site files and .nojekyll in {destination}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("destination", type=Path)
    build(parser.parse_args().destination.resolve())
