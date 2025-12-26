import { z } from 'zod';

// Auth Validators
export const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
});

export const registerSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
    fullName: z.string().min(2),
    role: z.enum(['ADMIN', 'COMMANDER', 'OFFICER', 'USER']).optional(),
});

// Inventory Validators
export const createInventorySchema = z.object({
    itemName: z.string().min(1),
    category: z.enum(['WEAPONS', 'VEHICLES', 'EQUIPMENT', 'MEDICAL']),
    quantity: z.number().int().min(0),
    minThreshold: z.number().int().min(0),
    location: z.string().min(1),
});

export const updateInventorySchema = createInventorySchema.partial();

// Soldier Validators
export const createSoldierSchema = z.object({
    name: z.string().min(2),
    rank: z.string().min(1),
    unit: z.string().min(1),
    status: z.enum(['ACTIVE', 'DEPLOYED', 'ON_LEAVE', 'TRAINING', 'INACTIVE']),
});

export const updateSoldierSchema = createSoldierSchema.partial();

// Mission Validators
export const createMissionSchema = z.object({
    missionName: z.string().min(1),
    location: z.string().min(1),
    objectives: z.string().min(1),
    durationDays: z.number().int().min(1),
    startDate: z.string().datetime(),
    status: z.enum(['PLANNING', 'ACTIVE', 'COMPLETED', 'CANCELLED']).optional(),
});

export const updateMissionSchema = createMissionSchema.partial();

export const assignSoldierSchema = z.object({
    soldierId: z.string().uuid(),
    role: z.string().min(1),
});

export const allocateEquipmentSchema = z.object({
    inventoryId: z.string().uuid(),
    quantityAllocated: z.number().int().min(1),
});

// Training Validators
export const createTrainingSchema = z.object({
    soldierId: z.string().uuid(),
    trainingType: z.string().min(1),
    status: z.enum(['SCHEDULED', 'IN_PROGRESS', 'COMPLETED', 'FAILED']),
    completionDate: z.string().datetime().optional(),
});
