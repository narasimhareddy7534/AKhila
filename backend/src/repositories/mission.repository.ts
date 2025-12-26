import prisma from '../config/database';

export class MissionRepository {
    async findAll(filters?: { status?: string }) {
        const where: any = {};

        if (filters?.status) {
            where.status = filters.status;
        }

        return prisma.mission.findMany({
            where,
            include: {
                createdBy: {
                    select: {
                        id: true,
                        fullName: true,
                        email: true,
                    },
                },
                soldierAssignments: {
                    include: {
                        soldier: true,
                    },
                },
                equipmentAllocations: {
                    include: {
                        inventory: true,
                    },
                },
            },
            orderBy: { createdAt: 'desc' },
        });
    }

    async findById(id: string) {
        return prisma.mission.findUnique({
            where: { id },
            include: {
                createdBy: {
                    select: {
                        id: true,
                        fullName: true,
                        email: true,
                    },
                },
                soldierAssignments: {
                    include: {
                        soldier: true,
                    },
                },
                equipmentAllocations: {
                    include: {
                        inventory: true,
                    },
                },
            },
        });
    }

    async create(data: any, userId: string) {
        return prisma.mission.create({
            data: {
                ...data,
                createdById: userId,
                startDate: new Date(data.startDate),
                endDate: data.endDate ? new Date(data.endDate) : null,
            },
            include: {
                createdBy: true,
            },
        });
    }

    async update(id: string, data: any) {
        const updateData: any = { ...data };

        if (data.startDate) {
            updateData.startDate = new Date(data.startDate);
        }

        if (data.endDate) {
            updateData.endDate = new Date(data.endDate);
        }

        return prisma.mission.update({
            where: { id },
            data: updateData,
        });
    }

    async delete(id: string) {
        return prisma.mission.delete({
            where: { id },
        });
    }

    async assignSoldier(missionId: string, soldierId: string, role: string) {
        return prisma.missionAssignment.create({
            data: {
                missionId,
                soldierId,
                role,
            },
            include: {
                soldier: true,
                mission: true,
            },
        });
    }

    async allocateEquipment(missionId: string, inventoryId: string, quantityAllocated: number) {
        return prisma.$transaction(async (tx) => {
            // Check if enough inventory available
            const inventory = await tx.inventory.findUnique({
                where: { id: inventoryId },
            });

            if (!inventory || inventory.quantity < quantityAllocated) {
                throw new Error('Insufficient inventory available');
            }

            // Create allocation
            const allocation = await tx.equipmentAllocation.create({
                data: {
                    missionId,
                    inventoryId,
                    quantityAllocated,
                },
                include: {
                    inventory: true,
                    mission: true,
                },
            });

            // Update inventory quantity
            await tx.inventory.update({
                where: { id: inventoryId },
                data: {
                    quantity: inventory.quantity - quantityAllocated,
                    lastUpdated: new Date(),
                },
            });

            return allocation;
        });
    }
}
