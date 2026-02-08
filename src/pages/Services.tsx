import { useState } from 'react';
import { usePageTitle } from '@/hooks/use-page-title';
import { PageHeader } from '@/components/ui/page-header';
import { services as initialServices, Service } from '@/data/mockData';
import { useAuth } from '@/contexts/AuthContext';
import { Sparkles, Clock, DollarSign, TrendingUp, Plus, Pencil, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ServiceFormDialog } from '@/components/services/ServiceFormDialog';
import { DeleteConfirmDialog } from '@/components/shared/DeleteConfirmDialog';
import { toast } from '@/components/ui/use-toast';

export default function Services() {
  usePageTitle('Services');
  const { isManager } = useAuth();
  const [services, setServices] = useState<Service[]>(initialServices);
  const [formDialogOpen, setFormDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const totalRevenue = services.reduce((sum, s) => sum + s.revenue, 0);
  const totalBookings = services.reduce((sum, s) => sum + s.bookingsToday, 0);

  const handleAddNew = () => {
    setSelectedService(null);
    setFormDialogOpen(true);
  };

  const handleEdit = (service: Service) => {
    setSelectedService(service);
    setFormDialogOpen(true);
  };

  const handleDelete = (service: Service) => {
    setSelectedService(service);
    setDeleteDialogOpen(true);
  };

  const handleSave = (data: Omit<Service, 'id'> & { id?: string }) => {
    if (data.id) {
      setServices((prev) =>
        prev.map((s) => (s.id === data.id ? { ...s, ...data } as Service : s))
      );
      toast({ title: 'Service updated', description: `${data.name} has been updated.` });
    } else {
      const newService: Service = {
        ...data,
        id: `SRV${String(services.length + 1).padStart(3, '0')}`,
      } as Service;
      setServices((prev) => [...prev, newService]);
      toast({ title: 'Service added', description: `${data.name} has been added.` });
    }
  };

  const handleConfirmDelete = () => {
    if (selectedService) {
      setServices((prev) => prev.filter((s) => s.id !== selectedService.id));
      toast({ title: 'Service deleted', description: `${selectedService.name} has been removed.` });
      setDeleteDialogOpen(false);
      setSelectedService(null);
    }
  };

  return (
    <div className="space-y-8">
      <PageHeader
        title="Services"
        description="Resort services and wellness offerings"
        action={
          isManager ? (
            <Button onClick={handleAddNew} className="gradient-ocean text-primary-foreground">
              <Plus className="w-4 h-4 mr-2" />
              Add Service
            </Button>
          ) : undefined
        }
      />

      {/* Manager: Performance Overview */}
      {isManager && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card rounded-xl shadow-resort border border-border/50 p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-ocean-light flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-ocean" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Today's Revenue</p>
                <p className="text-2xl font-display font-semibold text-ocean">
                  ₱{totalRevenue.toLocaleString()}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-card rounded-xl shadow-resort border border-border/50 p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-palm-light flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-palm" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Bookings Today</p>
                <p className="text-2xl font-display font-semibold">{totalBookings}</p>
              </div>
            </div>
          </div>
          <div className="bg-card rounded-xl shadow-resort border border-border/50 p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Avg. Booking Value</p>
                <p className="text-2xl font-display font-semibold">
                  ₱{totalBookings > 0 ? Math.round(totalRevenue / totalBookings) : 0}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <div
            key={service.id}
            className="bg-card rounded-xl shadow-resort border border-border/50 p-6 hover-lift group relative"
          >
            {/* Manager-only action buttons */}
            {isManager && (
              <div className="absolute top-4 right-4 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-8 w-8 text-ocean hover:text-ocean"
                  onClick={() => handleEdit(service)}
                >
                  <Pencil className="w-4 h-4" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-8 w-8 text-destructive hover:text-destructive"
                  onClick={() => handleDelete(service)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            )}

            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl gradient-ocean flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground">
                {service.category}
              </span>
            </div>

            <h3 className="font-display text-lg font-semibold mb-2">{service.name}</h3>

            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{service.duration}</span>
              </div>
              <div className="flex items-center gap-1">
                <DollarSign className="w-4 h-4" />
                <span>₱{service.price}</span>
              </div>
            </div>

            {isManager && (
              <div className="pt-4 border-t border-border flex justify-between text-sm">
                <div>
                  <p className="text-muted-foreground">Today's Bookings</p>
                  <p className="font-semibold">{service.bookingsToday}</p>
                </div>
                <div className="text-right">
                  <p className="text-muted-foreground">Revenue</p>
                  <p className="font-semibold text-ocean">₱{service.revenue.toLocaleString()}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {services.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          No services available.
        </div>
      )}

      <ServiceFormDialog
        open={formDialogOpen}
        onOpenChange={setFormDialogOpen}
        service={selectedService}
        onSave={handleSave}
      />
      <DeleteConfirmDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        title="Delete Service"
        itemName={selectedService?.name}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
