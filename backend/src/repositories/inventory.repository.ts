import prisma from '../config/database';

export class InventoryRepository {
    async findAll(filters?: { category?: string; lowStock?: boolean }) {
        const where: any = {};

        if (filters?.category) {
            where.category = filters.category;
        }

        if (filters?.lowStock) {
            where.quantity = { lte: prisma.inventory.fields.minThreshold };
        }

        return prisma.inventory.findMany({
            where,
            orderBy: { lastUpdated: 'desc' },
        });
    }

    async findById(id: string) {
        return prisma.inventory.findUnique({
            where: { id },
            include: {
                allocations: {
                    include: {
                        mission: true,
                    },
                },
            },
        });
    }

    async create(data: any) {
        return prisma.inventory.create({
            data: {
                ...data,
                lastUpdated: new Date(),
            },
        });
    }

    async update(id: string, data: any) {
        return prisma.inventory.update({
            where: { id },
            data: {
                ...data,
                lastUpdated: new Date(),
            },
        });
    }

    async delete(id: string) {
        return prisma.inventory.delete({
            where: { id },
        });
    }

    async findLowStock() {
        return prisma.$queryRaw`
      SELECT * FROM inventory 
      WHERE quantity <= min_threshold
      ORDER BY (quantity - min_threshold) ASC
    `;
    }
}
