import { useState, useEffect } from 'react';
import { usePageTitle } from '@/hooks/use-page-title';
import { PageHeader } from '@/components/ui/page-header';
import { StatusBadge } from '@/components/ui/status-badge';
import apiClient from '@/lib/apiClient';
interface Accommodation {
  id: string;
  name: string;
  type: 'villa' | 'suite' | 'room' | 'bungalow';
  status: 'available' | 'occupied' | 'maintenance';
  pricePerNight: number;
  capacity: number;
  amenities: string[];
}

const initialAccommodations: Accommodation[] = [];
import { Building2, Users, Check, Plus, Pencil, Trash2 } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { AccommodationFormDialog } from '@/components/accommodations/AccommodationFormDialog';
import { DeleteConfirmDialog } from '@/components/shared/DeleteConfirmDialog';
import { toast } from '@/components/ui/use-toast';

export default function Accommodations() {
  usePageTitle('Accommodations');
  const [accommodations, setAccommodations] = useState<Accommodation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [formDialogOpen, setFormDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedAccommodation, setSelectedAccommodation] = useState<Accommodation | null>(null);

  const filteredAccommodations = accommodations.filter((acc) => {
    const matchesType = typeFilter === 'all' || acc.type === typeFilter;
    const matchesStatus = statusFilter === 'all' || acc.status === statusFilter;
    return matchesType && matchesStatus;
  });

  const getStatusVariant = (status: Accommodation['status']) => {
    switch (status) {
      case 'available':
        return 'available';
      case 'occupied':
        return 'occupied';
      case 'maintenance':
        return 'pending';
      default:
        return 'default';
    }
  };

  // fetch accommodations
  useEffect(() => {
    fetchAccommodations();
  }, []);

  const fetchAccommodations = async () => {
    try {
      setIsLoading(true);
      const res = await apiClient.get('/accommodations');
      const raw = res.data.data || res.data || [];
      const mapped: Accommodation[] = raw.map((a: any) => {
        let amenities: string[] = [];
        try {
          if (Array.isArray(a.amenities)) {
            amenities = a.amenities;
          } else if (typeof a.amenities === 'string' && a.amenities.trim() !== '') {
            // API sometimes returns a JSON string for amenities
            amenities = JSON.parse(a.amenities);
          } else {
            amenities = [];
          }
        } catch (e) {
          // fallback to empty array on parse errors
          amenities = [];
        }

        return {
          id: a.id,
          name: a.name,
          type: a.type,
          status: a.available ? 'available' : 'occupied',
          pricePerNight: a.price_per_night,
          capacity: a.capacity,
          amenities,
        };
      });
      setAccommodations(mapped);
    } catch (err) {
      console.error('load accommodations', err);
      toast({ title: 'Error', description: 'Could not load accommodations' });
    } finally {
      setIsLoading(false);
    }
  };

  const getTypeIcon = (type: Accommodation['type']) => {
    return Building2;
  };

  const handleAddNew = () => {
    setSelectedAccommodation(null);
    setFormDialogOpen(true);
  };

  const handleEdit = (accommodation: Accommodation) => {
    setSelectedAccommodation(accommodation);
    setFormDialogOpen(true);
  };

  const handleDelete = (accommodation: Accommodation) => {
    setSelectedAccommodation(accommodation);
    setDeleteDialogOpen(true);
  };

  const handleSave = async (data: Omit<Accommodation, 'id'> & { id?: string }) => {
    try {
      if (data.id) {
        await apiClient.put(`/accommodations/${data.id}`, data);
        toast({ title: 'Accommodation updated', description: `${data.name} has been updated.` });
      } else {
        await apiClient.post('/accommodations', data);
        toast({ title: 'Accommodation added', description: `${data.name} has been added.` });
      }
      fetchAccommodations();
    } catch (err) {
      console.error('save accommodation', err);
      toast({ title: 'Error', description: 'Could not save accommodation' });
    }
  };

  const handleConfirmDelete = async () => {
    if (selectedAccommodation) {
      try {
        await apiClient.delete(`/accommodations/${selectedAccommodation.id}`);
        toast({
          title: 'Accommodation deleted',
          description: `${selectedAccommodation.name} has been removed.`,
        });
        fetchAccommodations();
      } catch (err) {
        console.error('delete accommodation', err);
        toast({ title: 'Error', description: 'Could not delete accommodation' });
      }
      setDeleteDialogOpen(false);
      setSelectedAccommodation(null);
    }
  };

  return (
    <div className="space-y-8">
      <PageHeader
        title="Accommodations"
        description="View and manage resort accommodations"
        action={
          <Button onClick={handleAddNew} className="bg-ocean hover:bg-ocean/90">
            <Plus className="w-4 h-4 mr-2" />
            Add Accommodation
          </Button>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-palm-light rounded-xl p-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-palm flex items-center justify-center">
            <Check className="w-5 h-5 text-accent-foreground" />
          </div>
          <div>
            <p className="text-sm text-palm">Available</p>
            <p className="text-2xl font-display font-bold">
              {accommodations.filter((a) => a.status === 'available').length}
            </p>
          </div>
        </div>
        <div className="bg-coral-light rounded-xl p-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-coral flex items-center justify-center">
            <Users className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <p className="text-sm text-coral">Occupied</p>
            <p className="text-2xl font-display font-bold">
              {accommodations.filter((a) => a.status === 'occupied').length}
            </p>
          </div>
        </div>
        <div className="bg-warning/10 rounded-xl p-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-warning flex items-center justify-center">
            <Building2 className="w-5 h-5 text-warning-foreground" />
          </div>
          <div>
            <p className="text-sm text-warning">Maintenance</p>
            <p className="text-2xl font-display font-bold">
              {accommodations.filter((a) => a.status === 'maintenance').length}
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-full sm:w-48 input-resort">
            <SelectValue placeholder="Filter by type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="villa">Villa</SelectItem>
            <SelectItem value="suite">Suite</SelectItem>
            <SelectItem value="bungalow">Bungalow</SelectItem>
            <SelectItem value="room">Room</SelectItem>
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-48 input-resort">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="available">Available</SelectItem>
            <SelectItem value="occupied">Occupied</SelectItem>
            <SelectItem value="maintenance">Maintenance</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Accommodation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAccommodations.map((acc) => {
          const Icon = getTypeIcon(acc.type);
          return (
            <div
              key={acc.id}
              className="bg-card rounded-xl shadow-resort border border-border/50 overflow-hidden hover-lift group"
            >
              {/* Header with gradient */}
              <div className="h-32 gradient-ocean relative">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzR2LTRoLTJ2NGgtNHYyaDR2NGgydi00aDR2LTJoLTR6bTAtMzBWMGgtMnY0aC00djJoNHY0aDJWNmg0VjRoLTR6TTYgMzR2LTRINHY0SDB2Mmg0djRoMnYtNGg0di0ySDZ6TTYgNFYwSDR2NEgwdjJoNHY0aDJWNmg0VjRINnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30" />
                <div className="absolute bottom-4 left-4">
                  <StatusBadge status={acc.status} variant={getStatusVariant(acc.status)} />
                </div>
                <div className="absolute top-4 right-4 w-10 h-10 rounded-lg bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center">
                  <Icon className="w-5 h-5 text-primary-foreground" />
                </div>
                {/* Action buttons */}
                <div className="absolute top-4 left-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    size="icon"
                    variant="secondary"
                    className="h-8 w-8 bg-primary-foreground/90 hover:bg-primary-foreground"
                    onClick={() => handleEdit(acc)}
                  >
                    <Pencil className="w-4 h-4 text-foreground" />
                  </Button>
                  <Button
                    size="icon"
                    variant="secondary"
                    className="h-8 w-8 bg-destructive/90 hover:bg-destructive"
                    onClick={() => handleDelete(acc)}
                  >
                    <Trash2 className="w-4 h-4 text-destructive-foreground" />
                  </Button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-display text-lg font-semibold">{acc.name}</h3>
                    <p className="text-sm text-muted-foreground capitalize">{acc.type}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-display font-bold text-ocean">
                      ₱{acc.pricePerNight.toLocaleString()}
                    </p>
                    <p className="text-xs text-muted-foreground">per night</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                  <Users className="w-4 h-4" />
                  <span>Up to {acc.capacity} guests</span>
                </div>

                {/* Amenities */}
                <div className="flex flex-wrap gap-2">
                  {acc.amenities.slice(0, 3).map((amenity) => (
                    <span
                      key={amenity}
                      className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground"
                    >
                      {amenity}
                    </span>
                  ))}
                  {acc.amenities.length > 3 && (
                    <span className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground">
                      +{acc.amenities.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredAccommodations.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          No accommodations found matching your filters.
        </div>
      )}

      {/* Dialogs */}
      <AccommodationFormDialog
        open={formDialogOpen}
        onOpenChange={setFormDialogOpen}
        accommodation={selectedAccommodation}
        onSave={handleSave}
      />
      <DeleteConfirmDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        title="Delete Accommodation"
        itemName={selectedAccommodation?.name}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
