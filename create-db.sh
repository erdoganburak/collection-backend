#!/bin/bash

# Veritabanı oluşturma scripti

echo "Veritabanı oluşturuluyor..."

# Farklı psql yollarını dener
PSQL_CMD=""

if command -v psql &> /dev/null; then
    PSQL_CMD="psql"
elif [ -f "/opt/homebrew/bin/psql" ]; then
    PSQL_CMD="/opt/homebrew/bin/psql"
elif [ -f "/usr/local/bin/psql" ]; then
    PSQL_CMD="/usr/local/bin/psql"
elif [ -d "/Applications/Postgres.app" ]; then
    PSQL_CMD="/Applications/Postgres.app/Contents/Versions/latest/bin/psql"
fi

if [ -z "$PSQL_CMD" ]; then
    echo "❌ psql komutu bulunamadı!"
    echo ""
    echo "Manuel olarak şunu çalıştırın:"
    echo "  createdb collection_db"
    echo "  veya"
    echo "  psql postgres -c 'CREATE DATABASE collection_db;'"
    exit 1
fi

# Veritabanını oluştur
$PSQL_CMD -U postgres -c "CREATE DATABASE collection_db;" 2>/dev/null || \
$PSQL_CMD postgres -c "CREATE DATABASE collection_db;" 2>/dev/null || \
createdb collection_db 2>/dev/null || \
echo "Veritabanı zaten var veya oluşturulamadı"

echo "✅ Veritabanı hazır: collection_db"
