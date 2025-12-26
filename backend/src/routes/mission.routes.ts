import { Router } from 'express';
import { MissionController } from '../controllers/mission.controller';
import { authenticate } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validation.middleware';
import { createMissionSchema, updateMissionSchema, assignSoldierSchema, allocateEquipmentSchema } from '../utils/validators';

const router = Router();
const missionController = new MissionController();

// All routes require authentication
router.use(authenticate);

router.get('/', (req, res) => missionController.getAll(req, res));
router.get('/:id', (req, res) => missionController.getById(req, res));
router.post('/', validate(createMissionSchema), (req, res) => missionController.create(req, res));
router.put('/:id', validate(updateMissionSchema), (req, res) => missionController.update(req, res));
router.delete('/:id', (req, res) => missionController.delete(req, res));
router.post('/:id/assign-soldier', validate(assignSoldierSchema), (req, res) => missionController.assignSoldier(req, res));
router.post('/:id/allocate-equipment', validate(allocateEquipmentSchema), (req, res) => missionController.allocateEquipment(req, res));

export default router;
