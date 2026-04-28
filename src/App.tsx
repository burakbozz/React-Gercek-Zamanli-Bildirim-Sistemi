import { useState, useRef, useEffect } from 'react';
import { useWebSocket } from './hooks/useWebSocket';
import { useNotifications } from './hooks/useNotifications';
import { ConnectionStatus } from './components/ConnectionStatus/ConnectionStatus';
import { NotificationBell } from './components/NotificationBell/NotificationBell';
import { NotificationPanel } from './components/NotificationPanel/NotificationPanel';
import './App.css';

export default function App() {
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const { status, lastMessage, sendMessage } = useWebSocket();
  const { notifications, unreadCount, markAsRead, markAllAsRead, clearAll } = useNotifications({
    status,
    lastMessage,
    sendMessage,
  });

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setIsPanelOpen(false);
      }
    }
    if (isPanelOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isPanelOpen]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setIsPanelOpen(false);
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header__brand">
          <span className="app-header__logo" aria-hidden="true">🚗</span>
          <h1 className="app-header__title">Filo Yönetim Sistemi</h1>
        </div>

        <div className="app-header__right">
          <ConnectionStatus status={status} />

          <div className="notification-wrapper" ref={panelRef}>
            <NotificationBell
              unreadCount={unreadCount}
              isOpen={isPanelOpen}
              onClick={() => setIsPanelOpen((prev) => !prev)}
            />

            {isPanelOpen && (
              <NotificationPanel
                notifications={notifications}
                unreadCount={unreadCount}
                onMarkAsRead={markAsRead}
                onMarkAllAsRead={markAllAsRead}
                onClearAll={clearAll}
              />
            )}
          </div>
        </div>
      </header>

      <main className="app-main">
        <div className="app-hero">
          <h2 className="app-hero__heading">Gerçek Zamanlı Bildirim Sistemi</h2>
          <p className="app-hero__sub">
            WebSocket bağlantısı üzerinden anlık servis, arıza ve bakım bildirimleri alın.
          </p>

          <div className="app-stats">
            <div className="app-stat">
              <span className="app-stat__value">{notifications.length}</span>
              <span className="app-stat__label">Toplam Bildirim</span>
            </div>
            <div className="app-stat">
              <span className="app-stat__value app-stat__value--accent">{unreadCount}</span>
              <span className="app-stat__label">Okunmamış</span>
            </div>
            <div className="app-stat">
              <span
                className={`app-stat__value ${
                  status === 'connected'
                    ? 'app-stat__value--green'
                    : status === 'reconnecting'
                    ? 'app-stat__value--yellow'
                    : 'app-stat__value--red'
                }`}
              >
                {status === 'connected'
                  ? 'Aktif'
                  : status === 'reconnecting'
                  ? 'Bağlanıyor'
                  : 'Çevrimdışı'}
              </span>
              <span className="app-stat__label">Bağlantı</span>
            </div>
          </div>

          <p className="app-hero__hint">
            Sağ üstteki 🔔 simgesine tıklayarak bildirimleri görüntüleyebilirsiniz.
          </p>
        </div>
      </main>
    </div>
  );
}
