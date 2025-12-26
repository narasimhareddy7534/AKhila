import { Request, Response } from 'express';
import { InventoryService } from '../services/inventory.service';

const inventoryService = new InventoryService();

export class InventoryController {
    async getAll(req: Request, res: Response) {
        try {
            const { category, lowStock } = req.query;
            const filters = {
                category: category as string,
                lowStock: lowStock === 'true',
            };
            const inventory = await inventoryService.getAllInventory(filters);
            res.json(inventory);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    async getById(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const inventory = await inventoryService.getInventoryById(id);
            res.json(inventory);
        } catch (error: any) {
            res.status(404).json({ error: error.message });
        }
    }

    async create(req: Request, res: Response) {
        try {
            const inventory = await inventoryService.createInventory(req.body);
            res.status(201).json(inventory);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    async update(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const inventory = await inventoryService.updateInventory(id, req.body);
            res.json(inventory);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    async delete(req: Request, res: Response) {
        try {
            const { id } = req.params;
            await inventoryService.deleteInventory(id);
            res.status(204).send();
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    async getLowStock(req: Request, res: Response) {
        try {
            const lowStock = await inventoryService.getLowStockItems();
            res.json(lowStock);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }
}
