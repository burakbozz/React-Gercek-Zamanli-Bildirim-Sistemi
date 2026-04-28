import type { Notification } from '../../types/notification';
import { NotificationItem } from '../NotificationItem/NotificationItem';
import './NotificationPanel.css';

interface Props {
  notifications: Notification[];
  unreadCount: number;
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
  onClearAll: () => void;
}

export function NotificationPanel({
  notifications,
  unreadCount,
  onMarkAsRead,
  onMarkAllAsRead,
  onClearAll,
}: Props) {
  return (
    <div className="notification-panel" role="dialog" aria-label="Bildirimler">
      <div className="notification-panel__header">
        <div className="notification-panel__title-row">
          <h2 className="notification-panel__title">Bildirimler</h2>
          {unreadCount > 0 && (
            <span className="notification-panel__count">{unreadCount} yeni</span>
          )}
        </div>

        <div className="notification-panel__actions">
          {unreadCount > 0 && (
            <button
              className="notification-panel__action-btn"
              onClick={onMarkAllAsRead}
            >
              Tümünü okundu işaretle
            </button>
          )}
          {notifications.length > 0 && (
            <button
              className="notification-panel__action-btn notification-panel__action-btn--danger"
              onClick={onClearAll}
            >
              Temizle
            </button>
          )}
        </div>
      </div>

      <div className="notification-panel__list">
        {notifications.length === 0 ? (
          <div className="notification-panel__empty">
            <span className="notification-panel__empty-icon" aria-hidden="true">🔔</span>
            <p>Henüz bildirim yok</p>
          </div>
        ) : (
          notifications.map((n) => (
            <NotificationItem
              key={n.id}
              notification={n}
              onMarkAsRead={onMarkAsRead}
            />
          ))
        )}
      </div>
    </div>
  );
}
