import type { ConnectionStatus as ConnectionStatusType } from '../../types/notification';
import './ConnectionStatus.css';

interface Props {
  status: ConnectionStatusType;
}

const STATUS_CONFIG = {
  connected: {
    label: 'Bağlı',
    className: 'status--connected',
  },
  reconnecting: {
    label: 'Yeniden Bağlanıyor...',
    className: 'status--reconnecting',
  },
  disconnected: {
    label: 'Bağlantı Kesildi',
    className: 'status--disconnected',
  },
} satisfies Record<ConnectionStatusType, { label: string; className: string }>;

export function ConnectionStatus({ status }: Props) {
  const config = STATUS_CONFIG[status];

  return (
    <div className={`connection-status ${config.className}`}>
      <span className="connection-status__dot" aria-hidden="true" />
      <span className="connection-status__label">{config.label}</span>
    </div>
  );
}
