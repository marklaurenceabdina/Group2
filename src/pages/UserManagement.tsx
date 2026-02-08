import { useEffect, useState } from 'react';
import userService, { User } from '@/lib/services/userService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function UserManagement() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [newUserName, setNewUserName] = useState('');
    const [newUserEmail, setNewUserEmail] = useState('');

    // GET - Fetch all users
    const fetchUsers = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await userService.getAllUsers();
            setUsers(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to fetch users');
        } finally {
            setLoading(false);
        }
    };

    // POST - Create new user
    const handleCreateUser = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newUserName || !newUserEmail) {
            setError('Please fill in all fields');
            return;
        }

        try {
            const newUser = await userService.createUser({
                name: newUserName,
                email: newUserEmail,
                password: 'password123', // Replace with proper form input
            });
            setUsers([...users, newUser]);
            setNewUserName('');
            setNewUserEmail('');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to create user');
        }
    };

    // DELETE - Delete user
    const handleDeleteUser = async (id: number) => {
        try {
            await userService.deleteUser(id);
            setUsers(users.filter(user => user.id !== id));
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to delete user');
        }
    };

    // PUT - Update user
    const handleUpdateUser = async (id: number, name: string) => {
        try {
            const updatedUser = await userService.updateUser(id, { name });
            setUsers(users.map(user => user.id === id ? updatedUser : user));
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to update user');
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4">User Management</h1>

            {error && (
                <div className="bg-red-100 text-red-700 p-3 rounded mb-4">
                    {error}
                </div>
            )}

            {/* Create User Form */}
            <form onSubmit={handleCreateUser} className="mb-6 p-4 bg-gray-100 rounded">
                <h2 className="text-lg font-semibold mb-3">Add New User</h2>
                <div className="flex gap-2 mb-3">
                    <Input
                        placeholder="User Name"
                        value={newUserName}
                        onChange={(e) => setNewUserName(e.target.value)}
                    />
                    <Input
                        placeholder="User Email"
                        value={newUserEmail}
                        onChange={(e) => setNewUserEmail(e.target.value)}
                        type="email"
                    />
                    <Button type="submit">Create User</Button>
                </div>
            </form>

            {/* Users List */}
            <div>
                <h2 className="text-lg font-semibold mb-3">Users List</h2>
                {loading ? (
                    <p>Loading users...</p>
                ) : users.length === 0 ? (
                    <p>No users found</p>
                ) : (
                    <table className="w-full border-collapse border">
                        <thead>
                            <tr className="bg-gray-200">
                                <th className="border p-2">ID</th>
                                <th className="border p-2">Name</th>
                                <th className="border p-2">Email</th>
                                <th className="border p-2">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user) => (
                                <tr key={user.id} className="border">
                                    <td className="border p-2">{user.id}</td>
                                    <td className="border p-2">{user.name}</td>
                                    <td className="border p-2">{user.email}</td>
                                    <td className="border p-2 space-x-2">
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            onClick={() => handleUpdateUser(user.id, user.name + ' (Updated)')}
                                        >
                                            Edit
                                        </Button>
                                        <Button
                                            size="sm"
                                            variant="destructive"
                                            onClick={() => handleDeleteUser(user.id)}
                                        >
                                            Delete
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}
