cd /mnt/d/www/Freelas/_____suissadev/Maphra
echo ====REDES-DO-CONTAINER-MAPHRA====
docker inspect maphra --format '{{range $k,$v := .NetworkSettings.Networks}}{{$k}} aliases={{$v.Aliases}}{{println}}{{end}}' 2>&1
echo ====COMPOSE-PROJECTS====
docker compose ls 2>&1 | head -10
echo ====COMPOSE-LABEL-DO-MAPHRA====
docker inspect maphra --format 'proj={{index .Config.Labels "com.docker.compose.project"}} svc={{index .Config.Labels "com.docker.compose.service"}} cfg={{index .Config.Labels "com.docker.compose.project.config_files"}}' 2>&1
echo ====MOUNTS====
docker inspect maphra --format '{{range .Mounts}}{{.Type}} {{.Name}} -> {{.Destination}}{{println}}{{end}}' 2>&1
echo ====EVOLUTION-INSTANCIAS====
KEY=$(grep -E "^GLOBAL_API_KEY=" /mnt/d/www/Freelas/_____suissadev/Maphra/.env 2>/dev/null | cut -d= -f2)
GK=$(docker inspect evolution-go-geoloc --format '{{range .Config.Env}}{{println .}}{{end}}' | grep -E "^GLOBAL_API_KEY=" | cut -d= -f2)
if [ -n "$GK" ]; then
  curl -s -m 10 -H "apikey: $GK" http://localhost:24000/instance/fetchInstances | head -c 700
fi
echo
echo ====KEY-DO-MAPHRRA-E-O-GLOBAL-SAO-IGUAIS====
EVK=$(grep -E "^EVOLUTION_GO_API_KEY=" /mnt/d/www/Freelas/_____suissadev/Maphra/.env | cut -d= -f2)
if [ "$EVK" = "$GK" ]; then echo "IGUAIS (global)"; else echo "DIFERENTES (instance token)"; fi
echo "EVOLUTION_GO_URL=$(grep -E "^EVOLUTION_GO_URL=" /mnt/d/www/Freelas/_____suissadev/Maphra/.env | cut -d= -f2)"