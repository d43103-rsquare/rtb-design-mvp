import * as React from "react"
import Check from "@mui/icons-material/Check"
import { cn } from "@/lib/utils"

export interface OptionListItem {
  value: string
  label: string
  description?: string
  disabled?: boolean
}

export interface OptionListProps extends React.HTMLAttributes<HTMLDivElement> {
  options: OptionListItem[]
  value?: string | string[]
  onValueChange?: (value: string | string[]) => void
  multiple?: boolean
}

const OptionList = React.forwardRef<HTMLDivElement, OptionListProps>(
  (
    { className, options, value, onValueChange, multiple = false, ...props },
    ref
  ) => {
    const isSelected = (optionValue: string) => {
      if (Array.isArray(value)) {
        return value.includes(optionValue)
      }
      return value === optionValue
    }

    const handleSelect = (optionValue: string) => {
      if (!onValueChange) return

      if (multiple) {
        const currentValue = Array.isArray(value) ? value : []
        if (currentValue.includes(optionValue)) {
          onValueChange(currentValue.filter((v) => v !== optionValue))
        } else {
          onValueChange([...currentValue, optionValue])
        }
      } else {
        onValueChange(optionValue)
      }
    }

    return (
      <div
        ref={ref}
        role="listbox"
        aria-multiselectable={multiple}
        className={cn(
          "w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--background)] p-1",
          className
        )}
        {...props}
      >
        {options.map((option) => (
          <div
            key={option.value}
            role="option"
            aria-selected={isSelected(option.value)}
            aria-disabled={option.disabled}
            tabIndex={option.disabled ? -1 : 0}
            onClick={() => !option.disabled && handleSelect(option.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                !option.disabled && handleSelect(option.value)
              }
            }}
            className={cn(
              "relative flex cursor-pointer select-none items-center rounded-[var(--radius-sm)] px-3 py-2 text-sm outline-none transition-colors",
              "hover:bg-[var(--accent)] focus:bg-[var(--accent)]",
              isSelected(option.value) && "bg-[var(--accent)]",
              option.disabled && "pointer-events-none opacity-50"
            )}
          >
            <div className="flex flex-1 flex-col gap-0.5">
              <span className="font-medium">{option.label}</span>
              {option.description && (
                <span className="text-xs text-[var(--muted-foreground)]">
                  {option.description}
                </span>
              )}
            </div>
            {isSelected(option.value) && (
              <Check className="!h-4 !w-4 text-[var(--primary)]" />
            )}
          </div>
        ))}
      </div>
    )
  }
)
OptionList.displayName = "OptionList"

export { OptionList }
