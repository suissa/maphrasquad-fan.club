#!/bin/bash
set -e
cd "/mnt/d/www/Freelas/_____suissadev/Maphra/clip/media"
ffmpeg -y -v error -i kill-or-be-killed.webm -c:a libmp3lame -b:a 256k kill-or-be-killed.mp3
ffmpeg -y -v error -i kill-or-be-killed.webm -c:a aac -b:a 256k kill-or-be-killed.m4a
ls -la
ffprobe -v error -show_entries format=duration -show_entries stream=codec_name,channels -of default=nw=1 kill-or-be-killed.mp3
