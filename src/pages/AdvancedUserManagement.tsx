import { useEffect, useState } from 'react';
import userService, { User } from '@/lib/services/userService';
import useApi from '@/hooks/useApi';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2, AlertCircle, CheckCircle } from 'lucide-react';

export default function AdvancedUserManagement() {
    // API calls with hook
    const {
        data: users,
        loading: fetchLoading,
        error: fetchError,
        execute: fetchUsers,
        setData: setUsers,
    } = useApi(userService.getAllUsers);

    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [createLoading, setCreateLoading] = useState(false);
    const [createError, setCreateError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    const [editingId, setEditingId] = useState<number | null>(null);

    // Fetch users on mount
    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    // Create user
    const handleCreateUser = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name || !formData.email || !formData.password) {
            setCreateError('All fields are required');
            return;
        }

        setCreateLoading(true);
        setCreateError(null);
        setSuccessMessage(null);

        try {
            const newUser = await userService.createUser(formData);
            setUsers([...(users || []), newUser]);
            setFormData({ name: '', email: '', password: '' });
            setSuccessMessage('User created successfully');
            setTimeout(() => setSuccessMessage(null), 3000);
        } catch (err: any) {
            const message = err.response?.data?.message || 'Failed to create user';
            setCreateError(message);
        } finally {
            setCreateLoading(false);
        }
    };

    // Delete user
    const handleDeleteUser = async (id: number, name: string) => {
        if (confirm(`Are you sure you want to delete ${name}?`)) {
            try {
                await userService.deleteUser(id);
                setUsers((users || []).filter(u => u.id !== id));
                setSuccessMessage(`${name} deleted successfully`);
                setTimeout(() => setSuccessMessage(null), 3000);
            } catch (err: any) {
                setCreateError(err.response?.data?.message || 'Failed to delete user');
            }
        }
    };

    // Update user
    const handleUpdateUser = async (id: number) => {
        if (!formData.name) {
            setCreateError('Name is required');
            return;
        }

        setCreateLoading(true);
        setCreateError(null);

        try {
            const updated = await userService.updateUser(id, { name: formData.name });
            setUsers((users || []).map(u => (u.id === id ? updated : u)));
            setEditingId(null);
            setFormData({ name: '', email: '', password: '' });
            setSuccessMessage('User updated successfully');
            setTimeout(() => setSuccessMessage(null), 3000);
        } catch (err: any) {
            setCreateError(err.response?.data?.message || 'Failed to update user');
        } finally {
            setCreateLoading(false);
        }
    };

    return (
        <div className="container mx-auto p-6 max-w-4xl">
            <h1 className="text-3xl font-bold mb-6">User Management Dashboard</h1>

            {/* Notifications */}
            {successMessage && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4 flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="text-sm font-medium text-green-900">{successMessage}</p>
                    </div>
                </div>
            )}

            {fetchError && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4 flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="text-sm font-medium text-red-900">{fetchError}</p>
                    </div>
                </div>
            )}

            {createError && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4 flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="text-sm font-medium text-red-900">{createError}</p>
                    </div>
                </div>
            )}

            {/* Form Section */}
            <div className="bg-white rounded-lg shadow p-6 mb-6">
                <h2 className="text-xl font-semibold mb-4">
                    {editingId ? 'Edit User' : 'Add New User'}
                </h2>
                <form onSubmit={(e) => {
                    if (editingId) {
                        handleUpdateUser(editingId);
                    } else {
                        handleCreateUser(e);
                    }
                }} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Input
                            placeholder="Name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                        {!editingId && (
                            <Input
                                placeholder="Email"
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        )}
                        {!editingId && (
                            <Input
                                placeholder="Password"
                                type="password"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            />
                        )}
                    </div>
                    <div className="flex gap-2">
                        <Button disabled={createLoading} type="submit">
                            {createLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                            {editingId ? 'Update User' : 'Create User'}
                        </Button>
                        {editingId && (
                            <Button
                                variant="outline"
                                onClick={() => {
                                    setEditingId(null);
                                    setFormData({ name: '', email: '', password: '' });
                                }}
                            >
                                Cancel
                            </Button>
                        )}
                    </div>
                </form>
            </div>

            {/* Users Table */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="p-6 border-b">
                    <h2 className="text-xl font-semibold">
                        Users List{' '}
                        {users && <span className="text-gray-500">({users.length})</span>}
                    </h2>
                </div>

                {fetchLoading ? (
                    <div className="p-6 text-center">
                        <Loader2 className="w-8 h-8 animate-spin mx-auto text-gray-400" />
                        <p className="text-gray-500 mt-2">Loading users...</p>
                    </div>
                ) : !users || users.length === 0 ? (
                    <div className="p-6 text-center text-gray-500">
                        No users found. Create your first user above.
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">ID</th>
                                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Name</th>
                                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Email</th>
                                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Created</th>
                                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {users.map((user) => (
                                    <tr key={user.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 text-sm text-gray-900">{user.id}</td>
                                        <td className="px-6 py-4 text-sm text-gray-900">{user.name}</td>
                                        <td className="px-6 py-4 text-sm text-gray-500">{user.email}</td>
                                        <td className="px-6 py-4 text-sm text-gray-500">
                                            {user.created_at ? new Date(user.created_at).toLocaleDateString() : '-'}
                                        </td>
                                        <td className="px-6 py-4 text-sm space-x-2">
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                onClick={() => {
                                                    setEditingId(user.id);
                                                    setFormData({ name: user.name, email: user.email, password: '' });
                                                }}
                                            >
                                                Edit
                                            </Button>
                                            <Button
                                                size="sm"
                                                variant="destructive"
                                                onClick={() => handleDeleteUser(user.id, user.name)}
                                            >
                                                Delete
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
