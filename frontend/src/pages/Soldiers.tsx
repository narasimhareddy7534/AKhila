import { useState } from 'react';
import { Plus, Search, Edit, Trash2 } from 'lucide-react';
import { useSoldiers, useCreateSoldier, useUpdateSoldier, useDeleteSoldier } from '../hooks/useSoldiers';
import type { Soldier, SoldierFormData } from '../types';

export default function SoldiersPage() {
    const { data: soldiers = [], isLoading } = useSoldiers();
    const createMutation = useCreateSoldier();
    const updateMutation = useUpdateSoldier();
    const deleteMutation = useDeleteSoldier();

    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [editingItem, setEditingItem] = useState<Soldier | null>(null);
    const [formData, setFormData] = useState<SoldierFormData>({
        name: '',
        rank: '',
        unit: '',
        status: 'ACTIVE',
    });

    const filteredSoldiers = soldiers.filter((soldier) => {
        const matchesSearch = soldier.name.toLowerCase().includes(search.toLowerCase());
        const matchesStatus = !statusFilter || soldier.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (editingItem) {
                await updateMutation.mutateAsync({ id: editingItem.id, data: formData });
            } else {
                await createMutation.mutateAsync(formData);
            }
            resetForm();
        } catch (error) {
            console.error('Failed to save soldier:', error);
        }
    };

    const handleEdit = (soldier: Soldier) => {
        setEditingItem(soldier);
        setFormData({
            name: soldier.name,
            rank: soldier.rank,
            unit: soldier.unit,
            status: soldier.status,
        });
        setShowForm(true);
    };

    const handleDelete = async (id: string) => {
        if (confirm('Are you sure you want to delete this soldier?')) {
            await deleteMutation.mutateAsync(id);
        }
    };

    const resetForm = () => {
        setShowForm(false);
        setEditingItem(null);
        setFormData({
            name: '',
            rank: '',
            unit: '',
            status: 'ACTIVE',
        });
    };

    if (isLoading) return <div>Loading...</div>;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex-1 max-w-md">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search soldiers..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="input pl-10"
                        />
                    </div>
                </div>

                <div className="flex gap-3">
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="input w-40"
                    >
                        <option value="">All Status</option>
                        <option value="ACTIVE">Active</option>
                        <option value="DEPLOYED">Deployed</option>
                        <option value="ON_LEAVE">On Leave</option>
                        <option value="TRAINING">Training</option>
                        <option value="INACTIVE">Inactive</option>
                    </select>

                    <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2">
                        <Plus className="w-5 h-5" />
                        Add Soldier
                    </button>
                </div>
            </div>

            {showForm && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="card p-6 w-full max-w-md">
                        <h3 className="text-xl font-bold mb-4">{editingItem ? 'Edit' : 'Add'} Soldier</h3>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="label">Name</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="input"
                                    required
                                />
                            </div>

                            <div>
                                <label className="label">Rank</label>
                                <input
                                    type="text"
                                    value={formData.rank}
                                    onChange={(e) => setFormData({ ...formData, rank: e.target.value })}
                                    className="input"
                                    required
                                />
                            </div>

                            <div>
                                <label className="label">Unit</label>
                                <input
                                    type="text"
                                    value={formData.unit}
                                    onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                                    className="input"
                                    required
                                />
                            </div>

                            <div>
                                <label className="label">Status</label>
                                <select
                                    value={formData.status}
                                    onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                                    className="input"
                                    required
                                >
                                    <option value="ACTIVE">Active</option>
                                    <option value="DEPLOYED">Deployed</option>
                                    <option value="ON_LEAVE">On Leave</option>
                                    <option value="TRAINING">Training</option>
                                    <option value="INACTIVE">Inactive</option>
                                </select>
                            </div>

                            <div className="flex gap-3">
                                <button type="submit" className="btn-primary flex-1">
                                    {editingItem ? 'Update' : 'Create'}
                                </button>
                                <button type="button" onClick={resetForm} className="btn-ghost flex-1">
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div className="card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Rank</th>
                                <th>Unit</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredSoldiers.map((soldier) => (
                                <tr key={soldier.id}>
                                    <td className="font-medium">{soldier.name}</td>
                                    <td>{soldier.rank}</td>
                                    <td>{soldier.unit}</td>
                                    <td>
                                        <span
                                            className={`badge ${soldier.status === 'ACTIVE'
                                                    ? 'badge-success'
                                                    : soldier.status === 'DEPLOYED'
                                                        ? 'badge-info'
                                                        : soldier.status === 'TRAINING'
                                                            ? 'badge-warning'
                                                            : 'badge-danger'
                                                }`}
                                        >
                                            {soldier.status}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleEdit(soldier)}
                                                className="p-2 text-blue-400 hover:bg-background-hover rounded"
                                            >
                                                <Edit className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(soldier.id)}
                                                className="p-2 text-red-400 hover:bg-background-hover rounded"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
