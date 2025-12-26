import { Request, Response } from 'express';
import { NotificationService } from '../services/notification.service';
import { AuthRequest } from '../middlewares/auth.middleware';

const notificationService = new NotificationService();

export class NotificationController {
    async getAll(req: AuthRequest, res: Response) {
        try {
            const userId = req.user!.id;
            const notifications = await notificationService.getUserNotifications(userId);
            res.json(notifications);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    async markAsRead(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const notification = await notificationService.markAsRead(id);
            res.json(notification);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    async delete(req: Request, res: Response) {
        try {
            const { id } = req.params;
            await notificationService.deleteNotification(id);
            res.status(204).send();
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    async getUnreadCount(req: AuthRequest, res: Response) {
        try {
            const userId = req.user!.id;
            const count = await notificationService.getUnreadCount(userId);
            res.json({ count });
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }
}
