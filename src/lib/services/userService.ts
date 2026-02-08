import apiClient from '@/lib/apiClient';

export interface User {
    id: number;
    name: string;
    email: string;
    created_at?: string;
    updated_at?: string;
}

export interface CreateUserData {
    name: string;
    email: string;
    password: string;
}

export interface UpdateUserData {
    name?: string;
    email?: string;
    password?: string;
}

const userService = {
    // GET - Fetch all users
    getAllUsers: async (): Promise<User[]> => {
        try {
            const response = await apiClient.get('/users');
            return response.data.data;
        } catch (error) {
            throw error;
        }
    },

    // GET - Fetch single user by ID
    getUserById: async (id: number): Promise<User> => {
        try {
            const response = await apiClient.get(`/users/${id}`);
            return response.data.data;
        } catch (error) {
            throw error;
        }
    },

    // POST - Create new user
    createUser: async (userData: CreateUserData): Promise<User> => {
        try {
            const response = await apiClient.post('/users', userData);
            return response.data.data;
        } catch (error) {
            throw error;
        }
    },

    // PUT - Update user
    updateUser: async (id: number, userData: UpdateUserData): Promise<User> => {
        try {
            const response = await apiClient.put(`/users/${id}`, userData);
            return response.data.data;
        } catch (error) {
            throw error;
        }
    },

    // DELETE - Delete user
    deleteUser: async (id: number): Promise<void> => {
        try {
            await apiClient.delete(`/users/${id}`);
        } catch (error) {
            throw error;
        }
    },

    // GET - Search users
    searchUsers: async (query: string): Promise<User[]> => {
        try {
            const response = await apiClient.get('/users/search', {
                params: { q: query },
            });
            return response.data.data;
        } catch (error) {
            throw error;
        }
    },
};

export default userService;
