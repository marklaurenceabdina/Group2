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
import { Accommodation } from '@/data/mockData';

interface AccommodationFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  accommodation?: Accommodation | null;
  onSave: (accommodation: Omit<Accommodation, 'id'> & { id?: string }) => void;
}

const defaultFormData = {
  name: '',
  type: 'room' as Accommodation['type'],
  status: 'available' as Accommodation['status'],
  pricePerNight: 0,
  capacity: 2,
  amenities: '',
};

export function AccommodationFormDialog({
  open,
  onOpenChange,
  accommodation,
  onSave,
}: AccommodationFormDialogProps) {
  const [formData, setFormData] = useState(defaultFormData);

  useEffect(() => {
    if (accommodation) {
      setFormData({
        name: accommodation.name,
        type: accommodation.type,
        status: accommodation.status,
        pricePerNight: accommodation.pricePerNight,
        capacity: accommodation.capacity,
        amenities: accommodation.amenities.join(', '),
      });
    } else {
      setFormData(defaultFormData);
    }
  }, [accommodation, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      id: accommodation?.id,
      name: formData.name,
      type: formData.type,
      status: formData.status,
      pricePerNight: formData.pricePerNight,
      capacity: formData.capacity,
      amenities: formData.amenities.split(',').map((a) => a.trim()).filter(Boolean),
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">
            {accommodation ? 'Edit Accommodation' : 'Add Accommodation'}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Oceanfront Villa"
                required
                className="input-resort"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="type">Type</Label>
                <Select
                  value={formData.type}
                  onValueChange={(value: Accommodation['type']) =>
                    setFormData({ ...formData, type: value })
                  }
                >
                  <SelectTrigger className="input-resort">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="villa">Villa</SelectItem>
                    <SelectItem value="suite">Suite</SelectItem>
                    <SelectItem value="bungalow">Bungalow</SelectItem>
                    <SelectItem value="room">Room</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select
                  value={formData.status}
                  onValueChange={(value: Accommodation['status']) =>
                    setFormData({ ...formData, status: value })
                  }
                >
                  <SelectTrigger className="input-resort">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="available">Available</SelectItem>
                    <SelectItem value="occupied">Occupied</SelectItem>
                    <SelectItem value="maintenance">Maintenance</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="price">Price per Night (₱)</Label>
                <Input
                  id="price"
                  type="number"
                  min="0"
                  value={formData.pricePerNight}
                  onChange={(e) =>
                    setFormData({ ...formData, pricePerNight: Number(e.target.value) })
                  }
                  required
                  className="input-resort"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="capacity">Capacity (guests)</Label>
                <Input
                  id="capacity"
                  type="number"
                  min="1"
                  value={formData.capacity}
                  onChange={(e) =>
                    setFormData({ ...formData, capacity: Number(e.target.value) })
                  }
                  required
                  className="input-resort"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="amenities">Amenities (comma-separated)</Label>
              <Input
                id="amenities"
                value={formData.amenities}
                onChange={(e) => setFormData({ ...formData, amenities: e.target.value })}
                placeholder="e.g., Private Pool, Ocean View, Mini Bar"
                className="input-resort"
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" className="bg-ocean hover:bg-ocean/90">
              {accommodation ? 'Save Changes' : 'Add Accommodation'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
