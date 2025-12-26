import { useState } from 'react';
import { Plus, Search, Edit, Trash2 } from 'lucide-react';
import { useInventory, useCreateInventory, useUpdateInventory, useDeleteInventory } from '../hooks/useInventory';
import type { Inventory, InventoryFormData } from '../types';

export default function InventoryPage() {
    const { data: inventory = [], isLoading } = useInventory();
    const createMutation = useCreateInventory();
    const updateMutation = useUpdateInventory();
    const deleteMutation = useDeleteInventory();

    const [search, setSearch] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [editingItem, setEditingItem] = useState<Inventory | null>(null);
    const [formData, setFormData] = useState<InventoryFormData>({
        itemName: '',
        category: 'EQUIPMENT',
        quantity: 0,
        minThreshold: 0,
        location: '',
    });

    const filteredInventory = inventory.filter((item) => {
        const matchesSearch = item.itemName.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = !categoryFilter || item.category === categoryFilter;
        return matchesSearch && matchesCategory;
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
            console.error('Failed to save inventory:', error);
        }
    };

    const handleEdit = (item: Inventory) => {
        setEditingItem(item);
        setFormData({
            itemName: item.itemName,
            category: item.category,
            quantity: item.quantity,
            minThreshold: item.minThreshold,
            location: item.location,
        });
        setShowForm(true);
    };

    const handleDelete = async (id: string) => {
        if (confirm('Are you sure you want to delete this item?')) {
            await deleteMutation.mutateAsync(id);
        }
    };

    const resetForm = () => {
        setShowForm(false);
        setEditingItem(null);
        setFormData({
            itemName: '',
            category: 'EQUIPMENT',
            quantity: 0,
            minThreshold: 0,
            location: '',
        });
    };

    if (isLoading) return <div>Loading...</div>;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex-1 max-w-md">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search inventory..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="input pl-10"
                        />
                    </div>
                </div>

                <div className="flex gap-3">
                    <select
                        value={categoryFilter}
                        onChange={(e) => setCategoryFilter(e.target.value)}
                        className="input w-40"
                    >
                        <option value="">All Categories</option>
                        <option value="WEAPONS">Weapons</option>
                        <option value="VEHICLES">Vehicles</option>
                        <option value="EQUIPMENT">Equipment</option>
                        <option value="MEDICAL">Medical</option>
                    </select>

                    <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2">
                        <Plus className="w-5 h-5" />
                        Add Item
                    </button>
                </div>
            </div>

            {/* Form Modal */}
            {showForm && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="card p-6 w-full max-w-md">
                        <h3 className="text-xl font-bold mb-4">{editingItem ? 'Edit' : 'Add'} Inventory Item</h3>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="label">Item Name</label>
                                <input
                                    type="text"
                                    value={formData.itemName}
                                    onChange={(e) => setFormData({ ...formData, itemName: e.target.value })}
                                    className="input"
                                    required
                                />
                            </div>

                            <div>
                                <label className="label">Category</label>
                                <select
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                                    className="input"
                                    required
                                >
                                    <option value="WEAPONS">Weapons</option>
                                    <option value="VEHICLES">Vehicles</option>
                                    <option value="EQUIPMENT">Equipment</option>
                                    <option value="MEDICAL">Medical</option>
                                </select>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="label">Quantity</label>
                                    <input
                                        type="number"
                                        value={formData.quantity}
                                        onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) })}
                                        className="input"
                                        required
                                        min="0"
                                    />
                                </div>

                                <div>
                                    <label className="label">Min Threshold</label>
                                    <input
                                        type="number"
                                        value={formData.minThreshold}
                                        onChange={(e) => setFormData({ ...formData, minThreshold: parseInt(e.target.value) })}
                                        className="input"
                                        required
                                        min="0"
                                    />
                                </div>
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

            {/* Inventory Table */}
            <div className="card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Item Name</th>
                                <th>Category</th>
                                <th>Quantity</th>
                                <th>Threshold</th>
                                <th>Location</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredInventory.map((item) => (
                                <tr key={item.id}>
                                    <td className="font-medium">{item.itemName}</td>
                                    <td>
                                        <span className="badge badge-info">{item.category}</span>
                                    </td>
                                    <td>{item.quantity}</td>
                                    <td>{item.minThreshold}</td>
                                    <td>{item.location}</td>
                                    <td>
                                        {item.quantity <= item.minThreshold ? (
                                            <span className="badge badge-warning">Low Stock</span>
                                        ) : (
                                            <span className="badge badge-success">In Stock</span>
                                        )}
                                    </td>
                                    <td>
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleEdit(item)}
                                                className="p-2 text-blue-400 hover:bg-background-hover rounded"
                                            >
                                                <Edit className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(item.id)}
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
