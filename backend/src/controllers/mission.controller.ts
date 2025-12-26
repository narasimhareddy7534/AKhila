import { Request, Response } from 'express';
import { MissionService } from '../services/mission.service';
import { AuthRequest } from '../middlewares/auth.middleware';

const missionService = new MissionService();

export class MissionController {
    async getAll(req: Request, res: Response) {
        try {
            const { status } = req.query;
            const filters = {
                status: status as string,
            };
            const missions = await missionService.getAllMissions(filters);
            res.json(missions);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    async getById(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const mission = await missionService.getMissionById(id);
            res.json(mission);
        } catch (error: any) {
            res.status(404).json({ error: error.message });
        }
    }

    async create(req: AuthRequest, res: Response) {
        try {
            const userId = req.user!.id;
            const mission = await missionService.createMission(req.body, userId);
            res.status(201).json(mission);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    async update(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const mission = await missionService.updateMission(id, req.body);
            res.json(mission);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    async delete(req: Request, res: Response) {
        try {
            const { id } = req.params;
            await missionService.deleteMission(id);
            res.status(204).send();
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    async assignSoldier(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const { soldierId, role } = req.body;
            const assignment = await missionService.assignSoldier(id, soldierId, role);
            res.status(201).json(assignment);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    async allocateEquipment(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const { inventoryId, quantityAllocated } = req.body;
            const allocation = await missionService.allocateEquipment(id, inventoryId, quantityAllocated);
            res.status(201).json(allocation);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }
}
