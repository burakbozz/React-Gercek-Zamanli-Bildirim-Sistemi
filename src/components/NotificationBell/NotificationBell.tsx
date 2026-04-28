import './NotificationBell.css';

interface Props {
  unreadCount: number;
  isOpen: boolean;
  onClick: () => void;
}

export function NotificationBell({ unreadCount, isOpen, onClick }: Props) {
  const badgeLabel = unreadCount > 99 ? '99+' : String(unreadCount);

  return (
    <button
      className={`notification-bell ${isOpen ? 'notification-bell--open' : ''}`}
      onClick={onClick}
      aria-label={`Bildirimler${unreadCount > 0 ? `, ${unreadCount} okunmamış` : ''}`}
      aria-expanded={isOpen}
    >
      <svg
        className="notification-bell__icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      </svg>

      {unreadCount > 0 && (
        <span className="notification-bell__badge" aria-hidden="true">
          {badgeLabel}
        </span>
      )}
    </button>
  );
}
