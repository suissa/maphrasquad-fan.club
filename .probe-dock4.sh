cd /mnt/d/www/Freelas/_____suissadev/Maphra
echo ====TODAS-AS-PORTAS-PUBLICADAS====
docker ps --format "{{.Names}} :: {{.Ports}}" 2>&1
echo ====HEALTH-DO-CONTAINER====
docker exec maphra node -e "fetch('http://127.0.0.1:8338/api/health').then(r=>r.text()).then(t=>console.log(t))" 2>&1
echo ====EVOLUTION-INSTANCIAS-POST====
GK=$(docker inspect evolution-go-geoloc --format '{{range .Config.Env}}{{println .}}{{end}}' | grep -E "^GLOBAL_API_KEY=" | cut -d= -f2)
curl -s -m 8 -X POST -H "apikey: $GK" -H "Content-Type: application/json" -d "{}" http://localhost:24000/instance/fetchInstances | head -c 900
echo
echo ====EVOLUTION-MANAGER-INSTANCIAS====
curl -s -m 8 -H "apikey: $GK" http://localhost:24000/manager/instance/fetchInstances -X POST -H "Content-Type: application/json" -d "{}" | head -c 400