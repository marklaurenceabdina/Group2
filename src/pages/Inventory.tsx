import { useState, useEffect } from 'react';
import { usePageTitle } from '@/hooks/use-page-title';
import { PageHeader } from '@/components/ui/page-header';
import { DataTable } from '@/components/ui/data-table';
import { StatusBadge } from '@/components/ui/status-badge';
import apiClient from '@/lib/apiClient';

interface InventoryItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  minStock: number;
  unit: string;
  lastUpdated: string;
}

const initialInventory: InventoryItem[] = [];
import { useAuth } from '@/contexts/AuthContext';
import { Package, AlertTriangle, Plus, Pencil, Trash2, Edit2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { InventoryFormDialog } from '@/components/inventory/InventoryFormDialog';
import { DeleteConfirmDialog } from '@/components/shared/DeleteConfirmDialog';
import { toast } from '@/components/ui/use-toast';

export default function Inventory() {
  usePageTitle('Inventory');
  const { isManager } = useAuth();
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>(initialInventory);
  const [isLoading, setIsLoading] = useState(true);
  const [formDialogOpen, setFormDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [quantityOnlyMode, setQuantityOnlyMode] = useState(false);

  const lowStockItems = inventoryItems.filter((item) => item.quantity < item.minStock);
  const totalItems = inventoryItems.length;
  const totalValue = inventoryItems.reduce((sum, item) => sum + item.quantity, 0);

  const getStockStatus = (item: InventoryItem) => {
    if (item.quantity < item.minStock) {
      return { status: 'Low Stock', variant: 'occupied' as const };
    }
    if (item.quantity < item.minStock * 1.5) {
      return { status: 'Medium', variant: 'pending' as const };
    }
    return { status: 'Good', variant: 'available' as const };
  };

  const handleAddNew = () => {
    setSelectedItem(null);
    setQuantityOnlyMode(false);
    setFormDialogOpen(true);
  };

  const handleEdit = (item: InventoryItem) => {
    setSelectedItem(item);
    setQuantityOnlyMode(false);
    setFormDialogOpen(true);
  };

  const handleUpdateQuantity = (item: InventoryItem) => {
    setSelectedItem(item);
    setQuantityOnlyMode(true);
    setFormDialogOpen(true);
  };

  const handleDelete = (item: InventoryItem) => {
    setSelectedItem(item);
    setDeleteDialogOpen(true);
  };

  const fetchInventory = async () => {
    try {
      setIsLoading(true);
      const response = await apiClient.get('/inventory');
      const raw = response.data.data || response.data || [];
      const mapped: InventoryItem[] = raw.map((i: any) => ({
        id: i.id,
        name: i.name,
        category: i.category,
        quantity: i.quantity,
        minStock: i.min_stock,
        unit: i.unit,
        lastUpdated: i.last_updated,
      }));
      setInventoryItems(mapped);
    } catch (error) {
      console.error('Failed to fetch inventory', error);
      toast({ title: 'Error', description: 'Could not load inventory' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async (data: Omit<InventoryItem, 'id'> & { id?: string }) => {
    try {
      if (data.id) {
        await apiClient.put(`/inventory/${data.id}`, data);
        toast({ title: 'Inventory updated', description: `${data.name} has been updated.` });
      } else {
        await apiClient.post('/inventory', data);
        toast({ title: 'Item added', description: `${data.name} has been added to inventory.` });
      }
      fetchInventory();
    } catch (error) {
      console.error('Failed to save inventory item', error);
      toast({ title: 'Error', description: 'Could not save inventory item' });
    }
  };

  const handleConfirmDelete = async () => {
    if (selectedItem) {
      try {
        await apiClient.delete(`/inventory/${selectedItem.id}`);
        toast({ title: 'Item deleted', description: `${selectedItem.name} has been removed.` });
        fetchInventory();
      } catch (error) {
        console.error('Failed to delete inventory item', error);
        toast({ title: 'Error', description: 'Could not delete inventory item' });
      }
      setDeleteDialogOpen(false);
      setSelectedItem(null);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Inventory"
        description="Track and manage resort inventory"
        action={
          isManager ? (
            <Button onClick={handleAddNew} className="gradient-ocean text-primary-foreground">
              <Plus className="w-4 h-4 mr-2" />
              Add Item
            </Button>
          ) : undefined
        }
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
        data={inventoryItems}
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
              <div className="flex items-center gap-1">
                {isManager ? (
                  <>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-ocean hover:text-ocean"
                      onClick={() => handleEdit(item)}
                    >
                      <Pencil className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive hover:text-destructive"
                      onClick={() => handleDelete(item)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </>
                ) : (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleUpdateQuantity(item)}
                    className="text-ocean hover:text-ocean"
                  >
                    <Edit2 className="w-4 h-4 mr-1" />
                    Update
                  </Button>
                )}
              </div>
            ),
          },
        ]}
      />

      <InventoryFormDialog
        open={formDialogOpen}
        onOpenChange={setFormDialogOpen}
        item={selectedItem}
        onSave={handleSave}
        quantityOnly={quantityOnlyMode}
      />
      {isManager && (
        <DeleteConfirmDialog
          open={deleteDialogOpen}
          onOpenChange={setDeleteDialogOpen}
          title="Delete Inventory Item"
          itemName={selectedItem?.name}
          onConfirm={handleConfirmDelete}
        />
      )}
    </div>
  );
}
