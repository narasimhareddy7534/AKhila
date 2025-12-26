import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../services/api.service';
import type { Soldier, SoldierFormData, TrainingRecord } from '../types';

export const useSoldiers = () => {
    return useQuery<Soldier[]>({
        queryKey: ['soldiers'],
        queryFn: async () => {
            const response = await api.get('/soldiers');
            return response.data;
        },
    });
};

export const useSoldierById = (id: string) => {
    return useQuery<Soldier>({
        queryKey: ['soldiers', id],
        queryFn: async () => {
            const response = await api.get(`/soldiers/${id}`);
            return response.data;
        },
        enabled: !!id,
    });
};

export const useCreateSoldier = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (data: SoldierFormData) => {
            const response = await api.post('/soldiers', data);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['soldiers'] });
        },
    });
};

export const useUpdateSoldier = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ id, data }: { id: string; data: Partial<SoldierFormData> }) => {
            const response = await api.put(`/soldiers/${id}`, data);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['soldiers'] });
        },
    });
};

export const useDeleteSoldier = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (id: string) => {
            await api.delete(`/soldiers/${id}`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['soldiers'] });
        },
    });
};

export const useTrainingRecords = (soldierId: string) => {
    return useQuery<TrainingRecord[]>({
        queryKey: ['training', soldierId],
        queryFn: async () => {
            const response = await api.get(`/soldiers/${soldierId}/training`);
            return response.data;
        },
        enabled: !!soldierId,
    });
};
