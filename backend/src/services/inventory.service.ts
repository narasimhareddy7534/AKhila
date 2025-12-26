import { InventoryRepository } from '../repositories/inventory.repository';
import { NotificationService } from './notification.service';

const inventoryRepo = new InventoryRepository();
const notificationService = new NotificationService();

export class InventoryService {
    async getAllInventory(filters?: { category?: string; lowStock?: boolean }) {
        return inventoryRepo.findAll(filters);
    }

    async getInventoryById(id: string) {
        const inventory = await inventoryRepo.findById(id);
        if (!inventory) {
            throw new Error('Inventory item not found');
        }
        return inventory;
    }

    async createInventory(data: any) {
        const inventory = await inventoryRepo.create(data);

        // Check if already low stock
        if (inventory.quantity <= inventory.minThreshold) {
            await notificationService.createLowInventoryAlert(inventory);
        }

        return inventory;
    }

    async updateInventory(id: string, data: any) {
        const inventory = await inventoryRepo.update(id, data);

        // Check if stock fell below threshold
        if (data.quantity !== undefined && inventory.quantity <= inventory.minThreshold) {
            await notificationService.createLowInventoryAlert(inventory);
        }

        return inventory;
    }

    async deleteInventory(id: string) {
        return inventoryRepo.delete(id);
    }

    async getLowStockItems() {
        return inventoryRepo.findLowStock();
    }

    async checkAndAlertLowStock() {
        const lowStockItems = await this.getLowStockItems();

        for (const item of lowStockItems as any[]) {
            await notificationService.createLowInventoryAlert(item);
        }

        return lowStockItems;
    }
}
