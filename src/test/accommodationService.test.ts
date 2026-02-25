import { describe, it, expect, beforeEach, vi } from 'vitest';
import accommodationService, { Accommodation } from '@/lib/services/accommodationService';
import apiClient from '@/lib/apiClient';

vi.mock('@/lib/apiClient');

describe('Accommodation Service', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('should fetch all accommodations', async () => {
        const mockAccommodations: Accommodation[] = [
            {
                id: 1,
                name: 'Standard Room',
                type: 'standard',
                capacity: 1,
                price_per_night: 50,
                available: true,
            },
            {
                id: 2,
                name: 'Deluxe Suite',
                type: 'deluxe',
                capacity: 2,
                price_per_night: 100,
                available: true,
            },
        ];

        vi.mocked(apiClient.get).mockResolvedValue({
            data: { data: mockAccommodations },
        });

        const result = await accommodationService.getAllAccommodations();

        expect(result).toEqual(mockAccommodations);
        expect(apiClient.get).toHaveBeenCalledWith('/accommodations');
    });

    it('should fetch single accommodation by ID', async () => {
        const mockAccommodation: Accommodation = {
            id: 1,
            name: 'Standard Room',
            type: 'standard',
            capacity: 1,
            price_per_night: 50,
            available: true,
        };

        vi.mocked(apiClient.get).mockResolvedValue({
            data: { data: mockAccommodation },
        });

        const result = await accommodationService.getAccommodationById(1);

        expect(result).toEqual(mockAccommodation);
        expect(apiClient.get).toHaveBeenCalledWith('/accommodations/1');
    });

    it('should create new accommodation', async () => {
        const newData = {
            name: 'New Suite',
            type: 'suite' as const,
            capacity: 2,
            price_per_night: 150,
        };

        const mockResponse: Accommodation = {
            id: 3,
            ...newData,
            available: true,
        };

        vi.mocked(apiClient.post).mockResolvedValue({
            data: { data: mockResponse },
        });

        const result = await accommodationService.createAccommodation(newData);

        expect(result).toEqual(mockResponse);
        expect(apiClient.post).toHaveBeenCalledWith('/accommodations', newData);
    });

    it('should update accommodation', async () => {
        const updateData = {
            name: 'Updated Suite',
            price_per_night: 200,
        };

        const mockResponse: Accommodation = {
            id: 1,
            name: 'Updated Suite',
            type: 'suite',
            capacity: 2,
            price_per_night: 200,
            available: true,
        };

        vi.mocked(apiClient.put).mockResolvedValue({
            data: { data: mockResponse },
        });

        const result = await accommodationService.updateAccommodation(1, updateData);

        expect(result).toEqual(mockResponse);
        expect(apiClient.put).toHaveBeenCalledWith('/accommodations/1', updateData);
    });

    it('should delete accommodation', async () => {
        vi.mocked(apiClient.delete).mockResolvedValue({
            data: { success: true },
        });

        await accommodationService.deleteAccommodation(1);

        expect(apiClient.delete).toHaveBeenCalledWith('/accommodations/1');
    });

    it('should get available accommodations for dates', async () => {
        const mockAccommodations: Accommodation[] = [
            {
                id: 1,
                name: 'Standard Room',
                type: 'standard',
                capacity: 1,
                price_per_night: 50,
                available: true,
            },
        ];

        vi.mocked(apiClient.post).mockResolvedValue({
            data: { data: mockAccommodations },
        });

        const result = await accommodationService.getAvailableForDates('2024-03-01', '2024-03-05');

        expect(result).toEqual(mockAccommodations);
        expect(apiClient.post).toHaveBeenCalledWith('/accommodations/available', {
            check_in_date: '2024-03-01',
            check_out_date: '2024-03-05',
        });
    });

    it('should handle errors when fetching accommodations', async () => {
        const error = new Error('Network error');
        vi.mocked(apiClient.get).mockRejectedValue(error);

        await expect(accommodationService.getAllAccommodations()).rejects.toThrow('Network error');
    });
});
