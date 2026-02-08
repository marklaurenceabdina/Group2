import { useState } from 'react';
import { usePageTitle } from '@/hooks/use-page-title';
import { PageHeader } from '@/components/ui/page-header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { customers as initialCustomers, Customer } from '@/data/mockData';
import { Plus, Search, Mail, Phone, Pencil, Trash2 } from 'lucide-react';
import { CustomerFormDialog } from '@/components/customers/CustomerFormDialog';
import { DeleteConfirmDialog } from '@/components/shared/DeleteConfirmDialog';
import { toast } from '@/components/ui/use-toast';

export default function Customers() {
  usePageTitle('Customers');
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [searchQuery, setSearchQuery] = useState('');
  const [formDialogOpen, setFormDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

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

  const handleSave = (data: Omit<Customer, 'id'> & { id?: string }) => {
    if (data.id) {
      setCustomers((prev) =>
        prev.map((c) => (c.id === data.id ? { ...c, ...data } as Customer : c))
      );
      toast({ title: 'Customer updated', description: `${data.name} has been updated.` });
    } else {
      const newCustomer: Customer = {
        ...data,
        id: `CUST${String(customers.length + 1).padStart(3, '0')}`,
      } as Customer;
      setCustomers((prev) => [...prev, newCustomer]);
      toast({ title: 'Customer added', description: `${data.name} has been added.` });
    }
  };

  const handleConfirmDelete = () => {
    if (selectedCustomer) {
      setCustomers((prev) => prev.filter((c) => c.id !== selectedCustomer.id));
      toast({ title: 'Customer deleted', description: `${selectedCustomer.name} has been removed.` });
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
