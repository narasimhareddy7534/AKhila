import { useState } from 'react';
import { useInventory, useLowStockInventory } from '../hooks/useInventory';
import { useSoldiers } from '../hooks/useSoldiers';
import { useMissions } from '../hooks/useMissions';
import { Package, Users, Target, AlertTriangle, TrendingUp, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function Dashboard() {
    const { data: inventory = [] } = useInventory();
    const { data: lowStock = [] } = useLowStockInventory();
    const { data: soldiers = [] } = useSoldiers();
    const { data: missions = [] } = useMissions();

    // Calculate statistics
    const stats = {
        totalInventory: inventory.length,
        lowStockItems: lowStock.length,
        totalSoldiers: soldiers.length,
        activeSoldiers: soldiers.filter((s) => s.status === 'ACTIVE').length,
        deployedSoldiers: soldiers.filter((s) => s.status === 'DEPLOYED').length,
        totalMissions: missions.length,
        activeMissions: missions.filter((m) => m.status === 'ACTIVE').length,
    };

    // Inventory by category
    const inventoryByCategory = [
        { name: 'Weapons', value: inventory.filter((i) => i.category === 'WEAPONS').length },
        { name: 'Vehicles', value: inventory.filter((i) => i.category === 'VEHICLES').length },
        { name: 'Equipment', value: inventory.filter((i) => i.category === 'EQUIPMENT').length },
        { name: 'Medical', value: inventory.filter((i) => i.category === 'MEDICAL').length },
    ];

    // Soldier status distribution
    const soldierStatus = [
        { name: 'Active', value: stats.activeSoldiers },
        { name: 'Deployed', value: stats.deployedSoldiers },
        { name: 'Training', value: soldiers.filter((s) => s.status === 'TRAINING').length },
        { name: 'On Leave', value: soldiers.filter((s) => s.status === 'ON_LEAVE').length },
    ];

    const COLORS = ['#4A5D23', '#1E3A5F', '#D4AF37', '#10B981'];

    return (
        <div className="space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="card p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-400">Total Inventory</p>
                            <p className="text-3xl font-bold text-gray-50 mt-2">{stats.totalInventory}</p>
                        </div>
                        <div className="p-3 bg-primary/20 rounded-lg">
                            <Package className="w-8 h-8 text-primary" />
                        </div>
                    </div>
                    {stats.lowStockItems > 0 && (
                        <div className="mt-4 flex items-center gap-2 text-yellow-500">
                            <AlertTriangle className="w-4 h-4" />
                            <span className="text-sm">{stats.lowStockItems} items low stock</span>
                        </div>
                    )}
                </div>

                <div className="card p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-400">Total Soldiers</p>
                            <p className="text-3xl font-bold text-gray-50 mt-2">{stats.totalSoldiers}</p>
                        </div>
                        <div className="p-3 bg-secondary/20 rounded-lg">
                            <Users className="w-8 h-8 text-secondary" />
                        </div>
                    </div>
                    <div className="mt-4 text-sm text-gray-400">
                        <span className="text-green-400">{stats.activeSoldiers} Active</span>
                        {' • '}
                        <span className="text-blue-400">{stats.deployedSoldiers} Deployed</span>
                    </div>
                </div>

                <div className="card p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-400">Total Missions</p>
                            <p className="text-3xl font-bold text-gray-50 mt-2">{stats.totalMissions}</p>
                        </div>
                        <div className="p-3 bg-accent/20 rounded-lg">
                            <Target className="w-8 h-8 text-accent" />
                        </div>
                    </div>
                    <div className="mt-4 text-sm text-gray-400">
                        <span className="text-accent">{stats.activeMissions} Active</span>
                    </div>
                </div>

                <div className="card p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-400">System Status</p>
                            <p className="text-3xl font-bold text-green-400 mt-2">Operational</p>
                        </div>
                        <div className="p-3 bg-green-900/20 rounded-lg">
                            <Activity className="w-8 h-8 text-green-400" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Inventory by Category */}
                <div className="card p-6">
                    <h3 className="text-lg font-semibold mb-4">Inventory by Category</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={inventoryByCategory}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                            <XAxis dataKey="name" stroke="#9CA3AF" />
                            <YAxis stroke="#9CA3AF" />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1E293B', border: '1px solid #374151' }}
                                labelStyle={{ color: '#F3F4F6' }}
                            />
                            <Bar dataKey="value" fill="#4A5D23" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Soldier Status Distribution */}
                <div className="card p-6">
                    <h3 className="text-lg font-semibold mb-4">Soldier Status Distribution</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={soldierStatus}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                                outerRadius={100}
                                fill="#8884d8"
                                dataKey="value"
                            >
                                {soldierStatus.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1E293B', border: '1px solid #374151' }}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Low Stock Alerts */}
            {lowStock.length > 0 && (
                <div className="card p-6">
                    <div className="flex items-center gap-2 mb-4">
                        <AlertTriangle className="w-5 h-5 text-yellow-500" />
                        <h3 className="text-lg font-semibold">Low Stock Alerts</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>Item Name</th>
                                    <th>Category</th>
                                    <th>Current Stock</th>
                                    <th>Threshold</th>
                                    <th>Location</th>
                                </tr>
                            </thead>
                            <tbody>
                                {lowStock.slice(0, 5).map((item: any) => (
                                    <tr key={item.id}>
                                        <td className="font-medium">{item.itemName || item.item_name}</td>
                                        <td>
                                            <span className="badge badge-info">{item.category}</span>
                                        </td>
                                        <td className="text-yellow-400">{item.quantity}</td>
                                        <td>{item.minThreshold || item.min_threshold}</td>
                                        <td>{item.location}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Recent Missions */}
            <div className="card p-6">
                <h3 className="text-lg font-semibold mb-4">Recent Missions</h3>
                <div className="overflow-x-auto">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Mission Name</th>
                                <th>Location</th>
                                <th>Status</th>
                                <th>Start Date</th>
                                <th>Duration</th>
                            </tr>
                        </thead>
                        <tbody>
                            {missions.slice(0, 5).map((mission) => (
                                <tr key={mission.id}>
                                    <td className="font-medium">{mission.missionName}</td>
                                    <td>{mission.location}</td>
                                    <td>
                                        <span
                                            className={`badge ${mission.status === 'ACTIVE'
                                                    ? 'badge-success'
                                                    : mission.status === 'PLANNING'
                                                        ? 'badge-warning'
                                                        : 'badge-info'
                                                }`}
                                        >
                                            {mission.status}
                                        </span>
                                    </td>
                                    <td>{new Date(mission.startDate).toLocaleDateString()}</td>
                                    <td>{mission.durationDays} days</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
