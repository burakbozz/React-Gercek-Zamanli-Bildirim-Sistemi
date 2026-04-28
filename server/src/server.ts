import { WebSocketServer, WebSocket } from 'ws';
import { v4 as uuidv4 } from 'uuid';
import type { Notification, NotificationType, ServerMessage, ClientMessage } from './types';

const PORT = 8080;
const wss = new WebSocketServer({ port: PORT });

const notificationTemplates: Array<{ type: NotificationType; title: string; message: string }> = [
  {
    type: 'service_request',
    title: 'Yeni Servis Talebi',
    message: 'Müşteri #4821 araç bakımı için randevu talep etti.',
  },
  {
    type: 'service_request',
    title: 'Acil Servis Talebi',
    message: 'Müşteri #3312 yol kenarı yardımı istiyor — konum paylaşıldı.',
  },
  {
    type: 'equipment_failure',
    title: 'Araç Arızası Tespit Edildi',
    message: 'Araç #TR-0042 motor sıcaklık sensörü kritik seviyede.',
  },
  {
    type: 'equipment_failure',
    title: 'Filo Arıza Bildirimi',
    message: 'Araç #TR-0071 lastik basıncı düşük — müdahale gerekiyor.',
  },
  {
    type: 'maintenance',
    title: 'Periyodik Bakım Hatırlatıcı',
    message: 'Araç #TR-0015 yağ değişimi için 500 km kaldı.',
  },
  {
    type: 'maintenance',
    title: 'Bakım Zamanı',
    message: 'Araç #TR-0033 freni kontrolü 3 gün içinde yapılmalı.',
  },
  {
    type: 'alert',
    title: 'Kritik Sistem Uyarısı',
    message: 'Depo kapasitesi %95 doluluk oranına ulaştı.',
  },
  {
    type: 'alert',
    title: 'Güvenlik Uyarısı',
    message: 'Bölge #7 için hava durumu uyarısı: kuvvetli rüzgar bekleniyor.',
  },
  {
    type: 'info',
    title: 'Sistem Güncellemesi',
    message: 'Filo yönetim yazılımı v2.4.1 bu gece 02:00\'de güncellenecek.',
  },
  {
    type: 'info',
    title: 'Bilgi',
    message: 'Bu haftaki servis kapasitesi %80 oranında dolu.',
  },
];

function createNotification(overrides: Partial<Notification> = {}): Notification {
  const template = notificationTemplates[Math.floor(Math.random() * notificationTemplates.length)];
  return {
    id: uuidv4(),
    type: template.type,
    title: template.title,
    message: template.message,
    timestamp: new Date().toISOString(),
    read: false,
    ...overrides,
  };
}

function sendNotification(ws: WebSocket, notification: Notification): void {
  const message: ServerMessage = { kind: 'notification', payload: notification };
  if (ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify(message));
  }
}

function getInitialNotifications(): Notification[] {
  return [
    createNotification({ timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString() }),
    createNotification({ timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString() }),
    createNotification({ timestamp: new Date(Date.now() - 60 * 1000).toISOString() }),
  ];
}

wss.on('connection', (ws: WebSocket) => {
  console.log(`[${new Date().toLocaleTimeString('tr-TR')}] Yeni istemci bağlandı. Toplam: ${wss.clients.size}`);

  const initialNotifications = getInitialNotifications();
  initialNotifications.forEach((n) => sendNotification(ws, n));
  console.log(`[${new Date().toLocaleTimeString('tr-TR')}] ${initialNotifications.length} başlangıç bildirimi gönderildi.`);

  const intervalId = setInterval(() => {
    if (ws.readyState === WebSocket.OPEN) {
      const notification = createNotification();
      sendNotification(ws, notification);
      console.log(`[${new Date().toLocaleTimeString('tr-TR')}] Bildirim gönderildi: [${notification.type}] ${notification.title}`);
    }
  }, Math.floor(Math.random() * 2000) + 3000);

  ws.on('message', (raw: Buffer) => {
    try {
      const msg = JSON.parse(raw.toString()) as ClientMessage;
      if (msg.kind === 'mark_read') {
        const ackNotification: Notification = {
          id: msg.id,
          type: 'info',
          title: '',
          message: '',
          timestamp: new Date().toISOString(),
          read: true,
        };
        const ack: ServerMessage = { kind: 'ack', payload: ackNotification };
        ws.send(JSON.stringify(ack));
        console.log(`[${new Date().toLocaleTimeString('tr-TR')}] Okundu ack gönderildi: ${msg.id}`);
      }
    } catch {
      console.warn('Geçersiz istemci mesajı alındı');
    }
  });

  ws.on('close', () => {
    clearInterval(intervalId);
    console.log(`[${new Date().toLocaleTimeString('tr-TR')}] İstemci bağlantısı kesildi. Kalan: ${wss.clients.size}`);
  });

  ws.on('error', (err: Error) => {
    console.error(`[${new Date().toLocaleTimeString('tr-TR')}] WebSocket hatası:`, err.message);
    clearInterval(intervalId);
  });
});

console.log(`✅ Mock WebSocket sunucusu başlatıldı → ws://localhost:${PORT}`);
console.log('   Her 3–5 saniyede bir rastgele bildirim gönderilecek.');
console.log('   Durdurmak için: Ctrl+C\n');
