#!/usr/bin/env python3
"""Assemble the Ocherry website.

Copies the static site and, when release firmware is available, adds firmware/ with
ESP Web Tools manifests and latest.json (read by the download section of the site).
"""
import argparse
import datetime
import hashlib
import json
import pathlib
import shutil
import sys


def sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--src", required=True, help="site source folder")
    ap.add_argument("--firmware", help="folder with ocherry-<env>-<version>.bin files")
    ap.add_argument("--version", default="", help="release version, e.g. v10")
    ap.add_argument("--out", required=True, help="output folder")
    a = ap.parse_args()

    out = pathlib.Path(a.out)
    if out.exists():
        shutil.rmtree(out)
    shutil.copytree(a.src, out)

    fw = pathlib.Path(a.firmware) if a.firmware else None
    bins = sorted(fw.glob("ocherry-*.bin")) if fw and fw.is_dir() else []
    if not bins or not a.version:
        print("No release firmware found: the site is built with placeholders.")
        return

    dest = out / "firmware"
    dest.mkdir()
    suffix = "-%s.bin" % a.version
    builds = {}
    for b in bins:
        if not b.name.endswith(suffix):
            print("Skipping", b.name)
            continue
        env = b.name[len("ocherry-"):-len(suffix)]
        shutil.copy2(b, dest / b.name)
        builds[env] = {"file": b.name, "size": b.stat().st_size, "sha256": sha256(b)}
        manifest = {
            "name": "Ocherry %s (%s)" % (a.version, env),
            "version": a.version,
            "new_install_prompt_erase": False,
            # merged image: bootloader, partitions and app in one file, flashed at 0x0
            "builds": [{"chipFamily": "ESP32", "parts": [{"path": b.name, "offset": 0}]}],
        }
        (dest / ("manifest-%s.json" % env)).write_text(json.dumps(manifest, indent=2))

    if not builds:
        sys.exit("Firmware files found, but none match version " + a.version)
    latest = {"version": a.version, "date": datetime.date.today().isoformat(), "builds": builds}
    (dest / "latest.json").write_text(json.dumps(latest, indent=2))
    print("Published %s for: %s" % (a.version, ", ".join(sorted(builds))))


if __name__ == "__main__":
    main()
