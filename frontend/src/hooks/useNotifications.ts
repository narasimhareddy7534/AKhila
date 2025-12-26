import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../services/api.service';
import type { Notification } from '../types';
import { useNotificationStore } from '../stores/notification.store';

export const useNotifications = () => {
    const setNotifications = useNotificationStore((state) => state.setNotifications);

    return useQuery<Notification[]>({
        queryKey: ['notifications'],
        queryFn: async () => {
            const response = await api.get('/notifications');
            setNotifications(response.data);
            return response.data;
        },
    });
};

export const useMarkAsRead = () => {
    const queryClient = useQueryClient();
    const markAsRead = useNotificationStore((state) => state.markAsRead);

    return useMutation({
        mutationFn: async (id: string) => {
            const response = await api.put(`/notifications/${id}/read`);
            return response.data;
        },
        onSuccess: (_, id) => {
            markAsRead(id);
            queryClient.invalidateQueries({ queryKey: ['notifications'] });
        },
    });
};

export const useDeleteNotification = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (id: string) => {
            await api.delete(`/notifications/${id}`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['notifications'] });
        },
    });
};
