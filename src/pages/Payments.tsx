import { useState } from 'react';
import { PageHeader } from '@/components/ui/page-header';
import { DataTable } from '@/components/ui/data-table';
import { StatusBadge } from '@/components/ui/status-badge';
import { payments, Payment } from '@/data/mockData';
import { useAuth } from '@/contexts/AuthContext';
import { CreditCard, DollarSign, Clock, CheckCircle, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function Payments() {
  const { isManager } = useAuth();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const totalAmount = payments.reduce((sum, p) => sum + p.amount, 0);
  const completedAmount = payments
    .filter((p) => p.status === 'completed')
    .reduce((sum, p) => sum + p.amount, 0);
  const pendingAmount = payments
    .filter((p) => p.status === 'pending')
    .reduce((sum, p) => sum + p.amount, 0);

  const getStatusVariant = (status: Payment['status']) => {
    switch (status) {
      case 'completed':
        return 'available';
      case 'pending':
        return 'pending';
      case 'refunded':
        return 'cancelled';
      default:
        return 'default';
    }
  };

  const getMethodIcon = (method: Payment['method']) => {
    switch (method) {
      case 'card':
        return '💳';
      case 'cash':
        return '💵';
      case 'transfer':
        return '🏦';
      default:
        return '💳';
    }
  };

  return (
    <div className="space-y-8">
      <PageHeader
        title="Payments"
        description={isManager ? 'Manage transactions and income' : 'Record and view payments'}
        action={
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gradient-ocean text-primary-foreground">
                <Plus className="w-4 h-4 mr-2" />
                Record Payment
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle className="font-display">Record New Payment</DialogTitle>
              </DialogHeader>
              <form className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="reservation">Reservation ID</Label>
                  <Input id="reservation" placeholder="RES001" className="input-resort" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="amount">Amount</Label>
                    <Input id="amount" type="number" placeholder="0.00" className="input-resort" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="method">Payment Method</Label>
                    <Select>
                      <SelectTrigger className="input-resort">
                        <SelectValue placeholder="Select method" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="card">Card</SelectItem>
                        <SelectItem value="cash">Cash</SelectItem>
                        <SelectItem value="transfer">Bank Transfer</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="flex justify-end gap-3 pt-4">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="gradient-ocean text-primary-foreground">
                    Record Payment
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        }
      />

      {/* Stats - Manager sees income breakdown */}
      {isManager && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card rounded-xl shadow-resort border border-border/50 p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-ocean-light flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-ocean" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Transactions</p>
                <p className="text-2xl font-display font-semibold text-ocean">
                  ₱{totalAmount.toLocaleString()}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-card rounded-xl shadow-resort border border-border/50 p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-palm-light flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-palm" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Completed</p>
                <p className="text-2xl font-display font-semibold text-palm">
                  ₱{completedAmount.toLocaleString()}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-card rounded-xl shadow-resort border border-border/50 p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center">
                <Clock className="w-6 h-6 text-warning" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl font-display font-semibold text-warning">
                  ₱{pendingAmount.toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Staff: Simple pending count */}
      {!isManager && (
        <div className="bg-warning/10 rounded-xl p-4 flex items-center gap-4">
          <Clock className="w-5 h-5 text-warning flex-shrink-0" />
          <div>
            <p className="font-medium text-warning">Pending Payments</p>
            <p className="text-sm text-warning/80">
              {payments.filter((p) => p.status === 'pending').length} payments awaiting processing
            </p>
          </div>
        </div>
      )}

      {/* Payments Table */}
      <DataTable
        data={payments}
        columns={[
          { key: 'id', header: 'Payment ID' },
          { key: 'guestName', header: 'Guest' },
          { key: 'reservationId', header: 'Reservation' },
          {
            key: 'amount',
            header: 'Amount',
            render: (item) => (
              <span className="font-semibold text-ocean">
                ₱{item.amount.toLocaleString()}
              </span>
            ),
          },
          {
            key: 'method',
            header: 'Method',
            render: (item) => (
              <span className="flex items-center gap-2">
                <span>{getMethodIcon(item.method)}</span>
                <span className="capitalize">{item.method}</span>
              </span>
            ),
          },
          {
            key: 'status',
            header: 'Status',
            render: (item) => (
              <StatusBadge status={item.status} variant={getStatusVariant(item.status)} />
            ),
          },
          { key: 'date', header: 'Date' },
        ]}
      />
    </div>
  );
}
