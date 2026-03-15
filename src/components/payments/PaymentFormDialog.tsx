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

interface Payment {
  id: string;
  guestName: string;
  reservationId: string;
  amount: number;
  method: 'card' | 'cash' | 'transfer';
  status: 'pending' | 'completed' | 'refunded';
  date: string;
}

interface PaymentFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  payment?: Payment | null;
  onSave: (data: Omit<Payment, 'id'> & { id?: string }) => void;
}

const defaultFormData = {
  guestName: '',
  reservationId: '',
  amount: 0,
  method: 'card' as Payment['method'],
  status: 'pending' as Payment['status'],
  date: new Date().toISOString().split('T')[0],
};

export function PaymentFormDialog({
  open,
  onOpenChange,
  payment,
  onSave,
}: PaymentFormDialogProps) {
  const [formData, setFormData] = useState(defaultFormData);

  useEffect(() => {
    if (payment) {
      setFormData({
        guestName: payment.guestName,
        reservationId: payment.reservationId,
        amount: payment.amount,
        method: payment.method,
        status: payment.status,
        date: payment.date,
      });
    } else {
      setFormData(defaultFormData);
    }
  }, [payment, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      id: payment?.id,
      ...formData,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">
            {payment ? 'Edit Payment' : 'Record Payment'}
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
              <Label htmlFor="reservationId">Reservation ID</Label>
              <Input
                id="reservationId"
                value={formData.reservationId}
                onChange={(e) => setFormData({ ...formData, reservationId: e.target.value })}
                placeholder="RES001"
                required
                className="input-resort"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="amount">Amount (₱)</Label>
              <Input
                id="amount"
                type="number"
                min="0"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })}
                required
                className="input-resort"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="method">Payment Method</Label>
              <Select
                value={formData.method}
                onValueChange={(value: Payment['method']) => setFormData({ ...formData, method: value })}
              >
                <SelectTrigger className="input-resort">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="card">Card</SelectItem>
                  <SelectItem value="cash">Cash</SelectItem>
                  <SelectItem value="transfer">Bank Transfer</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select
                value={formData.status}
                onValueChange={(value: Payment['status']) => setFormData({ ...formData, status: value })}
              >
                <SelectTrigger className="input-resort">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="refunded">Refunded</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                required
                className="input-resort"
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" className="bg-ocean hover:bg-ocean/90 text-primary-foreground">
              {payment ? 'Save Changes' : 'Record Payment'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
