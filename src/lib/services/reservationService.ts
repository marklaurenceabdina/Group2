import apiClient from '@/lib/apiClient';

export interface Reservation {
    id: number;
    customer_id: number;
    accommodation_id: number;
    check_in_date: string;
    check_out_date: string;
    number_of_nights: number;
    total_price: number;
    status: 'pending' | 'confirmed' | 'checked_in' | 'completed' | 'cancelled';
    special_requests?: string;
    customer?: {
        id: number;
        name: string;
        email: string;
    };
    accommodation?: {
        id: number;
        name: string;
        price_per_night: number;
    };
    created_at?: string;
    updated_at?: string;
}

export interface CreateReservationData {
    customer_id: number;
    accommodation_id: number;
    check_in_date: string;
    check_out_date: string;
    special_requests?: string;
}

export interface UpdateReservationData {
    check_in_date?: string;
    check_out_date?: string;
    special_requests?: string;
    status?: 'pending' | 'confirmed' | 'checked_in' | 'completed' | 'cancelled';
}

const reservationService = {
    // GET - Fetch all reservations (current user or all if admin)
    getAllReservations: async (): Promise<Reservation[]> => {
        try {
            const response = await apiClient.get('/reservations');
            return response.data.data;
        } catch (error) {
            throw error;
        }
    },

    // GET - Fetch single reservation by ID
    getReservationById: async (id: number): Promise<Reservation> => {
        try {
            const response = await apiClient.get(`/reservations/${id}`);
            return response.data.data;
        } catch (error) {
            throw error;
        }
    },

    // POST - Create new reservation
    createReservation: async (
        data: CreateReservationData
    ): Promise<Reservation> => {
        try {
            const response = await apiClient.post('/reservations', data);
            return response.data.data;
        } catch (error) {
            throw error;
        }
    },

    // PUT - Update reservation
    updateReservation: async (
        id: number,
        data: UpdateReservationData
    ): Promise<Reservation> => {
        try {
            const response = await apiClient.put(`/reservations/${id}`, data);
            return response.data.data;
        } catch (error) {
            throw error;
        }
    },

    // DELETE - Delete/cancel reservation
    deleteReservation: async (id: number): Promise<void> => {
        try {
            await apiClient.delete(`/reservations/${id}`);
        } catch (error) {
            throw error;
        }
    },

    // POST - Check in a reservation
    checkIn: async (id: number): Promise<Reservation> => {
        try {
            const response = await apiClient.post(`/reservations/${id}/check-in`);
            return response.data.data;
        } catch (error) {
            throw error;
        }
    },

    // POST - Check out a reservation
    checkOut: async (id: number): Promise<Reservation> => {
        try {
            const response = await apiClient.post(`/reservations/${id}/check-out`);
            return response.data.data;
        } catch (error) {
            throw error;
        }
    },

    // POST - Confirm a pending reservation
    confirm: async (id: number): Promise<Reservation> => {
        try {
            const response = await apiClient.post(`/reservations/${id}/confirm`);
            return response.data.data;
        } catch (error) {
            throw error;
        }
    },
};

export default reservationService;
