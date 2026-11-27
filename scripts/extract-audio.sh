#!/bin/bash
cd /tmp
python3 -c "import numpy; print('numpy', numpy.__version__)" 2>/dev/null || pip3 install -q --break-system-packages numpy 2>&1 | tail -2
python3 -c "import numpy; print('numpy ok', numpy.__version__)"
cd "/mnt/d/www/Freelas/_____suissadev/Maphra/kob-clip"
python3 "/mnt/c/Users/Jean Carlo/.claude/skills/hyperframes-creative/scripts/extract-audio-data.py" media/track.mp3 --fps 30 --bands 16 -o audio-data.json 2>&1 | tail -5
ls -la audio-data.json
python3 -c "
import json
d=json.load(open('audio-data.json'))
print('keys', list(d.keys()))
print('fps', d.get('fps'), 'totalFrames', d.get('totalFrames'))
print('frame0', d['frames'][0])
"
