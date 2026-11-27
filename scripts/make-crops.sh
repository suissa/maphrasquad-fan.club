#!/bin/bash
set -e
cd "/mnt/d/www/Freelas/_____suissadev/Maphra/kob-clip/assets/img"
crop16() {
  ffmpeg -y -v error -i "$1" -vf "crop=$3:$4:$5:$6,scale=1920:1080" "$2"
}
for b in makeup singer anime-gothic cathedral cemetery anime-cantora; do
  crop16 "$b.jpg" "$b-wide.jpg"    5472 3072 0    0
  crop16 "$b.jpg" "$b-zooml.jpg"   3072 1728 0    672
  crop16 "$b.jpg" "$b-zoomc.jpg"   3072 1728 1200 672
  crop16 "$b.jpg" "$b-zoomr.jpg"   3072 1728 2400 672
done
ls -la *-wide.jpg *-zoom*.jpg | wc -l
ls -la makeup-zoomc.jpg singer-zoomr.jpg cathedral-zoomc.jpg anime-zoomr.jpg
