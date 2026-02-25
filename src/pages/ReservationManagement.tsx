import { useEffect, useState } from 'react';
import reservationService, { Reservation } from '@/lib/services/reservationService';
import accommodationService, { Accommodation } from '@/lib/services/accommodationService';
import useApi from '@/hooks/useApi';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Loader2,
    AlertCircle,
    CheckCircle,
    Trash2,
    Edit2,
    Clock,
    DollarSign,
} from 'lucide-react';

interface FormData {
    accommodation_id: number;
    check_in_date: string;
    check_out_date: string;
    special_requests: string;
}

export default function ReservationManagement() {
    const {
        data: reservations,
        loading: fetchLoading,
        error: fetchError,
        execute: fetchReservations,
        setData: setReservations,
    } = useApi(reservationService.getAllReservations);

    const {
        data: accommodations,
        execute: fetchAccommodations,
    } = useApi(accommodationService.getAllAccommodations);

    const [formData, setFormData] = useState<FormData>({
        accommodation_id: 0,
        check_in_date: '',
        check_out_date: '',
        special_requests: '',
    });

    const [editingId, setEditingId] = useState<number | null>(null);
    const [createLoading, setCreateLoading] = useState(false);
    const [createError, setCreateError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    const [calculatedNights, setCalculatedNights] = useState(0);
    const [calculatedTotal, setCalculatedTotal] = useState(0);

    useEffect(() => {
        fetchReservations();
        fetchAccommodations();
    }, [fetchReservations, fetchAccommodations]);

    // Calculate nights and total price when dates or accommodation changes
    useEffect(() => {
        if (formData.check_in_date && formData.check_out_date && formData.accommodation_id) {
            const checkIn = new Date(formData.check_in_date);
            const checkOut = new Date(formData.check_out_date);
            const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24));

            const accommodation = accommodations?.find(a => a.id === formData.accommodation_id);
            const total = accommodation ? nights * accommodation.price_per_night : 0;

            setCalculatedNights(nights);
            setCalculatedTotal(total);
        }
    }, [formData.check_in_date, formData.check_out_date, formData.accommodation_id, accommodations]);

    const handleCreateOrUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.accommodation_id || !formData.check_in_date || !formData.check_out_date) {
            setCreateError('Please fill in all required fields');
            return;
        }

        if (calculatedNights <= 0) {
            setCreateError('Check out date must be after check in date');
            return;
        }

        setCreateLoading(true);
        setCreateError(null);
        setSuccessMessage(null);

        try {
            // Get current user ID (we'd normally get this from auth context)
            const currentUserId = 1; // TODO: Get from auth context

            if (editingId) {
                const updated = await reservationService.updateReservation(editingId, {
                    check_in_date: formData.check_in_date,
                    check_out_date: formData.check_out_date,
                    special_requests: formData.special_requests || undefined,
                });
                setReservations((reservations || []).map(r => (r.id === editingId ? updated : r)));
                setSuccessMessage('Reservation updated successfully');
            } else {
                const newReservation = await reservationService.createReservation({
                    customer_id: currentUserId,
                    accommodation_id: formData.accommodation_id,
                    check_in_date: formData.check_in_date,
                    check_out_date: formData.check_out_date,
                    special_requests: formData.special_requests || undefined,
                });
                setReservations([...(reservations || []), newReservation]);
                setSuccessMessage('Reservation created successfully');
            }

            setFormData({
                accommodation_id: 0,
                check_in_date: '',
                check_out_date: '',
                special_requests: '',
            });
            setEditingId(null);
        } catch (err: any) {
            const message = err.response?.data?.message || 'Failed to save reservation';
            setCreateError(message);
        } finally {
            setCreateLoading(false);
            setTimeout(() => setSuccessMessage(null), 3000);
        }
    };

    const handleDelete = async (id: number) => {
        if (confirm('Are you sure you want to delete this reservation?')) {
            try {
                await reservationService.deleteReservation(id);
                setReservations((reservations || []).filter(r => r.id !== id));
                setSuccessMessage('Reservation deleted successfully');
                setTimeout(() => setSuccessMessage(null), 3000);
            } catch (err: any) {
                setCreateError(err.response?.data?.message || 'Failed to delete reservation');
            }
        }
    };

    const handleConfirm = async (id: number) => {
        try {
            const updated = await reservationService.confirm(id);
            setReservations((reservations || []).map(r => (r.id === id ? updated : r)));
            setSuccessMessage('Reservation confirmed successfully');
            setTimeout(() => setSuccessMessage(null), 3000);
        } catch (err: any) {
            setCreateError(err.response?.data?.message || 'Failed to confirm reservation');
        }
    };

    const handleCheckIn = async (id: number) => {
        try {
            const updated = await reservationService.checkIn(id);
            setReservations((reservations || []).map(r => (r.id === id ? updated : r)));
            setSuccessMessage('Checked in successfully');
            setTimeout(() => setSuccessMessage(null), 3000);
        } catch (err: any) {
            setCreateError(err.response?.data?.message || 'Failed to check in');
        }
    };

    const handleCheckOut = async (id: number) => {
        try {
            const updated = await reservationService.checkOut(id);
            setReservations((reservations || []).map(r => (r.id === id ? updated : r)));
            setSuccessMessage('Checked out successfully');
            setTimeout(() => setSuccessMessage(null), 3000);
        } catch (err: any) {
            setCreateError(err.response?.data?.message || 'Failed to check out');
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'pending':
                return 'bg-yellow-100 text-yellow-800';
            case 'confirmed':
                return 'bg-blue-100 text-blue-800';
            case 'checked_in':
                return 'bg-purple-100 text-purple-800';
            case 'completed':
                return 'bg-green-100 text-green-800';
            case 'cancelled':
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="container mx-auto p-6 max-w-6xl">
            <h1 className="text-3xl font-bold mb-6">Reservation Management</h1>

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
                    {editingId ? 'Edit Reservation' : 'New Reservation'}
                </h2>
                <form onSubmit={handleCreateOrUpdate} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-2">Accommodation *</label>
                            <select
                                className="w-full border rounded px-3 py-2"
                                value={formData.accommodation_id}
                                onChange={(e) =>
                                    setFormData({ ...formData, accommodation_id: parseInt(e.target.value) })
                                }
                            >
                                <option value={0}>Select accommodation</option>
                                {accommodations?.map(a => (
                                    <option key={a.id} value={a.id}>
                                        {a.name} - ${a.price_per_night}/night
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2">Check-in Date *</label>
                            <Input
                                type="date"
                                value={formData.check_in_date}
                                onChange={(e) => setFormData({ ...formData, check_in_date: e.target.value })}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2">Check-out Date *</label>
                            <Input
                                type="date"
                                value={formData.check_out_date}
                                onChange={(e) => setFormData({ ...formData, check_out_date: e.target.value })}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2">Special Requests</label>
                            <Input
                                placeholder="Any special requests?"
                                value={formData.special_requests}
                                onChange={(e) => setFormData({ ...formData, special_requests: e.target.value })}
                            />
                        </div>
                    </div>

                    {/* Calculated Values */}
                    {calculatedNights > 0 && (
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-center gap-4">
                            <div className="flex items-center gap-2">
                                <Clock className="w-5 h-5 text-blue-600" />
                                <span className="text-sm">
                                    <strong>{calculatedNights}</strong> night{calculatedNights !== 1 ? 's' : ''}
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <DollarSign className="w-5 h-5 text-blue-600" />
                                <span className="text-sm">
                                    Total: <strong>${calculatedTotal.toFixed(2)}</strong>
                                </span>
                            </div>
                        </div>
                    )}

                    <div className="flex gap-2">
                        <Button disabled={createLoading} type="submit">
                            {createLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                            {editingId ? 'Update' : 'Create'} Reservation
                        </Button>
                        {editingId && (
                            <Button
                                variant="outline"
                                onClick={() => {
                                    setEditingId(null);
                                    setFormData({
                                        accommodation_id: 0,
                                        check_in_date: '',
                                        check_out_date: '',
                                        special_requests: '',
                                    });
                                }}
                            >
                                Cancel
                            </Button>
                        )}
                    </div>
                </form>
            </div>

            {/* Reservations List */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="p-6 border-b">
                    <h2 className="text-xl font-semibold">
                        Reservations{' '}
                        {reservations && <span className="text-gray-500">({reservations.length})</span>}
                    </h2>
                </div>

                {fetchLoading ? (
                    <div className="p-6 text-center">
                        <Loader2 className="w-8 h-8 animate-spin mx-auto text-gray-400" />
                        <p className="text-gray-500 mt-2">Loading reservations...</p>
                    </div>
                ) : !reservations || reservations.length === 0 ? (
                    <div className="p-6 text-center text-gray-500">No reservations found.</div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                                        Accommodation
                                    </th>
                                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                                        Check-in
                                    </th>
                                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                                        Check-out
                                    </th>
                                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Nights</th>
                                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Price</th>
                                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Status</th>
                                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {reservations.map((reservation) => (
                                    <tr key={reservation.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 text-sm text-gray-900">
                                            {reservation.accommodation?.name}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-500">{reservation.check_in_date}</td>
                                        <td className="px-6 py-4 text-sm text-gray-500">{reservation.check_out_date}</td>
                                        <td className="px-6 py-4 text-sm text-gray-900">{reservation.number_of_nights}</td>
                                        <td className="px-6 py-4 text-sm text-gray-900">
                                            ${reservation.total_price.toFixed(2)}
                                        </td>
                                        <td className="px-6 py-4 text-sm">
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(reservation.status)}`}>
                                                {reservation.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm space-x-1">
                                            {reservation.status === 'pending' && (
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    onClick={() => handleConfirm(reservation.id)}
                                                >
                                                    Confirm
                                                </Button>
                                            )}
                                            {reservation.status === 'confirmed' && (
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    onClick={() => handleCheckIn(reservation.id)}
                                                >
                                                    Check In
                                                </Button>
                                            )}
                                            {reservation.status === 'checked_in' && (
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    onClick={() => handleCheckOut(reservation.id)}
                                                >
                                                    Check Out
                                                </Button>
                                            )}
                                            <Button
                                                size="sm"
                                                variant="destructive"
                                                onClick={() => handleDelete(reservation.id)}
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
