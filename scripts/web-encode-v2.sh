#!/bin/bash
set -e
cd "/mnt/d/www/Freelas/_____suissadev/Maphra/kob-clip/renders"
ffmpeg -y -v error -i maphra-kill-or-be-killed-v2.mp4 \
  -c:v libx264 -preset medium -crf 23 -profile:v high -pix_fmt yuv420p -movflags +faststart \
  -c:a aac -b:a 192k \
  maphra-kill-or-be-killed-v2-web.mp4
ls -la *v2*.mp4
ffprobe -v error -show_entries format=duration -show_entries stream=codec_name,width,height,r_frame_rate -of default=nw=1 maphra-kill-or-be-killed-v2-web.mp4
