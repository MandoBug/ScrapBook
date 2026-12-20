#!/usr/bin/env python3
"""
add a new memory to the scrapbook.

copies a folder of photos/videos from your mac to the home lab and adds
the memory to memories.json (on the box and in this repo). the live site
picks it up right away, no redeploy needed.

usage:
  python3 scripts/add_memory.py ~/Desktop/christmas \
      --date 2026-12-25 --title "Christmas" \
      --location "Fresno" --description "..."

add --dry-run to see what would happen without changing anything.
"""
import argparse
import json
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

HOST = "homelab"                       # ssh shortcut from ~/.ssh/config
REMOTE_ROOT = "/srv/scrapbook"         # what caddy serves
PREFIX = "I_love_Jadyn"                # same layout the old s3 bucket used
PUBLIC_URL = "https://homelab.taila5a760.ts.net"
REPO_JSON = Path(__file__).resolve().parent.parent / "server" / "data" / "memories.json"

IMAGE_EXT = {".jpg", ".jpeg", ".png"}
VIDEO_EXT = {".mov", ".mp4"}
HEIC_EXT = {".heic"}


def run(cmd, dry, show_output=False):
    print("  $", " ".join(cmd))
    if dry:
        return ""
    if show_output:
        # let rsync print its progress bar straight to the terminal
        subprocess.run(cmd, check=True)
        return ""
    return subprocess.run(cmd, check=True, text=True, capture_output=True).stdout


def collect_media(folder: Path, workdir: Path, dry: bool):
    """return (file paths to upload, list of (kind, filename)). converts heic to jpeg."""
    files, media = [], []
    for f in sorted(folder.iterdir()):
        ext = f.suffix.lower()
        if f.name.startswith(".") or not f.is_file():
            continue
        if ext in HEIC_EXT:
            # browsers outside safari can't show heic, so convert with macOS sips
            out = workdir / (f.stem + ".jpeg")
            if not shutil.which("sips"):
                sys.exit(f"found {f.name} but sips isn't available to convert it")
            run(["sips", "-s", "format", "jpeg", str(f), "--out", str(out)], dry)
            files.append(out)
            media.append(("image", out.name))
        elif ext in IMAGE_EXT:
            files.append(f)
            media.append(("image", f.name))
        elif ext in VIDEO_EXT:
            files.append(f)
            media.append(("video", f.name))
        else:
            print(f"  skipping {f.name} (not a photo or video)")
    return files, media


def build_entry(args, media, existing_ids):
    base_id = f"m-{args.date}"
    mem_id, n = base_id, 2
    while mem_id in existing_ids:
        mem_id = f"{base_id}-{n}"
        n += 1

    folder_key = f"{PREFIX}/{args.date}"
    images = [name for kind, name in media if kind == "image"]
    poster = f"{folder_key}/{images[0]}" if images else None

    photos = []
    for kind, name in media:
        item = {"kind": kind, "s3Key": f"{folder_key}/{name}"}
        if kind == "video" and poster:
            item["posterS3Key"] = poster
        photos.append(item)

    entry = {"id": mem_id, "title": args.title, "date": args.date}
    if args.location:
        entry["location"] = args.location
    if args.description:
        entry["description"] = args.description
    entry["photos"] = photos
    return entry


def main():
    p = argparse.ArgumentParser(description="add a memory to the scrapbook")
    p.add_argument("folder", type=Path, help="folder with the photos and videos")
    p.add_argument("--date", required=True, help="YYYY-MM-DD")
    p.add_argument("--title", required=True)
    p.add_argument("--location", default="")
    p.add_argument("--description", default="")
    p.add_argument("--dry-run", action="store_true")
    args = p.parse_args()

    folder = args.folder.expanduser()
    if not folder.is_dir():
        sys.exit(f"not a folder: {folder}")
    dry = args.dry_run

    with tempfile.TemporaryDirectory() as tmp:
        print("1. checking files")
        files, media = collect_media(folder, Path(tmp), dry)
        if not media:
            sys.exit("no photos or videos found")
        print(f"   {len(media)} files ({sum(k == 'image' for k, _ in media)} photos, "
              f"{sum(k == 'video' for k, _ in media)} videos)")

        print("2. reading current memories.json from the box")
        if dry and not REPO_JSON.exists():
            current = []
        elif dry:
            current = json.loads(REPO_JSON.read_text())
        else:
            current = json.loads(run(["ssh", HOST, f"cat {REMOTE_ROOT}/memories.json"], dry))

        entry = build_entry(args, media, {m["id"] for m in current})
        print(f"   new memory id: {entry['id']}")

        print("3. copying files to the box")
        dest = f"{REMOTE_ROOT}/{PREFIX}/{args.date}/"
        run(["ssh", HOST, f"mkdir -p '{dest}'"], dry)
        run(["rsync", "-ah", "--progress", *[str(f) for f in files], f"{HOST}:{dest}"], dry, show_output=True)
        run(["ssh", HOST, f"chmod -R a+rX '{dest}'"], dry)

        print("4. saving memories.json (box and repo)")
        updated = current + [entry]
        text = json.dumps(updated, indent=2, ensure_ascii=False) + "\n"
        if dry:
            print(json.dumps(entry, indent=2, ensure_ascii=False))
        else:
            # write to a temp file then move, so the site never sees a half written file
            subprocess.run(
                ["ssh", HOST, f"cat > {REMOTE_ROOT}/memories.json.tmp && "
                              f"mv {REMOTE_ROOT}/memories.json.tmp {REMOTE_ROOT}/memories.json"],
                input=text, text=True, check=True,
            )
            REPO_JSON.write_text(text)

    print("\ndone" + (" (dry run, nothing changed)" if dry else ""))
    if not dry:
        print(f"first photo: {PUBLIC_URL}/{entry['photos'][0]['s3Key'].replace(' ', '%20')}")
        print("commit server/data/memories.json so the repo keeps the history")


if __name__ == "__main__":
    main()
