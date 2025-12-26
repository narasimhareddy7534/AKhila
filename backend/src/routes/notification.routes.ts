import { Router } from 'express';
import { NotificationController } from '../controllers/notification.controller';
import { authenticate } from '../middlewares/auth.middleware';

const router = Router();
const notificationController = new NotificationController();

// All routes require authentication
router.use(authenticate);

router.get('/', (req, res) => notificationController.getAll(req, res));
router.get('/unread-count', (req, res) => notificationController.getUnreadCount(req, res));
router.put('/:id/read', (req, res) => notificationController.markAsRead(req, res));
router.delete('/:id', (req, res) => notificationController.delete(req, res));

export default router;
