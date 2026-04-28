export type NotificationType =
  | 'service_request'
  | 'equipment_failure'
  | 'maintenance'
  | 'alert'
  | 'info';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export interface ServerMessage {
  kind: 'notification' | 'ack';
  payload: Notification;
}

export interface ClientMessage {
  kind: 'mark_read';
  id: string;
}
