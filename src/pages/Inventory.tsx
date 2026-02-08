import { useState } from 'react';
import { PageHeader } from '@/components/ui/page-header';
import { DataTable } from '@/components/ui/data-table';
import { StatusBadge } from '@/components/ui/status-badge';
import { inventory, InventoryItem } from '@/data/mockData';
import { useAuth } from '@/contexts/AuthContext';
import { Package, AlertTriangle, Edit2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';

export default function Inventory() {
  const { isManager } = useAuth();
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);
  const [newQuantity, setNewQuantity] = useState('');

  const lowStockItems = inventory.filter((item) => item.quantity < item.minStock);
  const totalItems = inventory.length;
  const totalValue = inventory.reduce((sum, item) => sum + item.quantity, 0);

  const getStockStatus = (item: InventoryItem) => {
    if (item.quantity < item.minStock) {
      return { status: 'Low Stock', variant: 'occupied' as const };
    }
    if (item.quantity < item.minStock * 1.5) {
      return { status: 'Medium', variant: 'pending' as const };
    }
    return { status: 'Good', variant: 'available' as const };
  };

  const handleUpdateQuantity = () => {
    // In a real app, this would update the database
    console.log('Updating quantity for', editingItem?.id, 'to', newQuantity);
    setEditingItem(null);
    setNewQuantity('');
  };

  return (
    <div className="space-y-8">
      <PageHeader
        title="Inventory"
        description="Track and manage resort inventory"
      />

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card rounded-xl shadow-resort border border-border/50 p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-ocean-light flex items-center justify-center">
              <Package className="w-6 h-6 text-ocean" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Items</p>
              <p className="text-2xl font-display font-semibold">{totalItems}</p>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-xl shadow-resort border border-border/50 p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-palm-light flex items-center justify-center">
              <Package className="w-6 h-6 text-palm" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Stock Units</p>
              <p className="text-2xl font-display font-semibold">{totalValue.toLocaleString()}</p>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-xl shadow-resort border border-border/50 p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-coral-light flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-coral" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Low Stock Alerts</p>
              <p className="text-2xl font-display font-semibold text-coral">
                {lowStockItems.length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Low Stock Alert */}
      {lowStockItems.length > 0 && (
        <div className="bg-coral-light rounded-xl p-4 flex items-center gap-4">
          <AlertTriangle className="w-5 h-5 text-coral flex-shrink-0" />
          <div>
            <p className="font-medium text-coral">Low Stock Alert</p>
            <p className="text-sm text-coral/80">
              {lowStockItems.map((i) => i.name).join(', ')} need restocking
            </p>
          </div>
        </div>
      )}

      {/* Inventory Table */}
      <DataTable
        data={inventory}
        columns={[
          { key: 'id', header: 'ID' },
          { key: 'name', header: 'Item Name' },
          { key: 'category', header: 'Category' },
          {
            key: 'quantity',
            header: 'Quantity',
            render: (item) => (
              <span className="font-medium">
                {item.quantity} {item.unit}
              </span>
            ),
          },
          {
            key: 'minStock',
            header: 'Min Stock',
            render: (item) => `${item.minStock} ${item.unit}`,
          },
          {
            key: 'status',
            header: 'Status',
            render: (item) => {
              const { status, variant } = getStockStatus(item);
              return <StatusBadge status={status} variant={variant} />;
            },
          },
          { key: 'lastUpdated', header: 'Last Updated' },
          {
            key: 'actions',
            header: 'Actions',
            render: (item) => (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setEditingItem(item);
                  setNewQuantity(item.quantity.toString());
                }}
                className="text-ocean hover:text-ocean"
              >
                <Edit2 className="w-4 h-4 mr-1" />
                Update
              </Button>
            ),
          },
        ]}
      />

      {/* Edit Dialog */}
      <Dialog open={!!editingItem} onOpenChange={() => setEditingItem(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display">Update Quantity</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div>
              <p className="font-medium">{editingItem?.name}</p>
              <p className="text-sm text-muted-foreground">
                Current: {editingItem?.quantity} {editingItem?.unit}
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="quantity">New Quantity</Label>
              <Input
                id="quantity"
                type="number"
                value={newQuantity}
                onChange={(e) => setNewQuantity(e.target.value)}
                className="input-resort"
              />
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setEditingItem(null)}>
                Cancel
              </Button>
              <Button
                onClick={handleUpdateQuantity}
                className="gradient-ocean text-primary-foreground"
              >
                Update
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
