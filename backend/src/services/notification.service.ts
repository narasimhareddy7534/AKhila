import { NotificationRepository } from '../repositories/notification.repository';
import prisma from '../config/database';

const notificationRepo = new NotificationRepository();

export class NotificationService {
    async getUserNotifications(userId: string) {
        return notificationRepo.findByUserId(userId);
    }

    async markAsRead(id: string) {
        return notificationRepo.markAsRead(id);
    }

    async deleteNotification(id: string) {
        return notificationRepo.delete(id);
    }

    async getUnreadCount(userId: string) {
        return notificationRepo.getUnreadCount(userId);
    }

    // Specific notification creators
    async createLowInventoryAlert(inventory: any) {
        // Get all admin and commander users
        const users = await prisma.user.findMany({
            where: {
                role: {
                    in: ['ADMIN', 'COMMANDER'],
                },
            },
        });

        const message = `Low stock alert: ${inventory.itemName} (${inventory.category}) - Only ${inventory.quantity} remaining (threshold: ${inventory.minThreshold})`;

        const notifications = await Promise.all(
            users.map((user) =>
                notificationRepo.create(user.id, 'LOW_INVENTORY', message)
            )
        );

        return notifications;
    }

    async createMissionReminder(mission: any, userId: string) {
        const message = `Mission reminder: ${mission.missionName} starts on ${new Date(mission.startDate).toLocaleDateString()}`;
        return notificationRepo.create(userId, 'MISSION_REMINDER', message);
    }

    async createDeploymentUpdate(assignment: any) {
        // Get all admin and commander users
        const users = await prisma.user.findMany({
            where: {
                role: {
                    in: ['ADMIN', 'COMMANDER'],
                },
            },
        });

        const message = `Deployment update: ${assignment.soldier.name} assigned to ${assignment.mission.missionName} as ${assignment.role}`;

        const notifications = await Promise.all(
            users.map((user) =>
                notificationRepo.create(user.id, 'DEPLOYMENT_UPDATE', message)
            )
        );

        return notifications;
    }

    async createTrainingUpdate(soldier: any, training: any) {
        // Get all admin and commander users
        const users = await prisma.user.findMany({
            where: {
                role: {
                    in: ['ADMIN', 'COMMANDER'],
                },
            },
        });

        const message = `Training update: ${soldier.name} - ${training.trainingType} status: ${training.status}`;

        const notifications = await Promise.all(
            users.map((user) =>
                notificationRepo.create(user.id, 'TRAINING_UPDATE', message)
            )
        );

        return notifications;
    }
}
