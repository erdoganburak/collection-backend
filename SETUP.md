# Uygulamayı Çalıştırma Rehberi

## 1. PostgreSQL Kurulumu ve Başlatma

### macOS'ta PostgreSQL Kurulumu:

**Homebrew ile:**
```bash
brew install postgresql@14
brew services start postgresql@14
```

**Veya PostgreSQL.app kullanıyorsanız:**
- PostgreSQL.app'i açın ve servisi başlatın

### Veritabanını Oluşturma:

PostgreSQL'e bağlanın:
```bash
# Eğer psql komutu PATH'de değilse:
/usr/local/bin/psql postgres

# Veya PostgreSQL.app kullanıyorsanız:
psql postgres
```

Veritabanını oluşturun:
```sql
CREATE DATABASE collection_db;
\q
```

## 2. .env Dosyasını Kontrol Edin

Proje kök dizininde `.env` dosyası olmalı:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_NAME=collection_db
PORT=3000
NODE_ENV=development
```

**Not:** PostgreSQL kullanıcı adı ve şifrenizi `.env` dosyasına göre güncelleyin.

## 3. Uygulamayı Çalıştırma

Terminal'de proje dizininde:

```bash
npm run start:dev
```

Uygulama başarıyla başladığında şu mesajı göreceksiniz:
```
🚀 Uygulama http://localhost:3000 adresinde çalışıyor
```

## 4. Test Etme

### Yeni Kullanıcı Oluştur:

**Terminal'de:**
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "name": "Test User",
    "password": "123456"
  }'
```

**Veya Postman/Insomnia kullanarak:**
- Method: POST
- URL: http://localhost:3000/users
- Headers: Content-Type: application/json
- Body:
```json
{
  "email": "test@example.com",
  "name": "Test User",
  "password": "123456"
}
```

### Veritabanında Kontrol Et:

```bash
psql collection_db
```

```sql
SELECT * FROM users;
\q
```

## Sorun Giderme

### "Connection refused" hatası:
- PostgreSQL'in çalıştığından emin olun
- `.env` dosyasındaki bilgilerin doğru olduğundan emin olun

### "Database does not exist" hatası:
- Veritabanını oluşturduğunuzdan emin olun (yukarıdaki adım 1)

### "Password authentication failed" hatası:
- `.env` dosyasındaki `DB_USERNAME` ve `DB_PASSWORD` değerlerini kontrol edin
