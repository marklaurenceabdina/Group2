import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    positive: boolean;
  };
  variant?: 'default' | 'ocean' | 'palm' | 'coral';
  className?: string;
}

const variantStyles = {
  default: 'bg-card',
  ocean: 'bg-ocean-light',
  palm: 'bg-palm-light',
  coral: 'bg-coral-light',
};

const iconVariantStyles = {
  default: 'bg-secondary text-foreground',
  ocean: 'bg-ocean text-primary-foreground',
  palm: 'bg-palm text-accent-foreground',
  coral: 'bg-coral text-primary-foreground',
};

export function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  variant = 'default',
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        'stat-card',
        variantStyles[variant],
        className
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <div
          className={cn(
            'w-12 h-12 rounded-xl flex items-center justify-center',
            iconVariantStyles[variant]
          )}
        >
          <Icon className="w-6 h-6" />
        </div>
        {trend && (
          <span
            className={cn(
              'text-sm font-medium px-2 py-1 rounded-full',
              trend.positive
                ? 'bg-palm-light text-palm'
                : 'bg-coral-light text-coral'
            )}
          >
            {trend.positive ? '+' : '-'}{Math.abs(trend.value)}%
          </span>
        )}
      </div>
      <h3 className="text-sm font-medium text-muted-foreground mb-1">
        {title}
      </h3>
      <p className="text-3xl font-display font-semibold text-foreground">
        {value}
      </p>
      {subtitle && (
        <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>
      )}
    </div>
  );
}
