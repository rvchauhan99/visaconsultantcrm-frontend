#!/bin/sh
# Puts the current tunnel address into the built site and starts it. When the tunnel gets
# a new address, the container stops and Docker starts it again with the new one.
set -eu
address() { wget -qO- -T 5 "$TUNNEL_INFO" 2>/dev/null | sed -nE 's/.*"hostname":"([^"]+)".*/\1/p'; }

host=""
while [ -z "$host" ]; do host=$(address || true); [ -n "$host" ] || sleep 2; done
echo "Site address: https://$host"

rm -rf .next
cp -r built .next
grep -rl "amaravisa-test.invalid" .next | xargs -r sed -i "s/amaravisa-test\.invalid/$host/g"

node_modules/.bin/next start -p 3000 &
site=$!
trap 'kill $site 2>/dev/null; exit 0' TERM INT
while kill -0 $site 2>/dev/null; do
  sleep 20 & wait $!
  now=$(address || true)
  if [ -n "$now" ] && [ "$now" != "$host" ]; then echo "New address: $now"; kill $site; exit 1; fi
done
exit 1
