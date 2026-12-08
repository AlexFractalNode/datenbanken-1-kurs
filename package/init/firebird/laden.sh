#!/bin/bash
# Legt für jeden Ordner /db1-init/<name>/ mit schema.sql eine Firebird-Datenbank <name>.fdb an und lädt
# schema.sql und seed.sql. Läuft als Dienst firebird-init aus docker-compose.yml und nutzt nur isql
# als Client über das Netzwerk. Eine Datenbank, deren Datei schon existiert, bleibt unverändert;
# zum Neuaufbau: docker compose down -v
set -euo pipefail

ISQL=/opt/firebird/bin/isql
HOST="${FB_HOST:-firebird}"
DATA=/var/lib/firebird/data
: "${ISC_USER:?ISC_USER fehlt}" "${ISC_PASSWORD:?ISC_PASSWORD fehlt}"

for dir in /db1-init/*/; do
    [ -f "${dir}schema.sql" ] || continue
    db="$(basename "$dir")"
    if [ -e "$DATA/$db.fdb" ]; then
        echo "$db: Datenbank existiert schon, nichts zu tun"
        continue
    fi
    echo "$db: Datenbank anlegen"
    echo "CREATE DATABASE '$HOST:$DATA/$db.fdb' USER '$ISC_USER' PASSWORD '$ISC_PASSWORD' PAGE_SIZE 8192 DEFAULT CHARACTER SET UTF8;" \
        | "$ISQL" -q -b
    echo "$db: Schema und Daten laden"
    { cat "${dir}schema.sql"; echo; cat "${dir}seed.sql"; echo; echo "COMMIT;"; } \
        | "$ISQL" -q -b -ch UTF8 "$HOST:$DATA/$db.fdb"
done
echo "Fertig."
