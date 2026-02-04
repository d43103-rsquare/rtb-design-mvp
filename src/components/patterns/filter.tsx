import * as React from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import Search from '@mui/icons-material/Search';
import Close from '@mui/icons-material/Close';
import FilterList from '@mui/icons-material/FilterList';
import Refresh from '@mui/icons-material/Refresh';

export interface FilterOption {
  value: string;
  label: string;
}

export interface FilterField {
  id: string;
  label: string;
  type: 'text' | 'select' | 'date';
  placeholder?: string;
  options?: FilterOption[];
}

export interface FilterProps extends React.HTMLAttributes<HTMLDivElement> {
  fields: FilterField[];
  values: Record<string, string>;
  onValuesChange: (values: Record<string, string>) => void;
  onSearch?: () => void;
  onReset?: () => void;
  showSearchButton?: boolean;
  showResetButton?: boolean;
  searchButtonText?: string;
  resetButtonText?: string;
  layout?: 'horizontal' | 'vertical';
}

const Filter = React.forwardRef<HTMLDivElement, FilterProps>(
  (
    {
      className,
      fields,
      values,
      onValuesChange,
      onSearch,
      onReset,
      showSearchButton = true,
      showResetButton = true,
      searchButtonText = '검색',
      resetButtonText = '초기화',
      layout = 'horizontal',
      ...props
    },
    ref
  ) => {
    const handleValueChange = (fieldId: string, value: string) => {
      onValuesChange({ ...values, [fieldId]: value });
    };

    const handleReset = () => {
      const resetValues = fields.reduce((acc, field) => ({ ...acc, [field.id]: '' }), {});
      onValuesChange(resetValues);
      onReset?.();
    };

    const activeFilterCount = Object.values(values).filter((v) => v && v.trim() !== '').length;

    return (
      <div
        ref={ref}
        className={cn(
          'rounded-lg border border-[var(--border)] bg-[var(--card)] p-4',
          layout === 'horizontal' ? 'space-y-4' : 'space-y-4',
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FilterList className="h-4 w-4 text-[var(--muted-foreground)]" />
            <span className="text-sm font-medium text-[var(--foreground)]">필터</span>
            {activeFilterCount > 0 && (
              <Badge variant="secondary" size="sm">
                {activeFilterCount}
              </Badge>
            )}
          </div>
        </div>

        <div
          className={cn(
            layout === 'horizontal'
              ? 'grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
              : 'flex flex-col gap-4'
          )}
        >
          {fields.map((field) => (
            <div key={field.id} className="space-y-1.5">
              <label className="text-sm font-medium text-[var(--foreground)]">{field.label}</label>
              {field.type === 'text' && (
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted-foreground)]" />
                  <Input
                    type="text"
                    placeholder={field.placeholder}
                    value={values[field.id] || ''}
                    onChange={(e) => handleValueChange(field.id, e.target.value)}
                    className="pl-9"
                  />
                </div>
              )}
              {field.type === 'select' && field.options && (
                <Select
                  value={values[field.id] || ''}
                  onValueChange={(value) => handleValueChange(field.id, value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder={field.placeholder || '선택'} />
                  </SelectTrigger>
                  <SelectContent>
                    {field.options.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
              {field.type === 'date' && (
                <Input
                  type="date"
                  value={values[field.id] || ''}
                  onChange={(e) => handleValueChange(field.id, e.target.value)}
                />
              )}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-[var(--border)] pt-4">
          {showResetButton && (
            <Button variant="outline" size="sm" onClick={handleReset}>
              <Refresh className="mr-1.5 h-4 w-4" />
              {resetButtonText}
            </Button>
          )}
          {showSearchButton && (
            <Button size="sm" onClick={onSearch}>
              <Search className="mr-1.5 h-4 w-4" />
              {searchButtonText}
            </Button>
          )}
        </div>
      </div>
    );
  }
);
Filter.displayName = 'Filter';

// Active Filters Display
export interface ActiveFiltersProps extends React.HTMLAttributes<HTMLDivElement> {
  filters: { id: string; label: string; value: string }[];
  onRemove: (id: string) => void;
  onClearAll?: () => void;
}

const ActiveFilters = React.forwardRef<HTMLDivElement, ActiveFiltersProps>(
  ({ className, filters, onRemove, onClearAll, ...props }, ref) => {
    if (filters.length === 0) return null;

    return (
      <div ref={ref} className={cn('flex flex-wrap items-center gap-2', className)} {...props}>
        <span className="text-sm text-[var(--muted-foreground)]">적용된 필터:</span>
        {filters.map((filter) => (
          <Badge key={filter.id} variant="secondary" className="gap-1">
            <span className="font-medium">{filter.label}:</span>
            <span>{filter.value}</span>
            <button
              type="button"
              onClick={() => onRemove(filter.id)}
              className="ml-1 hover:text-[var(--foreground)]"
            >
              <Close className="h-3 w-3" />
            </button>
          </Badge>
        ))}
        {onClearAll && filters.length > 1 && (
          <Button variant="ghost" size="sm" onClick={onClearAll} className="h-6 px-2 text-xs">
            전체 해제
          </Button>
        )}
      </div>
    );
  }
);
ActiveFilters.displayName = 'ActiveFilters';

export { Filter, ActiveFilters };
