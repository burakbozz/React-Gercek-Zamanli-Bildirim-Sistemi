import type { Notification } from '../../types/notification';
import { NOTIFICATION_TYPE_CONFIG } from '../../types/notification';
import { formatRelativeTime } from '../../utils/time';
import './NotificationItem.css';

interface Props {
  notification: Notification;
  onMarkAsRead: (id: string) => void;
}

export function NotificationItem({ notification, onMarkAsRead }: Props) {
  const config = NOTIFICATION_TYPE_CONFIG[notification.type];

  const handleClick = () => {
    if (!notification.read) {
      onMarkAsRead(notification.id);
    }
  };

  return (
    <div
      className={`notification-item ${!notification.read ? 'notification-item--unread' : ''}`}
      style={{
        borderLeftColor: config.color,
        backgroundColor: notification.read ? '#fff' : config.bgColor,
      }}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && handleClick()}
      aria-label={`${config.label}: ${notification.title}${!notification.read ? ' (okunmamış)' : ''}`}
    >
      <div className="notification-item__icon" style={{ color: config.color }}>
        <span aria-hidden="true">{config.icon}</span>
      </div>

      <div className="notification-item__body">
        <div className="notification-item__header">
          <span
            className="notification-item__type-badge"
            style={{ background: config.bgColor, color: config.color, borderColor: config.borderColor }}
          >
            {config.label}
          </span>
          {!notification.read && (
            <span className="notification-item__unread-dot" aria-label="Okunmamış" />
          )}
        </div>

        <p className="notification-item__title">{notification.title}</p>
        <p className="notification-item__message">{notification.message}</p>
        <time
          className="notification-item__time"
          dateTime={notification.timestamp}
          title={new Date(notification.timestamp).toLocaleString('tr-TR')}
        >
          {formatRelativeTime(notification.timestamp)}
        </time>
      </div>
    </div>
  );
}
