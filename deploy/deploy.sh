#!/bin/bash
# Monta no Mac (de uma cópia fora do HD) e envia só os arquivos prontos para a VPS.
set -euo pipefail
cd "$(dirname "$0")/.."; H="${VPS_HOST:-root@77.216.203.35}"; K="${VPS_KEY:-$HOME/.ssh/nexodesk-vps}"; V=(ssh -i "$K" -o BatchMode=yes "$H")
[ -d node_modules ] || npm ci; npm run build
"${V[@]}" 'mkdir -p /opt/iron-man/site'
rsync -az --delete --exclude '._*' -e "ssh -i $K -o BatchMode=yes" out/ "$H:/opt/iron-man/site/"
scp -q -i "$K" deploy/nginx.conf "$H:/opt/iron-man/nginx.conf"
scp -q -i "$K" deploy/zz-iron-man.yaml "$H:/etc/easypanel/traefik/config/zz-iron-man.yaml"
"${V[@]}" 'chown -R root:root /opt/iron-man && chmod -R a+rX /opt/iron-man && (docker rm -f iron-man >/dev/null 2>&1 || true) && docker run -d --name iron-man --restart unless-stopped --memory 48m --cpus 0.5 --read-only --tmpfs /var/cache/nginx --tmpfs /var/run --cap-drop ALL --cap-add SETUID --cap-add SETGID --cap-add CHOWN --security-opt no-new-privileges -v /opt/iron-man/site:/usr/share/nginx/html:ro -v /opt/iron-man/nginx.conf:/etc/nginx/conf.d/default.conf:ro --network easypanel nginx:alpine && sleep 1 && docker logs --tail 3 iron-man'
