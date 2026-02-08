import { useAuth } from '@/contexts/AuthContext';
import { usePageTitle } from '@/hooks/use-page-title';
import { PageHeader } from '@/components/ui/page-header';
import { StatCard } from '@/components/ui/stat-card';
import { DataTable } from '@/components/ui/data-table';
import { StatusBadge } from '@/components/ui/status-badge';
import { dashboardStats, reservations, accommodations } from '@/data/mockData';
import {
  DollarSign,
  CalendarDays,
  Building2,
  Users,
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  Percent,
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';

// Mock chart data
const revenueData = [
  { month: 'Jan', revenue: 42500, occupancy: 75 },
  { month: 'Feb', revenue: 38200, occupancy: 68 },
  { month: 'Mar', revenue: 51000, occupancy: 82 },
  { month: 'Apr', revenue: 48700, occupancy: 79 },
  { month: 'May', revenue: 55200, occupancy: 85 },
  { month: 'Jun', revenue: 62000, occupancy: 91 },
];

function ManagerDashboard() {
  usePageTitle('Dashboard');
  const todayReservations = reservations.filter(
    (r) => r.status === 'confirmed' || r.status === 'checked-in'
  );

  return (
    <div className="space-y-8">
      <PageHeader
        title="Dashboard"
        description="Welcome back! Here's what's happening at the resort today."
      />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Income"
          value={`₱${dashboardStats.totalIncome.toLocaleString()}`}
          icon={DollarSign}
          trend={{ value: 12.5, positive: true }}
          variant="ocean"
        />
        <StatCard
          title="Occupancy Rate"
          value={`${dashboardStats.occupancyRate}%`}
          icon={Percent}
          trend={{ value: 5.2, positive: true }}
          variant="palm"
        />
        <StatCard
          title="Total Reservations"
          value={dashboardStats.totalReservations}
          icon={CalendarDays}
          subtitle="This month"
        />
        <StatCard
          title="Available Rooms"
          value={dashboardStats.availableRooms}
          icon={Building2}
          subtitle={`of ${accommodations.length} total`}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-card rounded-xl shadow-resort border border-border/50 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-display text-lg font-semibold">Revenue Overview</h3>
              <p className="text-sm text-muted-foreground">Monthly revenue trend</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-palm">
              <TrendingUp className="w-4 h-4" />
              <span>+18.2%</span>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(187, 72%, 39%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(187, 72%, 39%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(35, 20%, 88%)" />
                <XAxis dataKey="month" stroke="hsl(220, 10%, 45%)" fontSize={12} />
                <YAxis stroke="hsl(220, 10%, 45%)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(40, 30%, 99%)',
                    border: '1px solid hsl(35, 20%, 88%)',
                    borderRadius: '8px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="hsl(187, 72%, 39%)"
                  strokeWidth={2}
                  fill="url(#colorRevenue)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Occupancy Chart */}
        <div className="bg-card rounded-xl shadow-resort border border-border/50 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-display text-lg font-semibold">Occupancy Rate</h3>
              <p className="text-sm text-muted-foreground">Monthly occupancy trend</p>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(35, 20%, 88%)" />
                <XAxis dataKey="month" stroke="hsl(220, 10%, 45%)" fontSize={12} />
                <YAxis stroke="hsl(220, 10%, 45%)" fontSize={12} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(40, 30%, 99%)',
                    border: '1px solid hsl(35, 20%, 88%)',
                    borderRadius: '8px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="occupancy"
                  stroke="hsl(158, 64%, 40%)"
                  strokeWidth={2}
                  dot={{ fill: 'hsl(158, 64%, 40%)', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Quick Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card rounded-xl shadow-resort border border-border/50 p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-ocean-light flex items-center justify-center">
              <ArrowUpRight className="w-6 h-6 text-ocean" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Today's Check-ins</p>
              <p className="text-2xl font-display font-semibold">{dashboardStats.todayCheckIns}</p>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-xl shadow-resort border border-border/50 p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-coral-light flex items-center justify-center">
              <ArrowDownRight className="w-6 h-6 text-coral" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Today's Check-outs</p>
              <p className="text-2xl font-display font-semibold">{dashboardStats.todayCheckOuts}</p>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-xl shadow-resort border border-border/50 p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-warning" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Pending Payments</p>
              <p className="text-2xl font-display font-semibold">{dashboardStats.pendingPayments}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Reservations */}
      <div>
        <h3 className="font-display text-lg font-semibold mb-4">Recent Reservations</h3>
        <DataTable
          data={todayReservations}
          columns={[
            { key: 'id', header: 'ID' },
            { key: 'guestName', header: 'Guest' },
            { key: 'accommodationType', header: 'Accommodation' },
            { key: 'checkIn', header: 'Check In' },
            { key: 'checkOut', header: 'Check Out' },
            {
              key: 'status',
              header: 'Status',
              render: (item) => (
                <StatusBadge
                  status={item.status}
                  variant={
                    item.status === 'confirmed'
                      ? 'confirmed'
                      : item.status === 'checked-in'
                        ? 'available'
                        : 'pending'
                  }
                />
              ),
            },
            {
              key: 'totalAmount',
              header: 'Total',
              render: (item) => `₱${item.totalAmount.toLocaleString()}`,
            },
          ]}
        />
      </div>
    </div>
  );
}

function StaffDashboard() {
  usePageTitle('Dashboard');
  const todayReservations = reservations.filter(
    (r) => r.status === 'confirmed' || r.status === 'pending'
  );

  const availableAccommodations = accommodations.filter((a) => a.status === 'available');

  return (
    <div className="space-y-8">
      <PageHeader
        title="Dashboard"
        description="Here's your operational overview for today."
      />

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Today's Check-ins"
          value={dashboardStats.todayCheckIns}
          icon={ArrowUpRight}
          variant="ocean"
        />
        <StatCard
          title="Today's Check-outs"
          value={dashboardStats.todayCheckOuts}
          icon={ArrowDownRight}
          variant="coral"
        />
        <StatCard
          title="Pending Reservations"
          value={todayReservations.filter((r) => r.status === 'pending').length}
          icon={CalendarDays}
        />
        <StatCard
          title="Available Rooms"
          value={availableAccommodations.length}
          icon={Building2}
          variant="palm"
        />
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Reservations */}
        <div className="bg-card rounded-xl shadow-resort border border-border/50 p-6">
          <h3 className="font-display text-lg font-semibold mb-4">Today's Reservations</h3>
          <div className="space-y-4">
            {todayReservations.slice(0, 4).map((reservation) => (
              <div
                key={reservation.id}
                className="flex items-center justify-between p-4 bg-muted/30 rounded-lg"
              >
                <div>
                  <p className="font-medium">{reservation.guestName}</p>
                  <p className="text-sm text-muted-foreground">
                    {reservation.accommodationType} • {reservation.roomNumber}
                  </p>
                </div>
                <StatusBadge
                  status={reservation.status}
                  variant={reservation.status === 'confirmed' ? 'confirmed' : 'pending'}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Available Accommodations */}
        <div className="bg-card rounded-xl shadow-resort border border-border/50 p-6">
          <h3 className="font-display text-lg font-semibold mb-4">Available Accommodations</h3>
          <div className="space-y-4">
            {availableAccommodations.map((acc) => (
              <div
                key={acc.id}
                className="flex items-center justify-between p-4 bg-muted/30 rounded-lg"
              >
                <div>
                  <p className="font-medium">{acc.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {acc.type} • Up to {acc.capacity} guests
                  </p>
                </div>
                <p className="font-medium text-ocean">₱{acc.pricePerNight}/night</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pending Actions */}
      <div className="bg-ocean-light rounded-xl p-6">
        <h3 className="font-display text-lg font-semibold text-ocean mb-4">
          Pending Actions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-card rounded-lg p-4 shadow-sm">
            <p className="text-2xl font-display font-bold text-ocean">
              {dashboardStats.todayCheckIns}
            </p>
            <p className="text-sm text-muted-foreground">Guests awaiting check-in</p>
          </div>
          <div className="bg-card rounded-lg p-4 shadow-sm">
            <p className="text-2xl font-display font-bold text-warning">
              {dashboardStats.pendingPayments}
            </p>
            <p className="text-sm text-muted-foreground">Payments to process</p>
          </div>
          <div className="bg-card rounded-lg p-4 shadow-sm">
            <p className="text-2xl font-display font-bold text-coral">1</p>
            <p className="text-sm text-muted-foreground">Low stock items</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { isManager } = useAuth();

  return isManager ? <ManagerDashboard /> : <StaffDashboard />;
}
