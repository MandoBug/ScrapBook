# ops

how the scrapbook runs on my home lab (hp prodesk running ubuntu server).

## how it's served

- media + `memories.json` live on the box in `/srv/scrapbook`, same layout the old s3 bucket had (`I_love_Jadyn/<date>/<file>`)
- caddy serves that folder on `127.0.0.1:8080` (config in `/etc/caddy/Caddyfile`)
- tailscale funnel makes it public at `https://homelab.taila5a760.ts.net`
- the vercel site reads `VITE_MEDIA_BASE` to know where to load from

## adding a memory

from the repo root on my mac:

```bash
python3 scripts/add_memory.py ~/Desktop/new_memory \
  --date 2026-12-25 --title "Christmas" \
  --location "Fresno" --description "..."
```

add `--dry-run` first to check it. it copies the files to the box, adds the memory to `memories.json` on the box and in the repo, and converts any heic photos to jpeg. no redeploy needed, the site loads `memories.json` live. commit `server/data/memories.json` after so the repo keeps the history.

## nightly backup to google drive

`rclone copy` runs every night at 3am and uploads anything new from `/srv/scrapbook` to `homelab-backups/scrapbook` in google drive. it's `copy`, not `sync`, so deleting something on the box never deletes it from drive.

### one time setup

on the mac:

```bash
brew install rclone
```

on the box:

```bash
sudo apt install -y rclone
rclone config
```

answers for `rclone config`:

- `n` for new remote, name it `gdrive`
- storage: `drive`
- client_id and client_secret: leave blank
- scope: `drive.file` (rclone can only see files it made, not the rest of my drive)
- root_folder_id and service_account_file: leave blank
- edit advanced config: `n`
- use web browser to auto authenticate: `n`
- it prints a `rclone authorize "drive" "..."` command. run that on the mac, log in with google, paste the token it gives back into the box
- shared drive: `n`, then `y` to keep it, then `q`

then install the timer:

```bash
sudo cp ops/scrapbook-backup.service ops/scrapbook-backup.timer /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now scrapbook-backup.timer
sudo systemctl start scrapbook-backup.service   # first backup now
```

### checking on it

```bash
systemctl list-timers scrapbook-backup.timer      # when it runs next
journalctl -u scrapbook-backup.service -n 50      # last run's log
rclone size gdrive:homelab-backups/scrapbook      # how much is backed up
```
