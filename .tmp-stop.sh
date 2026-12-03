for p in $(pgrep -f 'maphra-server.js'); do kill -TERM $p 2>/dev/null; done
sleep 2