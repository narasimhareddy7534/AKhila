import { SoldierRepository } from '../repositories/soldier.repository';

const soldierRepo = new SoldierRepository();

export class SoldierService {
    async getAllSoldiers(filters?: { status?: string; unit?: string }) {
        return soldierRepo.findAll(filters);
    }

    async getSoldierById(id: string) {
        const soldier = await soldierRepo.findById(id);
        if (!soldier) {
            throw new Error('Soldier not found');
        }
        return soldier;
    }

    async createSoldier(data: any) {
        return soldierRepo.create(data);
    }

    async updateSoldier(id: string, data: any) {
        // If status is changing to DEPLOYED, add to deployment history
        if (data.status === 'DEPLOYED') {
            const soldier = await soldierRepo.findById(id);
            if (soldier) {
                const deploymentHistory = Array.isArray(soldier.deploymentHistory)
                    ? soldier.deploymentHistory
                    : [];

                data.deploymentHistory = [
                    ...deploymentHistory,
                    {
                        date: new Date().toISOString(),
                        status: 'DEPLOYED',
                    },
                ];
            }
        }

        return soldierRepo.update(id, data);
    }

    async deleteSoldier(id: string) {
        return soldierRepo.delete(id);
    }

    async addTrainingRecord(soldierId: string, trainingData: any) {
        // Verify soldier exists
        await this.getSoldierById(soldierId);
        return soldierRepo.addTrainingRecord(soldierId, trainingData);
    }

    async getTrainingRecords(soldierId: string) {
        return soldierRepo.getTrainingRecords(soldierId);
    }
}
