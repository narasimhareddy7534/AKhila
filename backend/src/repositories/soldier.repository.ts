import prisma from '../config/database';

export class SoldierRepository {
    async findAll(filters?: { status?: string; unit?: string }) {
        const where: any = {};

        if (filters?.status) {
            where.status = filters.status;
        }

        if (filters?.unit) {
            where.unit = { contains: filters.unit, mode: 'insensitive' };
        }

        return prisma.soldier.findMany({
            where,
            include: {
                missionAssignments: {
                    include: {
                        mission: true,
                    },
                },
                trainingRecords: true,
            },
            orderBy: { createdAt: 'desc' },
        });
    }

    async findById(id: string) {
        return prisma.soldier.findUnique({
            where: { id },
            include: {
                missionAssignments: {
                    include: {
                        mission: true,
                    },
                },
                trainingRecords: {
                    orderBy: { createdAt: 'desc' },
                },
            },
        });
    }

    async create(data: any) {
        return prisma.soldier.create({
            data,
        });
    }

    async update(id: string, data: any) {
        return prisma.soldier.update({
            where: { id },
            data,
        });
    }

    async delete(id: string) {
        return prisma.soldier.delete({
            where: { id },
        });
    }

    async addTrainingRecord(soldierId: string, trainingData: any) {
        return prisma.trainingRecord.create({
            data: {
                ...trainingData,
                soldierId,
            },
        });
    }

    async getTrainingRecords(soldierId: string) {
        return prisma.trainingRecord.findMany({
            where: { soldierId },
            orderBy: { createdAt: 'desc' },
        });
    }
}
