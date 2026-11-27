#!/bin/bash
set -e
cd "/mnt/d/www/Freelas/_____suissadev/Maphra"
mkdir -p clip/media
/tmp/ytvenv/bin/yt-dlp -f "bestaudio/best" --no-playlist -o "clip/media/kill-or-be-killed.%(ext)s" "https://www.youtube.com/watch?v=sZALWV6Af_A"
ls -la clip/media
