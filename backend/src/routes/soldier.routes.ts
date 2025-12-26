import { Router } from 'express';
import { SoldierController } from '../controllers/soldier.controller';
import { authenticate } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validation.middleware';
import { createSoldierSchema, updateSoldierSchema, createTrainingSchema } from '../utils/validators';

const router = Router();
const soldierController = new SoldierController();

// All routes require authentication
router.use(authenticate);

router.get('/', (req, res) => soldierController.getAll(req, res));
router.get('/:id', (req, res) => soldierController.getById(req, res));
router.post('/', validate(createSoldierSchema), (req, res) => soldierController.create(req, res));
router.put('/:id', validate(updateSoldierSchema), (req, res) => soldierController.update(req, res));
router.delete('/:id', (req, res) => soldierController.delete(req, res));
router.get('/:id/training', (req, res) => soldierController.getTraining(req, res));
router.post('/:id/training', validate(createTrainingSchema), (req, res) => soldierController.addTraining(req, res));

export default router;
