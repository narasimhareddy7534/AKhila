import { create } from 'zustand';
import { io, Socket } from 'socket.io-client';
import type { Notification } from '../types';

interface NotificationState {
    notifications: Notification[];
    unreadCount: number;
    socket: Socket | null;
    connect: (token: string) => void;
    disconnect: () => void;
    addNotification: (notification: Notification) => void;
    markAsRead: (id: string) => void;
    setNotifications: (notifications: Notification[]) => void;
}

export const useNotificationStore = create<NotificationState>((set, get) => ({
    notifications: [],
    unreadCount: 0,
    socket: null,

    connect: (token: string) => {
        const socket = io(import.meta.env.VITE_API_URL || 'http://localhost:3000', {
            auth: { token },
        });

        socket.on('notification', (notification: Notification) => {
            get().addNotification(notification);
        });

        socket.on('connect', () => {
            console.log('Socket connected');
        });

        socket.on('disconnect', () => {
            console.log('Socket disconnected');
        });

        set({ socket });
    },

    disconnect: () => {
        const { socket } = get();
        if (socket) {
            socket.disconnect();
            set({ socket: null });
        }
    },

    addNotification: (notification: Notification) => {
        set((state) => ({
            notifications: [notification, ...state.notifications],
            unreadCount: state.unreadCount + 1,
        }));
    },

    markAsRead: (id: string) => {
        set((state) => ({
            notifications: state.notifications.map((n) =>
                n.id === id ? { ...n, isRead: true } : n
            ),
            unreadCount: Math.max(0, state.unreadCount - 1),
        }));
    },

    setNotifications: (notifications: Notification[]) => {
        const unreadCount = notifications.filter((n) => !n.isRead).length;
        set({ notifications, unreadCount });
    },
}));
