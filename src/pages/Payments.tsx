import { useState, useEffect } from 'react';
import { usePageTitle } from '@/hooks/use-page-title';
import { PageHeader } from '@/components/ui/page-header';
import { DataTable } from '@/components/ui/data-table';
import { StatusBadge } from '@/components/ui/status-badge';
import apiClient from '@/lib/apiClient';
interface Payment {
  id: string;
  guestName: string;
  reservationId: string;
  amount: number;
  method: 'card' | 'cash' | 'transfer';
  status: 'pending' | 'completed' | 'refunded';
  date: string;
}

const initialPayments: Payment[] = [];
import { useAuth } from '@/contexts/AuthContext';
import { CreditCard, DollarSign, Clock, CheckCircle, Plus, Pencil, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PaymentFormDialog } from '@/components/payments/PaymentFormDialog';
import { DeleteConfirmDialog } from '@/components/shared/DeleteConfirmDialog';
import { toast } from '@/components/ui/use-toast';

export default function Payments() {
  usePageTitle('Payments');
  const { isManager } = useAuth();
  const [payments, setPayments] = useState<Payment[]>(initialPayments);
  const [isLoading, setIsLoading] = useState(true);
  const [formDialogOpen, setFormDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);

  const totalAmount = payments.reduce((sum, p) => sum + p.amount, 0);
  const completedAmount = payments
    .filter((p) => p.status === 'completed')
    .reduce((sum, p) => sum + p.amount, 0);
  const pendingAmount = payments
    .filter((p) => p.status === 'pending')
    .reduce((sum, p) => sum + p.amount, 0);

  const getStatusVariant = (status: Payment['status']) => {
    switch (status) {
      case 'completed': return 'available';
      case 'pending': return 'pending';
      case 'refunded': return 'cancelled';
      default: return 'default';
    }
  };

  const getMethodIcon = (method: Payment['method']) => {
    switch (method) {
      case 'card': return '💳';
      case 'cash': return '💵';
      case 'transfer': return '🏦';
      default: return '💳';
    }
  };

  const handleAddNew = () => {
    setSelectedPayment(null);
    setFormDialogOpen(true);
  };

  const handleEdit = (payment: Payment) => {
    setSelectedPayment(payment);
    setFormDialogOpen(true);
  };

  const handleDelete = (payment: Payment) => {
    setSelectedPayment(payment);
    setDeleteDialogOpen(true);
  };

  const fetchPayments = async () => {
    try {
      setIsLoading(true);
      const response = await apiClient.get('/payments');
      const raw = response.data.data || response.data || [];
      const mapped: Payment[] = raw.map((p: any) => ({
        id: p.id,
        guestName: p.guest_name,
        reservationId: p.reservation_id,
        amount: p.amount,
        method: p.method,
        status: p.status,
        date: p.date,
      }));
      setPayments(mapped);
    } catch (error) {
      console.error('Failed to fetch payments', error);
      toast({ title: 'Error', description: 'Could not load payments' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async (data: Omit<Payment, 'id'> & { id?: string }) => {
    try {
      if (data.id) {
        await apiClient.put(`/payments/${data.id}`, data);
        toast({ title: 'Payment updated', description: `Payment for ${data.guestName} has been updated.` });
      } else {
        await apiClient.post('/payments', data);
        toast({ title: 'Payment recorded', description: `Payment for ${data.guestName} has been recorded.` });
      }
      fetchPayments();
    } catch (error) {
      console.error('Failed to save payment', error);
      toast({ title: 'Error', description: 'Could not save payment' });
    }
  };

  const handleConfirmDelete = async () => {
    if (selectedPayment) {
      try {
        await apiClient.delete(`/payments/${selectedPayment.id}`);
        toast({ title: 'Payment deleted', description: `Payment ${selectedPayment.id} has been removed.` });
        fetchPayments();
      } catch (error) {
        console.error('Failed to delete payment', error);
        toast({ title: 'Error', description: 'Could not delete payment' });
      }
      setDeleteDialogOpen(false);
      setSelectedPayment(null);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Payments"
        description={isManager ? 'Manage transactions and income' : 'Record and view payments'}
        action={
          <Button onClick={handleAddNew} className="gradient-ocean text-primary-foreground">
            <Plus className="w-4 h-4 mr-2" />
            Record Payment
          </Button>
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
          {
            key: 'actions',
            header: 'Actions',
            render: (item) => (
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" className="h-8 w-8 text-ocean hover:text-ocean" onClick={() => handleEdit(item)}>
                  <Pencil className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => handleDelete(item)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ),
          },
        ]}
      />

      <PaymentFormDialog
        open={formDialogOpen}
        onOpenChange={setFormDialogOpen}
        payment={selectedPayment}
        onSave={handleSave}
      />
      <DeleteConfirmDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        title="Delete Payment"
        itemName={selectedPayment ? `Payment ${selectedPayment.id} (₱${selectedPayment.amount.toLocaleString()})` : ''}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
