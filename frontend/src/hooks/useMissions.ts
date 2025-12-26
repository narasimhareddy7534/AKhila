import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../services/api.service';
import type { Mission, MissionFormData } from '../types';

export const useMissions = () => {
    return useQuery<Mission[]>({
        queryKey: ['missions'],
        queryFn: async () => {
            const response = await api.get('/missions');
            return response.data;
        },
    });
};

export const useMissionById = (id: string) => {
    return useQuery<Mission>({
        queryKey: ['missions', id],
        queryFn: async () => {
            const response = await api.get(`/missions/${id}`);
            return response.data;
        },
        enabled: !!id,
    });
};

export const useCreateMission = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (data: MissionFormData) => {
            const response = await api.post('/missions', data);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['missions'] });
        },
    });
};

export const useUpdateMission = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ id, data }: { id: string; data: Partial<MissionFormData> }) => {
            const response = await api.put(`/missions/${id}`, data);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['missions'] });
        },
    });
};

export const useDeleteMission = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (id: string) => {
            await api.delete(`/missions/${id}`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['missions'] });
        },
    });
};

export const useAssignSoldier = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ missionId, soldierId, role }: { missionId: string; soldierId: string; role: string }) => {
            const response = await api.post(`/missions/${missionId}/assign-soldier`, { soldierId, role });
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['missions'] });
        },
    });
};

export const useAllocateEquipment = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ missionId, inventoryId, quantityAllocated }: { missionId: string; inventoryId: string; quantityAllocated: number }) => {
            const response = await api.post(`/missions/${missionId}/allocate-equipment`, { inventoryId, quantityAllocated });
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['missions'] });
            queryClient.invalidateQueries({ queryKey: ['inventory'] });
        },
    });
};
