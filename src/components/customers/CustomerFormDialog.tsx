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

// duplicate of customer interface; kept local to avoid circular imports  
interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  nationality: string;
  totalStays: number;
  totalSpent: number;
  lastVisit: string;
}

interface CustomerFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  customer?: Customer | null;
  onSave: (data: Omit<Customer, 'id'> & { id?: string }) => void;
}

const defaultFormData = {
  name: '',
  email: '',
  phone: '',
  nationality: '',
  totalStays: 0,
  totalSpent: 0,
  lastVisit: new Date().toISOString().split('T')[0],
};

export function CustomerFormDialog({
  open,
  onOpenChange,
  customer,
  onSave,
}: CustomerFormDialogProps) {
  const [formData, setFormData] = useState(defaultFormData);

  useEffect(() => {
    if (customer) {
      setFormData({
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        nationality: customer.nationality,
        totalStays: customer.totalStays,
        totalSpent: customer.totalSpent,
        lastVisit: customer.lastVisit,
      });
    } else {
      setFormData(defaultFormData);
    }
  }, [customer, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      id: customer?.id,
      ...formData,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">
            {customer ? 'Edit Customer' : 'Add Customer'}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="John Doe"
              required
              className="input-resort"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="john@email.com"
                required
                className="input-resort"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+63 912 345 6789"
                required
                className="input-resort"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="nationality">Nationality</Label>
            <Input
              id="nationality"
              value={formData.nationality}
              onChange={(e) => setFormData({ ...formData, nationality: e.target.value })}
              placeholder="Philippines"
              required
              className="input-resort"
            />
          </div>

          {customer && (
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="totalStays">Total Stays</Label>
                <Input
                  id="totalStays"
                  type="number"
                  min="0"
                  value={formData.totalStays}
                  onChange={(e) => setFormData({ ...formData, totalStays: Number(e.target.value) })}
                  className="input-resort"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="totalSpent">Total Spent (₱)</Label>
                <Input
                  id="totalSpent"
                  type="number"
                  min="0"
                  value={formData.totalSpent}
                  onChange={(e) => setFormData({ ...formData, totalSpent: Number(e.target.value) })}
                  className="input-resort"
                />
              </div>
            </div>
          )}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" className="bg-ocean hover:bg-ocean/90 text-primary-foreground">
              {customer ? 'Save Changes' : 'Add Customer'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
