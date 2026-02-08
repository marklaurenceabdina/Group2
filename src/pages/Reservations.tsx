import { useState } from 'react';
import { usePageTitle } from '@/hooks/use-page-title';
import { PageHeader } from '@/components/ui/page-header';
import { DataTable } from '@/components/ui/data-table';
import { StatusBadge } from '@/components/ui/status-badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { reservations as initialReservations, Reservation } from '@/data/mockData';
import { Plus, Search, Pencil, Trash2 } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ReservationFormDialog } from '@/components/reservations/ReservationFormDialog';
import { DeleteConfirmDialog } from '@/components/shared/DeleteConfirmDialog';
import { toast } from '@/components/ui/use-toast';

export default function Reservations() {
  usePageTitle('Reservations');
  const [reservations, setReservations] = useState<Reservation[]>(initialReservations);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [formDialogOpen, setFormDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);

  const filteredReservations = reservations.filter((reservation) => {
    const matchesSearch =
      reservation.guestName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reservation.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === 'all' || reservation.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusVariant = (status: Reservation['status']) => {
    switch (status) {
      case 'confirmed': return 'confirmed';
      case 'checked-in': return 'available';
      case 'checked-out': return 'completed';
      case 'pending': return 'pending';
      case 'cancelled': return 'cancelled';
      default: return 'default';
    }
  };

  const handleAddNew = () => {
    setSelectedReservation(null);
    setFormDialogOpen(true);
  };

  const handleEdit = (reservation: Reservation) => {
    setSelectedReservation(reservation);
    setFormDialogOpen(true);
  };

  const handleDelete = (reservation: Reservation) => {
    setSelectedReservation(reservation);
    setDeleteDialogOpen(true);
  };

  const handleSave = (data: Omit<Reservation, 'id'> & { id?: string }) => {
    if (data.id) {
      setReservations((prev) =>
        prev.map((r) => (r.id === data.id ? { ...r, ...data } as Reservation : r))
      );
      toast({ title: 'Reservation updated', description: `${data.guestName}'s reservation has been updated.` });
    } else {
      const newReservation: Reservation = {
        ...data,
        id: `RES${String(reservations.length + 1).padStart(3, '0')}`,
      } as Reservation;
      setReservations((prev) => [...prev, newReservation]);
      toast({ title: 'Reservation created', description: `Reservation for ${data.guestName} has been created.` });
    }
  };

  const handleConfirmDelete = () => {
    if (selectedReservation) {
      setReservations((prev) => prev.filter((r) => r.id !== selectedReservation.id));
      toast({ title: 'Reservation deleted', description: `${selectedReservation.guestName}'s reservation has been removed.` });
      setDeleteDialogOpen(false);
      setSelectedReservation(null);
    }
  };

  return (
    <div className="space-y-8">
      <PageHeader
        title="Reservations"
        description="Manage all resort reservations and bookings"
        action={
          <Button onClick={handleAddNew} className="gradient-ocean text-primary-foreground">
            <Plus className="w-4 h-4 mr-2" />
            New Reservation
          </Button>
        }
      />

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by guest name or reservation ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 input-resort"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-48 input-resort">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="confirmed">Confirmed</SelectItem>
            <SelectItem value="checked-in">Checked In</SelectItem>
            <SelectItem value="checked-out">Checked Out</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <DataTable
        data={filteredReservations}
        columns={[
          { key: 'id', header: 'Reservation ID' },
          { key: 'guestName', header: 'Guest Name' },
          { key: 'accommodationType', header: 'Accommodation' },
          { key: 'roomNumber', header: 'Room' },
          { key: 'checkIn', header: 'Check In' },
          { key: 'checkOut', header: 'Check Out' },
          {
            key: 'nights',
            header: 'Nights',
            render: (item) => <span className="font-medium">{item.nights}</span>,
          },
          {
            key: 'status',
            header: 'Status',
            render: (item) => (
              <StatusBadge status={item.status} variant={getStatusVariant(item.status)} />
            ),
          },
          {
            key: 'totalAmount',
            header: 'Total',
            render: (item) => (
              <span className="font-medium text-ocean">
                ₱{item.totalAmount.toLocaleString()}
              </span>
            ),
          },
          {
            key: 'actions',
            header: 'Actions',
            render: (item) => (
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" className="h-8 w-8 text-ocean hover:text-ocean" onClick={() => handleEdit(item)}>
                  <Pencil className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => handleDelete(item)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ),
          },
        ]}
        emptyMessage="No reservations found"
      />

      <ReservationFormDialog
        open={formDialogOpen}
        onOpenChange={setFormDialogOpen}
        reservation={selectedReservation}
        onSave={handleSave}
      />
      <DeleteConfirmDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        title="Delete Reservation"
        itemName={selectedReservation?.guestName ? `${selectedReservation.guestName}'s reservation (${selectedReservation.id})` : ''}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
