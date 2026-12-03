cd /mnt/d/www/Freelas/_____suissadev/Maphra
grep -q "^EVOLUTION_GO_DOCKER_URL=" .env || echo "EVOLUTION_GO_DOCKER_URL=http://host.docker.internal:24000" >> .env
echo ====ENV-KEYS====
cut -d= -f1 .env | grep -i evolution
echo ====BUILD-DOCKER====
docker compose build maphra 2>&1 | tail -15