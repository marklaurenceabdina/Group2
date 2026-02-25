import { useEffect, useState } from 'react';
import accommodationService, { Accommodation } from '@/lib/services/accommodationService';
import useApi from '@/hooks/useApi';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2, AlertCircle, CheckCircle, Trash2, Edit2 } from 'lucide-react';

export default function AccommodationManagement() {
    const {
        data: accommodations,
        loading: fetchLoading,
        error: fetchError,
        execute: fetchAccommodations,
        setData: setAccommodations,
    } = useApi(accommodationService.getAllAccommodations);

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        type: 'standard' as 'standard' | 'deluxe' | 'suite' | 'villa',
        capacity: 1,
        price_per_night: 0,
        available: true,
        image_url: '',
    });

    const [editingId, setEditingId] = useState<number | null>(null);
    const [createLoading, setCreateLoading] = useState(false);
    const [createError, setCreateError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    useEffect(() => {
        fetchAccommodations();
    }, [fetchAccommodations]);

    const handleCreateOrUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name || !formData.price_per_night) {
            setCreateError('Name and price are required');
            return;
        }

        setCreateLoading(true);
        setCreateError(null);
        setSuccessMessage(null);

        try {
            if (editingId) {
                const updated = await accommodationService.updateAccommodation(editingId, formData);
                setAccommodations((accommodations || []).map(a => (a.id === editingId ? updated : a)));
                setSuccessMessage('Accommodation updated successfully');
            } else {
                const newAccommodation = await accommodationService.createAccommodation(formData);
                setAccommodations([...(accommodations || []), newAccommodation]);
                setSuccessMessage('Accommodation created successfully');
            }
            setFormData({
                name: '',
                description: '',
                type: 'standard',
                capacity: 1,
                price_per_night: 0,
                available: true,
                image_url: '',
            });
            setEditingId(null);
        } catch (err: any) {
            const message = err.response?.data?.message || 'Failed to save accommodation';
            setCreateError(message);
        } finally {
            setCreateLoading(false);
            setTimeout(() => setSuccessMessage(null), 3000);
        }
    };

    const handleDelete = async (id: number, name: string) => {
        if (confirm(`Are you sure you want to delete ${name}?`)) {
            try {
                await accommodationService.deleteAccommodation(id);
                setAccommodations((accommodations || []).filter(a => a.id !== id));
                setSuccessMessage(`${name} deleted successfully`);
                setTimeout(() => setSuccessMessage(null), 3000);
            } catch (err: any) {
                setCreateError(err.response?.data?.message || 'Failed to delete accommodation');
            }
        }
    };

    const handleEdit = (accommodation: Accommodation) => {
        setEditingId(accommodation.id);
        setFormData({
            name: accommodation.name,
            description: accommodation.description || '',
            type: accommodation.type,
            capacity: accommodation.capacity,
            price_per_night: accommodation.price_per_night,
            available: accommodation.available,
            image_url: accommodation.image_url || '',
        });
    };

    return (
        <div className="container mx-auto p-6 max-w-6xl">
            <h1 className="text-3xl font-bold mb-6">Accommodation Management</h1>

            {/* Notifications */}
            {successMessage && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4 flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm font-medium text-green-900">{successMessage}</p>
                </div>
            )}

            {fetchError && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4 flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm font-medium text-red-900">{fetchError}</p>
                </div>
            )}

            {createError && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4 flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm font-medium text-red-900">{createError}</p>
                </div>
            )}

            {/* Form */}
            <div className="bg-white rounded-lg shadow p-6 mb-6">
                <h2 className="text-xl font-semibold mb-4">
                    {editingId ? 'Edit Accommodation' : 'Add New Accommodation'}
                </h2>
                <form onSubmit={handleCreateOrUpdate} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                            placeholder="Name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                        <Input
                            placeholder="Price per Night"
                            type="number"
                            step="0.01"
                            value={formData.price_per_night}
                            onChange={(e) => setFormData({ ...formData, price_per_night: parseFloat(e.target.value) })}
                        />
                        <Input
                            placeholder="Description"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        />
                        <select
                            className="border rounded px-3 py-2"
                            value={formData.type}
                            onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                        >
                            <option value="standard">Standard</option>
                            <option value="deluxe">Deluxe</option>
                            <option value="suite">Suite</option>
                            <option value="villa">Villa</option>
                        </select>
                        <Input
                            placeholder="Capacity"
                            type="number"
                            value={formData.capacity}
                            onChange={(e) => setFormData({ ...formData, capacity: parseInt(e.target.value) })}
                        />
                        <Input
                            placeholder="Image URL"
                            value={formData.image_url}
                            onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                        />
                    </div>

                    <label className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            checked={formData.available}
                            onChange={(e) => setFormData({ ...formData, available: e.target.checked })}
                            className="rounded"
                        />
                        <span>Available</span>
                    </label>

                    <div className="flex gap-2">
                        <Button disabled={createLoading} type="submit">
                            {createLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                            {editingId ? 'Update' : 'Create'} Accommodation
                        </Button>
                        {editingId && (
                            <Button
                                variant="outline"
                                onClick={() => {
                                    setEditingId(null);
                                    setFormData({
                                        name: '',
                                        description: '',
                                        type: 'standard',
                                        capacity: 1,
                                        price_per_night: 0,
                                        available: true,
                                        image_url: '',
                                    });
                                }}
                            >
                                Cancel
                            </Button>
                        )}
                    </div>
                </form>
            </div>

            {/* List */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="p-6 border-b">
                    <h2 className="text-xl font-semibold">
                        Accommodations{' '}
                        {accommodations && <span className="text-gray-500">({accommodations.length})</span>}
                    </h2>
                </div>

                {fetchLoading ? (
                    <div className="p-6 text-center">
                        <Loader2 className="w-8 h-8 animate-spin mx-auto text-gray-400" />
                        <p className="text-gray-500 mt-2">Loading accommodations...</p>
                    </div>
                ) : !accommodations || accommodations.length === 0 ? (
                    <div className="p-6 text-center text-gray-500">No accommodations found.</div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Name</th>
                                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Type</th>
                                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                                        Price/Night
                                    </th>
                                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Capacity</th>
                                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Status</th>
                                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {accommodations.map((accommodation) => (
                                    <tr key={accommodation.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 text-sm text-gray-900">{accommodation.name}</td>
                                        <td className="px-6 py-4 text-sm text-gray-500 capitalize">{accommodation.type}</td>
                                        <td className="px-6 py-4 text-sm text-gray-900">${accommodation.price_per_night}</td>
                                        <td className="px-6 py-4 text-sm text-gray-500">{accommodation.capacity} guests</td>
                                        <td className="px-6 py-4 text-sm">
                                            <span
                                                className={`px-3 py-1 rounded-full text-xs font-medium ${accommodation.available
                                                    ? 'bg-green-100 text-green-800'
                                                    : 'bg-gray-100 text-gray-800'
                                                    }`}
                                            >
                                                {accommodation.available ? 'Available' : 'Unavailable'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm space-x-2">
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                onClick={() => handleEdit(accommodation)}
                                            >
                                                <Edit2 className="w-4 h-4" />
                                            </Button>
                                            <Button
                                                size="sm"
                                                variant="destructive"
                                                onClick={() => handleDelete(accommodation.id, accommodation.name)}
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
