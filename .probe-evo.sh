cd /mnt/d/www/Freelas/_____suissadev/Maphra
echo ====DOMINIO====
curl -s -m 15 -o /dev/null -w "api/health=%{http_code}\n" https://maphrasquad-fan.club/api/health
curl -s -m 15 -o /dev/null -w "perfil-suissa=%{http_code}\n" https://maphrasquad-fan.club/suissa
curl -s -m 15 https://maphrasquad-fan.club/api/health | head -c 200
echo
echo ====DNS====
getent hosts maphrasquad-fan.club | head -3
echo ====ENV-CHAVES-SEM-VALOR====
cut -d= -f1 .env 2>/dev/null | sed "/^$/d" | head -20
echo ====TWOFA-MODE====
grep -i "TWOFA_MODE\|GATEWAY_URL" .env 2>/dev/null | cut -d= -f1
echo ====EVOLUTION-GO-RODANDO====
curl -s -m 5 -o /dev/null -w "evolution_local=%{http_code}\n" http://localhost:24000/ 2>&1
echo ====DOCKER====
docker ps --format "{{.Names}} {{.Image}} {{.Status}}" 2>&1 | head -10