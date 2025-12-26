import { useState } from 'react';
import { Plus, Search, Edit, Trash2 } from 'lucide-react';
import { useMissions, useCreateMission, useUpdateMission, useDeleteMission } from '../hooks/useMissions';
import type { Mission, MissionFormData } from '../types';

export default function MissionsPage() {
    const { data: missions = [], isLoading } = useMissions();
    const createMutation = useCreateMission();
    const updateMutation = useUpdateMission();
    const deleteMutation = useDeleteMission();

    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [editingItem, setEditingItem] = useState<Mission | null>(null);
    const [formData, setFormData] = useState<MissionFormData>({
        missionName: '',
        location: '',
        objectives: '',
        durationDays: 1,
        startDate: new Date().toISOString().split('T')[0],
        status: 'PLANNING',
    });

    const filteredMissions = missions.filter((mission) => {
        const matchesSearch = mission.missionName.toLowerCase().includes(search.toLowerCase());
        const matchesStatus = !statusFilter || mission.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const submitData = {
                ...formData,
                startDate: new Date(formData.startDate).toISOString(),
            };

            if (editingItem) {
                await updateMutation.mutateAsync({ id: editingItem.id, data: submitData });
            } else {
                await createMutation.mutateAsync(submitData);
            }
            resetForm();
        } catch (error) {
            console.error('Failed to save mission:', error);
        }
    };

    const handleEdit = (mission: Mission) => {
        setEditingItem(mission);
        setFormData({
            missionName: mission.missionName,
            location: mission.location,
            objectives: mission.objectives,
            durationDays: mission.durationDays,
            startDate: new Date(mission.startDate).toISOString().split('T')[0],
            status: mission.status,
        });
        setShowForm(true);
    };

    const handleDelete = async (id: string) => {
        if (confirm('Are you sure you want to delete this mission?')) {
            await deleteMutation.mutateAsync(id);
        }
    };

    const resetForm = () => {
        setShowForm(false);
        setEditingItem(null);
        setFormData({
            missionName: '',
            location: '',
            objectives: '',
            durationDays: 1,
            startDate: new Date().toISOString().split('T')[0],
            status: 'PLANNING',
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
                            placeholder="Search missions..."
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
                        <option value="PLANNING">Planning</option>
                        <option value="ACTIVE">Active</option>
                        <option value="COMPLETED">Completed</option>
                        <option value="CANCELLED">Cancelled</option>
                    </select>

                    <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2">
                        <Plus className="w-5 h-5" />
                        Create Mission
                    </button>
                </div>
            </div>

            {showForm && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="card p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <h3 className="text-xl font-bold mb-4">{editingItem ? 'Edit' : 'Create'} Mission</h3>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="label">Mission Name</label>
                                <input
                                    type="text"
                                    value={formData.missionName}
                                    onChange={(e) => setFormData({ ...formData, missionName: e.target.value })}
                                    className="input"
                                    required
                                />
                            </div>

                            <div>
                                <label className="label">Location</label>
                                <input
                                    type="text"
                                    value={formData.location}
                                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                    className="input"
                                    required
                                />
                            </div>

                            <div>
                                <label className="label">Objectives</label>
                                <textarea
                                    value={formData.objectives}
                                    onChange={(e) => setFormData({ ...formData, objectives: e.target.value })}
                                    className="input min-h-[100px]"
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="label">Start Date</label>
                                    <input
                                        type="date"
                                        value={formData.startDate}
                                        onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                                        className="input"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="label">Duration (Days)</label>
                                    <input
                                        type="number"
                                        value={formData.durationDays}
                                        onChange={(e) => setFormData({ ...formData, durationDays: parseInt(e.target.value) })}
                                        className="input"
                                        required
                                        min="1"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="label">Status</label>
                                <select
                                    value={formData.status}
                                    onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                                    className="input"
                                    required
                                >
                                    <option value="PLANNING">Planning</option>
                                    <option value="ACTIVE">Active</option>
                                    <option value="COMPLETED">Completed</option>
                                    <option value="CANCELLED">Cancelled</option>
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
                                <th>Mission Name</th>
                                <th>Location</th>
                                <th>Status</th>
                                <th>Start Date</th>
                                <th>Duration</th>
                                <th>Personnel</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredMissions.map((mission) => (
                                <tr key={mission.id}>
                                    <td className="font-medium">{mission.missionName}</td>
                                    <td>{mission.location}</td>
                                    <td>
                                        <span
                                            className={`badge ${mission.status === 'ACTIVE'
                                                    ? 'badge-success'
                                                    : mission.status === 'PLANNING'
                                                        ? 'badge-warning'
                                                        : mission.status === 'COMPLETED'
                                                            ? 'badge-info'
                                                            : 'badge-danger'
                                                }`}
                                        >
                                            {mission.status}
                                        </span>
                                    </td>
                                    <td>{new Date(mission.startDate).toLocaleDateString()}</td>
                                    <td>{mission.durationDays} days</td>
                                    <td>{mission.soldierAssignments?.length || 0}</td>
                                    <td>
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleEdit(mission)}
                                                className="p-2 text-blue-400 hover:bg-background-hover rounded"
                                            >
                                                <Edit className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(mission.id)}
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
