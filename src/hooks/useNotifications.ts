import { useEffect, useRef, useState, useCallback } from 'react';
import type { Notification, ConnectionStatus, WebSocketMessage, MarkReadMessage } from '../types/notification';

interface UseNotificationsReturn {
  notifications: Notification[];
  unreadCount: number;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearAll: () => void;
}

interface UseNotificationsInput {
  status: ConnectionStatus;
  lastMessage: WebSocketMessage | null;
  sendMessage: (msg: MarkReadMessage) => void;
}

export function useNotifications({
  status,
  lastMessage,
  sendMessage,
}: UseNotificationsInput): UseNotificationsReturn {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const bufferRef = useRef<Notification[]>([]);
  const prevStatusRef = useRef<ConnectionStatus>('disconnected');

  useEffect(() => {
    if (!lastMessage) return;

    if (lastMessage.kind === 'notification') {
      const incoming = lastMessage.payload;

      if (status !== 'connected') {
        bufferRef.current = [incoming, ...bufferRef.current];
        return;
      }

      setNotifications((prev) =>
        [incoming, ...prev].sort(
          (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
        )
      );
    }

    if (lastMessage.kind === 'ack') {
      const { id } = lastMessage.payload;
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, read: true } : n))
      );
    }
  }, [lastMessage, status]);

  useEffect(() => {
    const wasReconnecting = prevStatusRef.current !== 'connected';
    const isNowConnected = status === 'connected';

    if (wasReconnecting && isNowConnected && bufferRef.current.length > 0) {
      const buffered = [...bufferRef.current];
      bufferRef.current = [];
      setNotifications((prev) =>
        [...buffered, ...prev].sort(
          (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
        )
      );
    }

    prevStatusRef.current = status;
  }, [status]);

  const markAsRead = useCallback(
    (id: string) => {
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, read: true } : n))
      );
      sendMessage({ kind: 'mark_read', id });
    },
    [sendMessage]
  );

  const markAllAsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const clearAll = useCallback(() => {
    setNotifications([]);
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return { notifications, unreadCount, markAsRead, markAllAsRead, clearAll };
}
