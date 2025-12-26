import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../services/api.service';
import type { Inventory, InventoryFormData } from '../types';

export const useInventory = () => {
    return useQuery<Inventory[]>({
        queryKey: ['inventory'],
        queryFn: async () => {
            const response = await api.get('/inventory');
            return response.data;
        },
    });
};

export const useInventoryById = (id: string) => {
    return useQuery<Inventory>({
        queryKey: ['inventory', id],
        queryFn: async () => {
            const response = await api.get(`/inventory/${id}`);
            return response.data;
        },
        enabled: !!id,
    });
};

export const useLowStockInventory = () => {
    return useQuery<Inventory[]>({
        queryKey: ['inventory', 'low-stock'],
        queryFn: async () => {
            const response = await api.get('/inventory/low-stock');
            return response.data;
        },
    });
};

export const useCreateInventory = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (data: InventoryFormData) => {
            const response = await api.post('/inventory', data);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['inventory'] });
        },
    });
};

export const useUpdateInventory = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ id, data }: { id: string; data: Partial<InventoryFormData> }) => {
            const response = await api.put(`/inventory/${id}`, data);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['inventory'] });
        },
    });
};

export const useDeleteInventory = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (id: string) => {
            await api.delete(`/inventory/${id}`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['inventory'] });
        },
    });
};
