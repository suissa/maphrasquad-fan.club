cd /mnt/d/www/Freelas/_____suissadev/Maphra
echo ====EPRONER-REDES====
docker inspect epr0ner --format '{{range $k,$v := .NetworkSettings.Networks}}{{$k}} aliases={{$v.Aliases}}{{println}}{{end}}' 2>&1
echo ====EPRONER-CONFIG====
docker exec epr0ner sh -c "cat /etc/caddy/Caddyfile 2>/dev/null | head -40" 2>&1 | head -40
echo ====EVOLUTION-ENDPOINTS====
GK=$(docker inspect evolution-go-geoloc --format '{{range .Config.Env}}{{println .}}{{end}}' | grep -E "^GLOBAL_API_KEY=" | cut -d= -f2)
for p in /instance/fetchInstances /chat/getInstances /instance/instances /manager/instance/fetchInstances /instance/phone; do
  printf "%s -> " "$p"
  curl -s -m 6 -o /tmp/evo.txt -w "%{http_code} " -H "apikey: $GK" "http://localhost:24000$p"
  head -c 120 /tmp/evo.txt
  echo
done