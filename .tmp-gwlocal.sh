cd /mnt/d/www/Freelas/_____suissadev/Maphra/packages/2FA/gateway
mkdir -p .runtime
export PORT=3005
export DATABASE_DRIVER=sqlite
export SQLITE_FILE=/mnt/d/www/Freelas/_____suissadev/Maphra/packages/2FA/gateway/.runtime/maphra-2fa-local.db
export JWT_SECRET=maphra_local_jwt_secret
export MAGIC_LINK_SECRET=maphra_local_magic_link_secret
export RP_ID=localhost
export MAGIC_LINK_RP_NAME=maphrasquad-br
export ORIGIN=http://localhost:8335
export PUBLIC_BASE_URL=http://localhost:8335
export EVOLUTION_GO_URL=http://localhost:24000
export NODE_ENV=development
node maphra-server.js