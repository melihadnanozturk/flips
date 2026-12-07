# Flips

Yapay zekâ destekli kelime kartı uygulaması.

## Gereksinimler

- Node.js 25+
- Docker

## Başlarken

```bash
# Ortam dosyasını oluştur
cp .env.example .env

# PostgreSQL'i başlat
docker compose up -d

# Bağımlılıkları yükle
npm install

# Web uygulamasını başlat
npm run dev
```

Uygulamaya http://localhost:5173 adresinden erişebilirsiniz. API'ye http://localhost:3000 adresinden erişebilirsiniz.

## Komutlar

```bash
npm run lint       # ESLint çalıştır
npm run typecheck  # TypeScript kontrol et
npm run test       # Testleri çalıştır
npm run build      # Tüm paketleri build et
```

Veritabanı migrasyonları:
```bash
npm run db:generate  # Migration oluştur
npm run db:migrate   # Migration'ları uygula
```

## Mimari

Monorepo yapısı:
- `apps/api`: NestJS backend
- `apps/web`: Vite + React frontend
- `packages/contracts`: Zod şemaları ve TypeScript tipleri
