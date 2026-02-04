import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const sectionHeaderVariants = cva('flex items-center justify-between', {
  variants: {
    size: {
      sm: 'mb-3',
      default: 'mb-4',
      lg: 'mb-6',
    },
    border: {
      none: '',
      bottom: 'border-b border-[var(--border)] pb-4',
    },
  },
  defaultVariants: {
    size: 'default',
    border: 'none',
  },
});

const titleVariants = cva('font-semibold text-[var(--foreground)]', {
  variants: {
    size: {
      sm: 'text-base',
      default: 'text-lg',
      lg: 'text-xl',
    },
  },
  defaultVariants: {
    size: 'default',
  },
});

export interface SectionHeaderProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof sectionHeaderVariants> {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
  backButton?: React.ReactNode;
}

const SectionHeader = React.forwardRef<HTMLDivElement, SectionHeaderProps>(
  (
    {
      className,
      size,
      border,
      title,
      description,
      actions,
      icon,
      badge,
      backButton,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(sectionHeaderVariants({ size, border }), className)}
        {...props}
      >
        <div className="flex items-center gap-3">
          {backButton}
          {icon && <div className="flex-shrink-0">{icon}</div>}
          <div>
            <div className="flex items-center gap-2">
              <h2 className={cn(titleVariants({ size }))}>{title}</h2>
              {badge}
            </div>
            {description && (
              <p
                className={cn(
                  'text-[var(--muted-foreground)]',
                  size === 'sm' ? 'text-xs' : size === 'lg' ? 'text-base' : 'text-sm'
                )}
              >
                {description}
              </p>
            )}
          </div>
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>
    );
  }
);
SectionHeader.displayName = 'SectionHeader';

export { SectionHeader, sectionHeaderVariants };
