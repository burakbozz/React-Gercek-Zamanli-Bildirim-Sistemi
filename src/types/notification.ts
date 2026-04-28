export type NotificationType =
  | 'service_request'
  | 'equipment_failure'
  | 'maintenance'
  | 'alert'
  | 'info';

export type ConnectionStatus = 'connected' | 'disconnected' | 'reconnecting';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export interface WebSocketMessage {
  kind: 'notification' | 'ack';
  payload: Notification;
}

export interface MarkReadMessage {
  kind: 'mark_read';
  id: string;
}

export interface NotificationTypeConfig {
  label: string;
  icon: string;
  color: string;
  bgColor: string;
  borderColor: string;
}

export const NOTIFICATION_TYPE_CONFIG: Record<NotificationType, NotificationTypeConfig> = {
  service_request: {
    label: 'Servis Talebi',
    icon: '🔧',
    color: '#1d4ed8',
    bgColor: '#eff6ff',
    borderColor: '#bfdbfe',
  },
  equipment_failure: {
    label: 'Araç Arızası',
    icon: '⚠️',
    color: '#dc2626',
    bgColor: '#fef2f2',
    borderColor: '#fecaca',
  },
  maintenance: {
    label: 'Bakım',
    icon: '🛠️',
    color: '#d97706',
    bgColor: '#fffbeb',
    borderColor: '#fde68a',
  },
  alert: {
    label: 'Kritik Uyarı',
    icon: '🚨',
    color: '#7c3aed',
    bgColor: '#f5f3ff',
    borderColor: '#ddd6fe',
  },
  info: {
    label: 'Bilgi',
    icon: 'ℹ️',
    color: '#374151',
    bgColor: '#f9fafb',
    borderColor: '#e5e7eb',
  },
};
