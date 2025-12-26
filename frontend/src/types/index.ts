// User types
export interface User {
    id: string;
    email: string;
    fullName: string;
    role: 'ADMIN' | 'COMMANDER' | 'OFFICER' | 'USER';
    createdAt: string;
}

export interface AuthResponse {
    user: User;
    token: string;
}

// Inventory types
export type InventoryCategory = 'WEAPONS' | 'VEHICLES' | 'EQUIPMENT' | 'MEDICAL';

export interface Inventory {
    id: string;
    itemName: string;
    category: InventoryCategory;
    quantity: number;
    minThreshold: number;
    location: string;
    lastUpdated: string;
}

// Soldier types
export type SoldierStatus = 'ACTIVE' | 'DEPLOYED' | 'ON_LEAVE' | 'TRAINING' | 'INACTIVE';

export interface Soldier {
    id: string;
    name: string;
    rank: string;
    unit: string;
    status: SoldierStatus;
    deploymentHistory: any[];
    createdAt: string;
    missionAssignments?: MissionAssignment[];
    trainingRecords?: TrainingRecord[];
}

export type TrainingStatus = 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'FAILED';

export interface TrainingRecord {
    id: string;
    soldierId: string;
    trainingType: string;
    status: TrainingStatus;
    completionDate?: string;
    createdAt: string;
}

// Mission types
export type MissionStatus = 'PLANNING' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED';

export interface Mission {
    id: string;
    missionName: string;
    location: string;
    objectives: string;
    durationDays: number;
    status: MissionStatus;
    startDate: string;
    endDate?: string;
    createdById: string;
    createdAt: string;
    createdBy?: User;
    soldierAssignments?: MissionAssignment[];
    equipmentAllocations?: EquipmentAllocation[];
}

export interface MissionAssignment {
    id: string;
    missionId: string;
    soldierId: string;
    role: string;
    assignedAt: string;
    mission?: Mission;
    soldier?: Soldier;
}

export interface EquipmentAllocation {
    id: string;
    missionId: string;
    inventoryId: string;
    quantityAllocated: number;
    allocatedAt: string;
    mission?: Mission;
    inventory?: Inventory;
}

// Notification types
export type NotificationType = 'LOW_INVENTORY' | 'MISSION_REMINDER' | 'DEPLOYMENT_UPDATE' | 'TRAINING_UPDATE' | 'SYSTEM';

export interface Notification {
    id: string;
    userId: string;
    type: NotificationType;
    message: string;
    isRead: boolean;
    createdAt: string;
}

// Form types
export interface LoginFormData {
    email: string;
    password: string;
}

export interface RegisterFormData {
    email: string;
    password: string;
    fullName: string;
    role?: 'ADMIN' | 'COMMANDER' | 'OFFICER' | 'USER';
}

export interface InventoryFormData {
    itemName: string;
    category: InventoryCategory;
    quantity: number;
    minThreshold: number;
    location: string;
}

export interface SoldierFormData {
    name: string;
    rank: string;
    unit: string;
    status: SoldierStatus;
}

export interface MissionFormData {
    missionName: string;
    location: string;
    objectives: string;
    durationDays: number;
    startDate: string;
    status?: MissionStatus;
}
