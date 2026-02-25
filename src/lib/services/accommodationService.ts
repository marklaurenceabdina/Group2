import apiClient from '@/lib/apiClient';

export interface Accommodation {
    id: number;
    name: string;
    description?: string;
    type: 'standard' | 'deluxe' | 'suite' | 'villa';
    capacity: number;
    price_per_night: number;
    available: boolean;
    image_url?: string;
    amenities?: string[];
    created_at?: string;
    updated_at?: string;
}

export interface CreateAccommodationData {
    name: string;
    description?: string;
    type: 'standard' | 'deluxe' | 'suite' | 'villa';
    capacity: number;
    price_per_night: number;
    available?: boolean;
    image_url?: string;
    amenities?: string[];
}

export interface UpdateAccommodationData {
    name?: string;
    description?: string;
    type?: 'standard' | 'deluxe' | 'suite' | 'villa';
    capacity?: number;
    price_per_night?: number;
    available?: boolean;
    image_url?: string;
    amenities?: string[];
}

const accommodationService = {
    // GET - Fetch all accommodations
    getAllAccommodations: async (): Promise<Accommodation[]> => {
        try {
            const response = await apiClient.get('/accommodations');
            return response.data.data;
        } catch (error) {
            throw error;
        }
    },

    // GET - Fetch single accommodation by ID
    getAccommodationById: async (id: number): Promise<Accommodation> => {
        try {
            const response = await apiClient.get(`/accommodations/${id}`);
            return response.data.data;
        } catch (error) {
            throw error;
        }
    },

    // POST - Create new accommodation
    createAccommodation: async (
        data: CreateAccommodationData
    ): Promise<Accommodation> => {
        try {
            const response = await apiClient.post('/accommodations', data);
            return response.data.data;
        } catch (error) {
            throw error;
        }
    },

    // PUT - Update accommodation
    updateAccommodation: async (
        id: number,
        data: UpdateAccommodationData
    ): Promise<Accommodation> => {
        try {
            const response = await apiClient.put(`/accommodations/${id}`, data);
            return response.data.data;
        } catch (error) {
            throw error;
        }
    },

    // DELETE - Delete accommodation
    deleteAccommodation: async (id: number): Promise<void> => {
        try {
            await apiClient.delete(`/accommodations/${id}`);
        } catch (error) {
            throw error;
        }
    },

    // POST - Get available accommodations for dates
    getAvailableForDates: async (
        checkInDate: string,
        checkOutDate: string
    ): Promise<Accommodation[]> => {
        try {
            const response = await apiClient.post('/accommodations/available', {
                check_in_date: checkInDate,
                check_out_date: checkOutDate,
            });
            return response.data.data;
        } catch (error) {
            throw error;
        }
    },
};

export default accommodationService;
