cd /mnt/d/www/Freelas/_____suissadev/Maphra
EVK=$(grep -E "^EVOLUTION_GO_API_KEY=" .env | cut -d= -f2)
echo ====PATH-SEND-TEXT-SEM-ENVIAR-MENSAGEM====
curl -s -m 8 -o /tmp/s.txt -w "status=%{http_code}\n" -X POST -H "apikey: $EVK" -H "Content-Type: application/json" -d "{}" http://localhost:24000/send/text
head -c 200 /tmp/s.txt; echo
echo ====SEM-APIKEY====
curl -s -m 8 -o /tmp/s2.txt -w "status=%{http_code}\n" -X POST -H "Content-Type: application/json" -d "{}" http://localhost:24000/send/text
head -c 200 /tmp/s2.txt; echo
echo ====ROOT====
curl -s -m 8 -D - -o /dev/null http://localhost:24000/ | head -6