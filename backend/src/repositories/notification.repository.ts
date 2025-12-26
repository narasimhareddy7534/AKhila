import prisma from '../config/database';

export class NotificationRepository {
    async findByUserId(userId: string, limit: number = 50) {
        return prisma.notification.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
            take: limit,
        });
    }

    async create(userId: string, type: string, message: string) {
        return prisma.notification.create({
            data: {
                userId,
                type: type as any,
                message,
            },
        });
    }

    async markAsRead(id: string) {
        return prisma.notification.update({
            where: { id },
            data: { isRead: true },
        });
    }

    async delete(id: string) {
        return prisma.notification.delete({
            where: { id },
        });
    }

    async getUnreadCount(userId: string) {
        return prisma.notification.count({
            where: {
                userId,
                isRead: false,
            },
        });
    }
}
