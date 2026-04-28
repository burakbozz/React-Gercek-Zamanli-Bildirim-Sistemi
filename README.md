# Gerçek Zamanlı Bildirim Sistemi

React + TypeScript ile WebSocket tabanlı gerçek zamanlı bildirim sistemi. Filo yönetim senaryoları için servis talepleri, araç arızaları ve bakım bildirimleri anlık olarak görüntülenir.

## Demo

[video/Gercek-Zamanli-Bildirim-Sistemi.mp4](video/Gercek-Zamanli-Bildirim-Sistemi.mp4)

## Özellikler

- **Gerçek WebSocket bağlantısı** — polling yok, native `WebSocket` API
- **Otomatik yeniden bağlanma** — exponential backoff (1s → 2s → 4s → ... → 30s)
- **Bağlantı durumu göstergesi** — Bağlı / Yeniden Bağlanıyor / Bağlantı Kesildi
- **Okundu/okunmadı** — bildirim başına durum + toplam sayaç badge
- **Tür bazlı renk & ikon** — 5 farklı bildirim türü
- **Offline buffer** — bağlantı kesilince gelen bildirimler bekletilir, bağlanınca gösterilir
- **TypeScript strict mode** — `any` tipi yok

## Kurulum ve Çalıştırma

### 1. Mock WebSocket Sunucusu

```bash
cd server
npm install
npm run dev
```

Sunucu `ws://localhost:8080` adresinde başlar. Konsol çıktısı:

```
✅ Mock WebSocket sunucusu başlatıldı → ws://localhost:8080
   Her 3–5 saniyede bir rastgele bildirim gönderilecek.
```

### 2. React Uygulaması (Yeni terminal)

```bash
# Proje kök dizininde
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` adresini açın.

### 3. Type Check

```bash
npm run type-check
```

## Mock Sunucu Nasıl Çalışır?

- `server/src/server.ts` — `ws` paketi ile WebSocket sunucusu
- İstemci bağlandığında **3 adet geçmiş bildirim** gönderir (başlangıç state)
- Her **3–5 saniyede bir** rastgele bildirim üretir
- `mark_read` mesajı alınca `ack` yanıtı döner

### Bildirim Türleri

| Tür | İkon | Renk | Senaryo |
|-----|------|------|---------|
| `service_request` | 🔧 | Mavi | Yeni servis talebi |
| `equipment_failure` | ⚠️ | Kırmızı | Araç arızası |
| `maintenance` | 🛠️ | Turuncu | Bakım hatırlatıcı |
| `alert` | 🚨 | Mor | Kritik sistem uyarısı |
| `info` | ℹ️ | Gri | Genel bilgi |

## Reconnect Mekanizması

```
delay = min(1000ms × 2^deneme, 30000ms)

Deneme 0 →  1 saniye
Deneme 1 →  2 saniye
Deneme 2 →  4 saniye
Deneme 3 →  8 saniye
Deneme 4 → 16 saniye
Deneme 5+ → 30 saniye (maksimum)
```

Test etmek için: Sunucuyu durdurun → UI "Yeniden Bağlanıyor" gösterir. Sunucuyu yeniden başlatın → otomatik bağlanır, buffer'daki bildirimler görünür.

## WebSocket Mesaj Formatı

### Sunucu → İstemci

```json
{
  "kind": "notification",
  "payload": {
    "id": "uuid-v4",
    "type": "service_request",
    "title": "Yeni Servis Talebi",
    "message": "Müşteri #4821 araç bakımı için randevu talep etti.",
    "timestamp": "2025-01-15T10:30:00.000Z",
    "read": false
  }
}
```

### İstemci → Sunucu

```json
{
  "kind": "mark_read",
  "id": "uuid-v4"
}
```

## Proje Yapısı

```
├── server/               # Mock WebSocket sunucusu
│   ├── src/
│   │   ├── server.ts     # Sunucu mantığı
│   │   └── types.ts      # Sunucu tipleri
│   ├── package.json
│   └── tsconfig.json
├── src/
│   ├── types/
│   │   └── notification.ts   # Paylaşılan TypeScript tipleri
│   ├── hooks/
│   │   ├── useWebSocket.ts   # Bağlantı + reconnect
│   │   └── useNotifications.ts # State yönetimi
│   ├── components/
│   │   ├── ConnectionStatus/
│   │   ├── NotificationBell/
│   │   ├── NotificationPanel/
│   │   └── NotificationItem/
│   ├── utils/
│   │   ├── backoff.ts    # Exponential backoff
│   │   └── time.ts       # Göreli zaman formatı
│   ├── App.tsx
│   └── main.tsx
├── package.json
└── tsconfig.json
```

## Teknoloji Stack

- **Frontend**: React 18, TypeScript (strict), Vite
- **WebSocket**: Native browser `WebSocket` API
- **Mock Sunucu**: Node.js, `ws` paketi, `uuid`
- **Stil**: Vanilla CSS (framework bağımlılığı yok)
