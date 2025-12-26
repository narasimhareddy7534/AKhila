import { Request, Response } from 'express';
import { SoldierService } from '../services/soldier.service';

const soldierService = new SoldierService();

export class SoldierController {
    async getAll(req: Request, res: Response) {
        try {
            const { status, unit } = req.query;
            const filters = {
                status: status as string,
                unit: unit as string,
            };
            const soldiers = await soldierService.getAllSoldiers(filters);
            res.json(soldiers);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    async getById(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const soldier = await soldierService.getSoldierById(id);
            res.json(soldier);
        } catch (error: any) {
            res.status(404).json({ error: error.message });
        }
    }

    async create(req: Request, res: Response) {
        try {
            const soldier = await soldierService.createSoldier(req.body);
            res.status(201).json(soldier);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    async update(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const soldier = await soldierService.updateSoldier(id, req.body);
            res.json(soldier);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    async delete(req: Request, res: Response) {
        try {
            const { id } = req.params;
            await soldierService.deleteSoldier(id);
            res.status(204).send();
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    async getTraining(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const training = await soldierService.getTrainingRecords(id);
            res.json(training);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    async addTraining(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const training = await soldierService.addTrainingRecord(id, req.body);
            res.status(201).json(training);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }
}
