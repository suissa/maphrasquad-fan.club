cd /mnt/d/www/Freelas/_____suissadev/Maphra
echo ====ROTA-NOVA-NO-PUBLICO====
curl -s -m 15 -o /dev/null -w "api/timeline=%{http_code}\n" https://maphrasquad-fan.club/api/timeline
curl -s -m 15 https://maphrasquad-fan.club/api/timeline | head -c 120
echo
curl -s -m 15 -o /dev/null -w "api/social=%{http_code}\n" https://maphrasquad-fan.club/api/social/summary
echo ====PERFIL-SUISSA-NO-PUBLICO====
curl -s -m 15 https://maphrasquad-fan.club/api/profiles/suissa | head -c 220
echo
echo ====CONTAINER-MAPHRA====
docker inspect maphra --format 'imagem={{.Config.Image}} criado={{.Created}} workdir={{index .Config.Labels "com.docker.compose.project.working_dir"}}' 2>&1
docker inspect maphra --format '{{range .Config.Env}}{{println .}}{{end}}' 2>&1 | grep -iE "EVOLUTION|TWOFA|GATEWAY|PORT" | sed "s/=.*KEY.*/=***/"
echo ====PORTAS-MAPHRA====
docker port maphra 2>&1
echo ====IMAGEM-DATA====
docker images maphrasquad-br --format "{{.Repository}}:{{.Tag}} criado={{.CreatedSince}}" 2>&1
docker images maphrasquad --format "{{.Repository}}:{{.Tag}} criado={{.CreatedSince}}" 2>&1
echo ====SOCIAL-TS-NO-CONTAINER====
docker exec maphra ls /app/server/dist/ 2>&1 | head -12
echo ====EVOLUTION-GO-CONTAINER====
docker inspect evolution-go-geoloc --format '{{range .Config.Env}}{{println .}}{{end}}' 2>&1 | grep -iE "AUTHENTICATION|API|PORT|INSTANCE" | sed "s/=.*KEY.*/=***/" | head -10
docker port evolution-go-geoloc 2>&1