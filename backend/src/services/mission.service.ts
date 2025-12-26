import { MissionRepository } from '../repositories/mission.repository';
import { NotificationService } from './notification.service';

const missionRepo = new MissionRepository();
const notificationService = new NotificationService();

export class MissionService {
    async getAllMissions(filters?: { status?: string }) {
        return missionRepo.findAll(filters);
    }

    async getMissionById(id: string) {
        const mission = await missionRepo.findById(id);
        if (!mission) {
            throw new Error('Mission not found');
        }
        return mission;
    }

    async createMission(data: any, userId: string) {
        const mission = await missionRepo.create(data, userId);

        // Create mission reminder notification
        await notificationService.createMissionReminder(mission, userId);

        return mission;
    }

    async updateMission(id: string, data: any) {
        return missionRepo.update(id, data);
    }

    async deleteMission(id: string) {
        return missionRepo.delete(id);
    }

    async assignSoldier(missionId: string, soldierId: string, role: string) {
        // Verify mission exists
        await this.getMissionById(missionId);

        const assignment = await missionRepo.assignSoldier(missionId, soldierId, role);

        // Create deployment notification
        await notificationService.createDeploymentUpdate(assignment);

        return assignment;
    }

    async allocateEquipment(missionId: string, inventoryId: string, quantityAllocated: number) {
        // Verify mission exists
        await this.getMissionById(missionId);

        return missionRepo.allocateEquipment(missionId, inventoryId, quantityAllocated);
    }
}
