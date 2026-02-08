import { PageHeader } from '@/components/ui/page-header';
import { DataTable } from '@/components/ui/data-table';
import { services } from '@/data/mockData';
import { useAuth } from '@/contexts/AuthContext';
import { Sparkles, Clock, DollarSign, TrendingUp } from 'lucide-react';

export default function Services() {
  const { isManager } = useAuth();

  // Calculate totals for manager view
  const totalRevenue = services.reduce((sum, s) => sum + s.revenue, 0);
  const totalBookings = services.reduce((sum, s) => sum + s.bookingsToday, 0);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Services"
        description="Resort services and wellness offerings"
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
            className="bg-card rounded-xl shadow-resort border border-border/50 p-6 hover-lift"
          >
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
    </div>
  );
}
