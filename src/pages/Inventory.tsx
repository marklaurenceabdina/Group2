import { useState } from 'react';
import { usePageTitle } from '@/hooks/use-page-title';
import { PageHeader } from '@/components/ui/page-header';
import { DataTable } from '@/components/ui/data-table';
import { StatusBadge } from '@/components/ui/status-badge';
import { inventory as initialInventory, InventoryItem } from '@/data/mockData';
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

  const handleSave = (data: Omit<InventoryItem, 'id'> & { id?: string }) => {
    if (data.id) {
      setInventoryItems((prev) =>
        prev.map((i) => (i.id === data.id ? { ...i, ...data } as InventoryItem : i))
      );
      toast({ title: 'Inventory updated', description: `${data.name} has been updated.` });
    } else {
      const newItem: InventoryItem = {
        ...data,
        id: `INV${String(inventoryItems.length + 1).padStart(3, '0')}`,
      } as InventoryItem;
      setInventoryItems((prev) => [...prev, newItem]);
      toast({ title: 'Item added', description: `${data.name} has been added to inventory.` });
    }
  };

  const handleConfirmDelete = () => {
    if (selectedItem) {
      setInventoryItems((prev) => prev.filter((i) => i.id !== selectedItem.id));
      toast({ title: 'Item deleted', description: `${selectedItem.name} has been removed.` });
      setDeleteDialogOpen(false);
      setSelectedItem(null);
    }
  };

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
