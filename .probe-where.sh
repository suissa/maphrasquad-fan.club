cd /mnt/d/www/Freelas/_____suissadev/Maphra
echo ====IP-PUBLICO-DESTA-MAQUINA====
curl -s -m 10 https://api.ipify.org; echo
echo ====HEADER-DO-PUBLICO====
curl -s -m 10 -D - -o /dev/null https://maphrasquad-fan.club/api/health | head -8
echo ====MESMO-POR-IP====
curl -s -m 10 -o /dev/null -w "via_ip=%{http_code}\n" -H "Host: maphrasquad-fan.club" http://189.126.105.35/api/health
echo ====LUCY-MAE-USA-EVOLUTION-COMO====
grep -rIn --include=*.ts --include=*.js --include=*.mjs --include=*.json -m2 "24000\|evolution" /mnt/d/www/Freelas/_____suissadev/Apps/Lucy-mae/apps 2>/dev/null | grep -iv node_modules | head -12