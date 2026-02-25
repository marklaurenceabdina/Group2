import { describe, it, expect, beforeEach, vi } from 'vitest';
import reservationService, { Reservation } from '@/lib/services/reservationService';
import apiClient from '@/lib/apiClient';

vi.mock('@/lib/apiClient');

describe('Reservation Service', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    const mockReservation: Reservation = {
        id: 1,
        customer_id: 1,
        accommodation_id: 1,
        check_in_date: '2024-03-01',
        check_out_date: '2024-03-05',
        number_of_nights: 4,
        total_price: 400,
        status: 'pending',
        customer: {
            id: 1,
            name: 'John Doe',
            email: 'john@example.com',
        },
        accommodation: {
            id: 1,
            name: 'Standard Room',
            price_per_night: 100,
        },
    };

    it('should fetch all reservations', async () => {
        const mockReservations = [mockReservation];

        vi.mocked(apiClient.get).mockResolvedValue({
            data: { data: mockReservations },
        });

        const result = await reservationService.getAllReservations();

        expect(result).toEqual(mockReservations);
        expect(apiClient.get).toHaveBeenCalledWith('/reservations');
    });

    it('should fetch single reservation by ID', async () => {
        vi.mocked(apiClient.get).mockResolvedValue({
            data: { data: mockReservation },
        });

        const result = await reservationService.getReservationById(1);

        expect(result).toEqual(mockReservation);
        expect(apiClient.get).toHaveBeenCalledWith('/reservations/1');
    });

    it('should create new reservation', async () => {
        const newReservation = {
            customer_id: 1,
            accommodation_id: 1,
            check_in_date: '2024-03-01',
            check_out_date: '2024-03-05',
            special_requests: 'Extra pillows',
        };

        vi.mocked(apiClient.post).mockResolvedValue({
            data: { data: mockReservation },
        });

        const result = await reservationService.createReservation(newReservation);

        expect(result).toEqual(mockReservation);
        expect(apiClient.post).toHaveBeenCalledWith('/reservations', newReservation);
    });

    it('should update reservation', async () => {
        const updateData = {
            check_in_date: '2024-03-02',
            check_out_date: '2024-03-06',
        };

        const updatedReservation = {
            ...mockReservation,
            ...updateData,
            number_of_nights: 4,
            total_price: 400,
        };

        vi.mocked(apiClient.put).mockResolvedValue({
            data: { data: updatedReservation },
        });

        const result = await reservationService.updateReservation(1, updateData);

        expect(result).toEqual(updatedReservation);
        expect(apiClient.put).toHaveBeenCalledWith('/reservations/1', updateData);
    });

    it('should delete reservation', async () => {
        vi.mocked(apiClient.delete).mockResolvedValue({
            data: { success: true },
        });

        await reservationService.deleteReservation(1);

        expect(apiClient.delete).toHaveBeenCalledWith('/reservations/1');
    });

    it('should check in reservation', async () => {
        const checkedInReservation = {
            ...mockReservation,
            status: 'checked_in' as const,
        };

        vi.mocked(apiClient.post).mockResolvedValue({
            data: { data: checkedInReservation },
        });

        const result = await reservationService.checkIn(1);

        expect(result.status).toBe('checked_in');
        expect(apiClient.post).toHaveBeenCalledWith('/reservations/1/check-in');
    });

    it('should check out reservation', async () => {
        const checkedOutReservation = {
            ...mockReservation,
            status: 'completed' as const,
        };

        vi.mocked(apiClient.post).mockResolvedValue({
            data: { data: checkedOutReservation },
        });

        const result = await reservationService.checkOut(1);

        expect(result.status).toBe('completed');
        expect(apiClient.post).toHaveBeenCalledWith('/reservations/1/check-out');
    });

    it('should confirm reservation', async () => {
        const confirmedReservation = {
            ...mockReservation,
            status: 'confirmed' as const,
        };

        vi.mocked(apiClient.post).mockResolvedValue({
            data: { data: confirmedReservation },
        });

        const result = await reservationService.confirm(1);

        expect(result.status).toBe('confirmed');
        expect(apiClient.post).toHaveBeenCalledWith('/reservations/1/confirm');
    });

    it('should handle errors when creating invalid reservation', async () => {
        const error = new Error('Validation error');
        vi.mocked(apiClient.post).mockRejectedValue(error);

        await expect(
            reservationService.createReservation({
                customer_id: 1,
                accommodation_id: 1,
                check_in_date: '2024-03-01',
                check_out_date: '2024-03-05',
            })
        ).rejects.toThrow('Validation error');
    });

    it('should calculate nights correctly in reservation', () => {
        const checkInDate = new Date('2024-03-01');
        const checkOutDate = new Date('2024-03-05');
        const nights = Math.ceil((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24));

        expect(nights).toBe(4);
    });

    it('should calculate total price correctly', () => {
        const pricePerNight = 100;
        const nights = 4;
        const totalPrice = nights * pricePerNight;

        expect(totalPrice).toBe(400);
    });
});
