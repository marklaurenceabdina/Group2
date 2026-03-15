import { useState, useEffect } from 'react';
import { usePageTitle } from '@/hooks/use-page-title';
import { PageHeader } from '@/components/ui/page-header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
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

// initial array replaced by API fetch
const initialCustomers: Customer[] = [];
import apiClient from '@/lib/apiClient';
import { Plus, Search, Mail, Phone, Pencil, Trash2 } from 'lucide-react';
import { CustomerFormDialog } from '@/components/customers/CustomerFormDialog';
import { DeleteConfirmDialog } from '@/components/shared/DeleteConfirmDialog';
import { toast } from '@/components/ui/use-toast';

export default function Customers() {
  usePageTitle('Customers');
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [formDialogOpen, setFormDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  // Fetch customers when page mounts
  useEffect(() => {
    fetchCustomers();
  }, []);

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddNew = () => {
    setSelectedCustomer(null);
    setFormDialogOpen(true);
  };

  const handleEdit = (customer: Customer) => {
    setSelectedCustomer(customer);
    setFormDialogOpen(true);
  };

  const handleDelete = (customer: Customer) => {
    setSelectedCustomer(customer);
    setDeleteDialogOpen(true);
  };

  const fetchCustomers = async () => {
    try {
      setIsLoading(true);
      const response = await apiClient.get('/customers');
      const raw = response.data.data || response.data || [];
      const mapped: Customer[] = raw.map((c: any) => ({
        id: c.id,
        name: c.name,
        email: c.email,
        phone: c.phone,
        nationality: c.nationality,
        totalStays: c.total_stays,
        totalSpent: c.total_spent,
        lastVisit: c.last_visit,
      }));
      setCustomers(mapped);
    } catch (error) {
      console.error('Failed to fetch customers', error);
      const errResp = (error as any)?.response?.data;
      const serverMessage = errResp?.message || 'Could not load customers from API';
      toast({ title: 'Error', description: serverMessage });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async (data: Omit<Customer, 'id'> & { id?: string }) => {
    try {
      if (data.id) {
        await apiClient.put(`/customers/${data.id}`, data);
        toast({ title: 'Customer updated', description: `${data.name} has been updated.` });
      } else {
        await apiClient.post('/customers', data);
        toast({ title: 'Customer added', description: `${data.name} has been added.` });
      }
      fetchCustomers();
    } catch (error) {
      console.error('Failed to save customer', error);
      // Try to show useful server-side validation or error message
      const errResp = (error as any)?.response?.data;
      const serverMessage = errResp?.message || errResp?.errors && Object.values(errResp.errors).flat().join(', ');
      toast({ title: 'Error', description: serverMessage || 'Could not save customer' });
    }
  };

  const handleConfirmDelete = async () => {
    if (selectedCustomer) {
      try {
        await apiClient.delete(`/customers/${selectedCustomer.id}`);
        toast({ title: 'Customer deleted', description: `${selectedCustomer.name} has been removed.` });
        fetchCustomers();
      } catch (error) {
        console.error('Failed to delete customer', error);
        toast({ title: 'Error', description: 'Could not delete customer' });
      }
      setDeleteDialogOpen(false);
      setSelectedCustomer(null);
    }
  };

  return (
    <div className="space-y-8">
      <PageHeader
        title="Customers"
        description="Manage guest information and history"
        action={
          <Button onClick={handleAddNew} className="gradient-ocean text-primary-foreground">
            <Plus className="w-4 h-4 mr-2" />
            Add Customer
          </Button>
        }
      />
      {isLoading && <div className="text-center py-8">Loading...</div>}

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search customers..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 input-resort"
        />
      </div>

      {/* Customer Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCustomers.map((customer) => (
          <div
            key={customer.id}
            className="bg-card rounded-xl shadow-resort border border-border/50 p-6 hover-lift group relative"
          >
            {/* Action buttons */}
            <div className="absolute top-4 right-4 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button
                size="icon"
                variant="ghost"
                className="h-8 w-8 text-ocean hover:text-ocean"
                onClick={() => handleEdit(customer)}
              >
                <Pencil className="w-4 h-4" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                className="h-8 w-8 text-destructive hover:text-destructive"
                onClick={() => handleDelete(customer)}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>

            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-full gradient-ocean flex items-center justify-center text-primary-foreground font-medium">
                {customer.name.split(' ').map((n) => n[0]).join('')}
              </div>
              <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                {customer.id}
              </span>
            </div>
            <h3 className="font-display text-lg font-semibold mb-1">{customer.name}</h3>
            <p className="text-sm text-muted-foreground mb-4">{customer.nationality}</p>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="w-4 h-4" />
                <span className="truncate">{customer.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="w-4 h-4" />
                <span>{customer.phone}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-border flex justify-between text-sm">
              <div>
                <p className="text-muted-foreground">Total Stays</p>
                <p className="font-semibold">{customer.totalStays}</p>
              </div>
              <div className="text-right">
                <p className="text-muted-foreground">Total Spent</p>
                <p className="font-semibold text-ocean">₱{customer.totalSpent.toLocaleString()}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredCustomers.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          No customers found matching your search.
        </div>
      )}

      <CustomerFormDialog
        open={formDialogOpen}
        onOpenChange={setFormDialogOpen}
        customer={selectedCustomer}
        onSave={handleSave}
      />
      <DeleteConfirmDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        title="Delete Customer"
        itemName={selectedCustomer?.name}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
