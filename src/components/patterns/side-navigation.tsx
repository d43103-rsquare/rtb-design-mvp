import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown';
import ChevronRight from '@mui/icons-material/ChevronRight';
import type { SvgIconComponent } from '@mui/icons-material';

const sideNavVariants = cva('flex flex-col bg-[var(--card)]', {
  variants: {
    variant: {
      default: 'border-r border-[var(--border)]',
      floating: 'rounded-lg border border-[var(--border)] shadow-sm',
    },
    size: {
      default: 'w-64',
      compact: 'w-56',
      wide: 'w-72',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'default',
  },
});

export interface SideNavItem {
  id: string;
  label: string;
  href?: string;
  icon?: SvgIconComponent;
  active?: boolean;
  badge?: string | number;
  children?: SideNavItem[];
  disabled?: boolean;
}

export interface SideNavSection {
  title?: string;
  items: SideNavItem[];
}

export interface SideNavigationProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof sideNavVariants> {
  sections: SideNavSection[];
  header?: React.ReactNode;
  footer?: React.ReactNode;
  onItemClick?: (item: SideNavItem) => void;
  collapsed?: boolean;
}

const SideNavItemComponent = ({
  item,
  depth = 0,
  collapsed,
  onItemClick,
}: {
  item: SideNavItem;
  depth?: number;
  collapsed?: boolean;
  onItemClick?: (item: SideNavItem) => void;
}) => {
  const [expanded, setExpanded] = React.useState(
    item.children?.some((child) => child.active) || false
  );
  const hasChildren = item.children && item.children.length > 0;
  const Icon = item.icon;

  const handleClick = (e: React.MouseEvent) => {
    if (hasChildren) {
      e.preventDefault();
      setExpanded(!expanded);
    } else {
      onItemClick?.(item);
    }
  };

  const itemContent = (
    <>
      {Icon && <Icon className={cn('h-5 w-5 flex-shrink-0', collapsed && 'mx-auto')} />}
      {!collapsed && (
        <>
          <span className="flex-1 truncate">{item.label}</span>
          {item.badge && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--color-primary-100)] px-1.5 text-xs font-medium text-[var(--color-primary-700)]">
              {item.badge}
            </span>
          )}
          {hasChildren && (
            <span className="ml-auto">
              {expanded ? (
                <KeyboardArrowDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
            </span>
          )}
        </>
      )}
    </>
  );

  const itemClassName = cn(
    'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
    depth > 0 && 'ml-4 pl-6',
    item.active
      ? 'bg-[var(--color-primary-50)] text-[var(--color-primary-700)]'
      : 'text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]',
    item.disabled && 'pointer-events-none opacity-50',
    collapsed && 'justify-center px-2'
  );

  return (
    <div>
      {item.href && !hasChildren ? (
        <a href={item.href} className={itemClassName} onClick={handleClick}>
          {itemContent}
        </a>
      ) : (
        <button type="button" className={cn(itemClassName, 'w-full')} onClick={handleClick}>
          {itemContent}
        </button>
      )}
      {hasChildren && expanded && !collapsed && (
        <div className="mt-1 space-y-1">
          {item.children?.map((child) => (
            <SideNavItemComponent
              key={child.id}
              item={child}
              depth={depth + 1}
              onItemClick={onItemClick}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const SideNavigation = React.forwardRef<HTMLElement, SideNavigationProps>(
  (
    {
      className,
      variant,
      size,
      sections,
      header,
      footer,
      onItemClick,
      collapsed = false,
      ...props
    },
    ref
  ) => {
    return (
      <nav
        ref={ref}
        className={cn(
          sideNavVariants({ variant, size: collapsed ? 'compact' : size }),
          collapsed && 'w-16',
          className
        )}
        {...props}
      >
        {header && (
          <div className={cn('border-b border-[var(--border)] p-4', collapsed && 'p-2')}>{header}</div>
        )}

        <div className="flex-1 overflow-y-auto p-4">
          {sections.map((section, sectionIndex) => (
            <div key={sectionIndex} className={cn(sectionIndex > 0 && 'mt-6')}>
              {section.title && !collapsed && (
                <h3 className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
                  {section.title}
                </h3>
              )}
              <div className="space-y-1">
                {section.items.map((item) => (
                  <SideNavItemComponent
                    key={item.id}
                    item={item}
                    collapsed={collapsed}
                    onItemClick={onItemClick}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {footer && (
          <div className={cn('border-t border-[var(--border)] p-4', collapsed && 'p-2')}>{footer}</div>
        )}
      </nav>
    );
  }
);
SideNavigation.displayName = 'SideNavigation';

export { SideNavigation, sideNavVariants };
