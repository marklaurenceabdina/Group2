import { usePageTitle } from '@/hooks/use-page-title';
import { PageHeader } from '@/components/ui/page-header';
import { StatCard } from '@/components/ui/stat-card';
import { DollarSign, TrendingUp, CalendarDays, Percent, Users, Building2 } from 'lucide-react';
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
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

// Default analytics data
const analyticsStats = {
  totalIncome: 0,
  monthlyIncome: 0,
  occupancyRate: 0,
  totalReservations: 0,
};

// Mock data for charts
const revenueData = [
  { month: 'Jan', revenue: 42500, target: 40000 },
  { month: 'Feb', revenue: 38200, target: 40000 },
  { month: 'Mar', revenue: 51000, target: 45000 },
  { month: 'Apr', revenue: 48700, target: 45000 },
  { month: 'May', revenue: 55200, target: 50000 },
  { month: 'Jun', revenue: 62000, target: 55000 },
];

const reservationsData = [
  { month: 'Jan', bookings: 45 },
  { month: 'Feb', bookings: 38 },
  { month: 'Mar', bookings: 52 },
  { month: 'Apr', bookings: 48 },
  { month: 'May', bookings: 58 },
  { month: 'Jun', bookings: 65 },
];

const serviceBreakdown = [
  { name: 'Spa', value: 35, color: 'hsl(187, 72%, 39%)' },
  { name: 'Dining', value: 28, color: 'hsl(158, 64%, 40%)' },
  { name: 'Adventure', value: 20, color: 'hsl(38, 92%, 50%)' },
  { name: 'Wellness', value: 17, color: 'hsl(16, 85%, 60%)' },
];

const accommodationRevenue = [
  { type: 'Villa', revenue: 68000 },
  { type: 'Suite', revenue: 42000 },
  { type: 'Bungalow', revenue: 28000 },
  { type: 'Room', revenue: 18800 },
];

export default function Analytics() {
  usePageTitle('Analytics');
  return (
    <div className="space-y-8">
      <PageHeader
        title="Analytics & Reports"
        description="Comprehensive insights into resort performance"
      />

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Revenue"
          value={`₱${analyticsStats.totalIncome.toLocaleString()}`}
          icon={DollarSign}
          trend={{ value: 15.3, positive: true }}
          variant="ocean"
        />
        <StatCard
          title="Monthly Revenue"
          value={`₱${analyticsStats.monthlyIncome.toLocaleString()}`}
          icon={TrendingUp}
          trend={{ value: 8.2, positive: true }}
          variant="palm"
        />
        <StatCard
          title="Avg. Occupancy"
          value={`${analyticsStats.occupancyRate}%`}
          icon={Percent}
          trend={{ value: 5.1, positive: true }}
        />
        <StatCard
          title="Total Reservations"
          value={analyticsStats.totalReservations}
          icon={CalendarDays}
          subtitle="This quarter"
        />
      </div>

      {/* Revenue Trend */}
      <div className="bg-card rounded-xl shadow-resort border border-border/50 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="font-display text-xl font-semibold">Revenue Overview</h3>
            <p className="text-sm text-muted-foreground">Monthly revenue vs target</p>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-ocean" />
              <span className="text-muted-foreground">Revenue</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-muted-foreground" />
              <span className="text-muted-foreground">Target</span>
            </div>
          </div>
        </div>
        <div className="h-80">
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
              <Line
                type="monotone"
                dataKey="target"
                stroke="hsl(220, 10%, 70%)"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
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

      {/* Two Column Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Reservation Trends */}
        <div className="bg-card rounded-xl shadow-resort border border-border/50 p-6">
          <div className="mb-6">
            <h3 className="font-display text-lg font-semibold">Reservation Trends</h3>
            <p className="text-sm text-muted-foreground">Monthly booking volume</p>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={reservationsData}>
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
                <Bar dataKey="bookings" fill="hsl(158, 64%, 40%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Service Revenue Breakdown */}
        <div className="bg-card rounded-xl shadow-resort border border-border/50 p-6">
          <div className="mb-6">
            <h3 className="font-display text-lg font-semibold">Service Revenue</h3>
            <p className="text-sm text-muted-foreground">Revenue by category</p>
          </div>
          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={serviceBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {serviceBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(40, 30%, 99%)',
                    border: '1px solid hsl(35, 20%, 88%)',
                    borderRadius: '8px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-4">
            {serviceBreakdown.map((item) => (
              <div key={item.name} className="flex items-center gap-2 text-sm">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-muted-foreground">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Accommodation Revenue */}
      <div className="bg-card rounded-xl shadow-resort border border-border/50 p-6">
        <div className="mb-6">
          <h3 className="font-display text-lg font-semibold">Revenue by Accommodation Type</h3>
          <p className="text-sm text-muted-foreground">Total revenue breakdown</p>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={accommodationRevenue} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(35, 20%, 88%)" />
              <XAxis type="number" stroke="hsl(220, 10%, 45%)" fontSize={12} />
              <YAxis type="category" dataKey="type" stroke="hsl(220, 10%, 45%)" fontSize={12} width={80} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(40, 30%, 99%)',
                  border: '1px solid hsl(35, 20%, 88%)',
                  borderRadius: '8px',
                }}
                formatter={(value: number) => [`₱${value.toLocaleString()}`, 'Revenue']}
              />
              <Bar dataKey="revenue" fill="hsl(187, 72%, 39%)" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
