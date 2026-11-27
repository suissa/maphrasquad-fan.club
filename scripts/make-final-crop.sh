#!/bin/bash
set -e
cd "/mnt/d/www/Freelas/_____suissadev/Maphra/kob-clip/assets/img"
ffmpeg -y -v error -i cathedral.jpg \
  -vf "crop=iw*0.72:ih*0.72:(iw-iw*0.72)/2:(ih-ih*0.72)/2,scale=2560:1440,eq=saturation=1.06:contrast=1.04:brightness=-0.035,colorbalance=rs=-0.04:bs=0.12" \
  cathedral-final.jpg
ls -la cathedral-final.jpg
