import { cn } from '@/lib/utils';

type BadgeVariant = 'available' | 'occupied' | 'pending' | 'confirmed' | 'cancelled' | 'completed' | 'default';

interface StatusBadgeProps {
  status: string;
  variant?: BadgeVariant;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  available: 'bg-palm-light text-palm',
  occupied: 'bg-coral-light text-coral',
  pending: 'bg-warning/10 text-warning',
  confirmed: 'bg-ocean-light text-ocean',
  cancelled: 'bg-destructive/10 text-destructive',
  completed: 'bg-palm-light text-palm',
  default: 'bg-secondary text-secondary-foreground',
};

export function StatusBadge({ status, variant = 'default', className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium capitalize',
        variantStyles[variant],
        className
      )}
    >
      {status}
    </span>
  );
}
