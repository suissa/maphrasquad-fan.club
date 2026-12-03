echo ====ENV-DA-IMAGEM-LOCAL====
docker inspect evolution-go-geoloc --format '{{range .Config.Env}}{{println .}}{{end}}' | sed "s/KEY=.*/KEY=***/" | head -20
echo ====LABELS-BASE====
docker inspect evolution-go-geoloc --format '{{json .Config.Labels}}' | head -c 600
echo
echo ====COMANDOS====
docker inspect evolution-go-geoloc --format '{{.Config.Entrypoint}} | {{.Config.Cmd}}'