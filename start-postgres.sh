#!/bin/bash

# PostgreSQL'i başlatma scripti
# macOS'ta farklı kurulum yollarını dener

echo "PostgreSQL başlatılıyor..."

# Homebrew ile kurulmuşsa (Apple Silicon)
if [ -f "/opt/homebrew/bin/brew" ]; then
    brew services start postgresql@14 2>/dev/null || brew services start postgresql 2>/dev/null
    echo "Homebrew servisleri başlatıldı"
fi

# Homebrew ile kurulmuşsa (Intel)
if [ -f "/usr/local/bin/brew" ]; then
    brew services start postgresql@14 2>/dev/null || brew services start postgresql 2>/dev/null
    echo "Homebrew servisleri başlatıldı"
fi

# PostgreSQL.app kullanılıyorsa
if [ -d "/Applications/Postgres.app" ]; then
    open /Applications/Postgres.app
    echo "PostgreSQL.app açıldı"
fi

echo ""
echo "PostgreSQL'in başladığını kontrol edin:"
echo "  lsof -i :5432"
echo ""
echo "Veritabanını oluşturmak için:"
echo "  createdb collection_db"
echo "  veya"
echo "  psql postgres -c 'CREATE DATABASE collection_db;'"
