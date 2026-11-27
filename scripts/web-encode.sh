#!/bin/bash
set -e
cd "/mnt/d/www/Freelas/_____suissadev/Maphra/kob-clip/renders"
ffmpeg -y -v error -i maphra-kill-or-be-killed.mp4 \
  -c:v libx264 -preset medium -crf 23 -profile:v high -pix_fmt yuv420p -movflags +faststart \
  -c:a aac -b:a 192k \
  maphra-kill-or-be-killed-web.mp4
ls -la
ffprobe -v error -show_entries format=duration,size -show_entries stream=codec_name,width,height,r_frame_rate -of default=nw=1 maphra-kill-or-be-killed-web.mp4
