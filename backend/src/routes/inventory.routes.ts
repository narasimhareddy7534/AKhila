import { Router } from 'express';
import { InventoryController } from '../controllers/inventory.controller';
import { authenticate } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validation.middleware';
import { createInventorySchema, updateInventorySchema } from '../utils/validators';

const router = Router();
const inventoryController = new InventoryController();

// All routes require authentication
router.use(authenticate);

router.get('/', (req, res) => inventoryController.getAll(req, res));
router.get('/low-stock', (req, res) => inventoryController.getLowStock(req, res));
router.get('/:id', (req, res) => inventoryController.getById(req, res));
router.post('/', validate(createInventorySchema), (req, res) => inventoryController.create(req, res));
router.put('/:id', validate(updateInventorySchema), (req, res) => inventoryController.update(req, res));
router.delete('/:id', (req, res) => inventoryController.delete(req, res));

export default router;
