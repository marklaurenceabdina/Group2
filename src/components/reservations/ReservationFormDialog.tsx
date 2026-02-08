import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Reservation } from '@/data/mockData';

interface ReservationFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  reservation?: Reservation | null;
  onSave: (data: Omit<Reservation, 'id'> & { id?: string }) => void;
}

const defaultFormData = {
  guestName: '',
  guestEmail: '',
  accommodationType: '',
  roomNumber: '',
  checkIn: '',
  checkOut: '',
  nights: 1,
  status: 'pending' as Reservation['status'],
  totalAmount: 0,
};

export function ReservationFormDialog({
  open,
  onOpenChange,
  reservation,
  onSave,
}: ReservationFormDialogProps) {
  const [formData, setFormData] = useState(defaultFormData);

  useEffect(() => {
    if (reservation) {
      setFormData({
        guestName: reservation.guestName,
        guestEmail: reservation.guestEmail,
        accommodationType: reservation.accommodationType,
        roomNumber: reservation.roomNumber,
        checkIn: reservation.checkIn,
        checkOut: reservation.checkOut,
        nights: reservation.nights,
        status: reservation.status,
        totalAmount: reservation.totalAmount,
      });
    } else {
      setFormData(defaultFormData);
    }
  }, [reservation, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      id: reservation?.id,
      ...formData,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">
            {reservation ? 'Edit Reservation' : 'New Reservation'}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="guestName">Guest Name</Label>
              <Input
                id="guestName"
                value={formData.guestName}
                onChange={(e) => setFormData({ ...formData, guestName: e.target.value })}
                placeholder="John Doe"
                required
                className="input-resort"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="guestEmail">Email</Label>
              <Input
                id="guestEmail"
                type="email"
                value={formData.guestEmail}
                onChange={(e) => setFormData({ ...formData, guestEmail: e.target.value })}
                placeholder="john@email.com"
                required
                className="input-resort"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="accommodationType">Accommodation</Label>
              <Select
                value={formData.accommodationType}
                onValueChange={(value) => setFormData({ ...formData, accommodationType: value })}
              >
                <SelectTrigger className="input-resort">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Ocean Villa">Ocean Villa</SelectItem>
                  <SelectItem value="Garden Suite">Garden Suite</SelectItem>
                  <SelectItem value="Beach Bungalow">Beach Bungalow</SelectItem>
                  <SelectItem value="Premium Room">Premium Room</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="roomNumber">Room Number</Label>
              <Input
                id="roomNumber"
                value={formData.roomNumber}
                onChange={(e) => setFormData({ ...formData, roomNumber: e.target.value })}
                placeholder="V-101"
                required
                className="input-resort"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="checkIn">Check-in Date</Label>
              <Input
                id="checkIn"
                type="date"
                value={formData.checkIn}
                onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
                required
                className="input-resort"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="checkOut">Check-out Date</Label>
              <Input
                id="checkOut"
                type="date"
                value={formData.checkOut}
                onChange={(e) => setFormData({ ...formData, checkOut: e.target.value })}
                required
                className="input-resort"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="nights">Nights</Label>
              <Input
                id="nights"
                type="number"
                min="1"
                value={formData.nights}
                onChange={(e) => setFormData({ ...formData, nights: Number(e.target.value) })}
                required
                className="input-resort"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="totalAmount">Total (₱)</Label>
              <Input
                id="totalAmount"
                type="number"
                min="0"
                value={formData.totalAmount}
                onChange={(e) => setFormData({ ...formData, totalAmount: Number(e.target.value) })}
                required
                className="input-resort"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select
                value={formData.status}
                onValueChange={(value: Reservation['status']) => setFormData({ ...formData, status: value })}
              >
                <SelectTrigger className="input-resort">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="confirmed">Confirmed</SelectItem>
                  <SelectItem value="checked-in">Checked In</SelectItem>
                  <SelectItem value="checked-out">Checked Out</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" className="bg-ocean hover:bg-ocean/90 text-primary-foreground">
              {reservation ? 'Save Changes' : 'Create Reservation'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
