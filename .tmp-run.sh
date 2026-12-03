cd /mnt/d/www/Freelas/_____suissadev/Maphra
EVOLUTION_GO_TIMEOUT_MS=3000 PORT=3005 DATABASE_DRIVER=sqlite SQLITE_FILE=/mnt/d/www/Freelas/_____suissadev/Maphra/packages/2FA/gateway/.runtime/maphra-2fa-local.db JWT_SECRET=s1 MAGIC_LINK_SECRET=s2 RP_ID=localhost MAGIC_LINK_RP_NAME=maphrasquad-br ORIGIN=http://localhost:8335 PUBLIC_BASE_URL=http://localhost:8335 EVOLUTION_GO_URL=http://localhost:24000 NODE_ENV=development node packages/2FA/gateway/maphra-server.js > /tmp/gw-local.log 2>&1 &
sleep 4
curl -s -m 5 -o /dev/null -w 'gw=%{http_code}\n' http://127.0.0.1:3005/health
PORT=8335 TWOFA_MODE=gateway GATEWAY_URL=http://127.0.0.1:3005 node server/dist/index.js > /tmp/maphra-8335e.log 2>&1 &
sleep 4
node scripts/2fa-e2e.mjs http://localhost:8335 5511990000020 fanaticoproxy 2>&1 | head -10