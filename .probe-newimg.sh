cd /mnt/d/www/Freelas/_____suissadev/Maphra
echo ====TESTA-CONTAINER-NOVO====
docker rm -f maphra-test >/dev/null 2>&1
docker run -d --name maphra-test -p 8350:8338 -e PORT=8338 -e SITE_JSON=/app/site.json maphrasquad:latest >/dev/null
sleep 6
curl -s -m 8 http://127.0.0.1:8350/api/health
echo
curl -s -m 8 -o /dev/null -w "api/timeline=%{http_code}\n" http://127.0.0.1:8350/api/timeline
curl -s -m 8 http://127.0.0.1:8350/api/timeline | head -c 120
echo
curl -s -m 8 -o /dev/null -w "perfil=%{http_code}\n" http://127.0.0.1:8350/suissa
echo ====NODE-DA-IMAGEM====
docker exec maphra-test node -v
echo ====ADMIN-NO-CONTAINER-NOVO====
docker exec maphra-test node server/dist/cli.js admins 2>&1 | tail -5
docker rm -f maphra-test >/dev/null 2>&1
echo "container de teste removido"