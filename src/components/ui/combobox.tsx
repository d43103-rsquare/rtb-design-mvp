import * as React from "react"
import Check from "@mui/icons-material/Check"
import UnfoldMore from "@mui/icons-material/UnfoldMore"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "./popover"

export interface ComboboxOption {
  value: string
  label: string
  disabled?: boolean
}

/**
 * Combobox Trigger Variants based on Modulor Design System
 *
 * Sizes:
 * - lg: 48px height (Large)
 * - default: 40px height (Medium)
 * - sm: 32px height (Small)
 */
const comboboxTriggerVariants = cva(
  "flex w-full items-center justify-between rounded-[var(--radius-md)] border bg-[var(--background)] text-left font-normal ring-offset-[var(--background)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--ring)] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      size: {
        lg: "h-12 px-4 text-base",
        default: "h-10 px-3 text-sm",
        sm: "h-8 px-3 text-sm",
      },
      error: {
        true: "border-[var(--destructive)] focus:ring-[var(--destructive)]",
        false: "border-[var(--input)]",
      },
    },
    defaultVariants: {
      size: "default",
      error: false,
    },
  }
)

export interface ComboboxProps extends VariantProps<typeof comboboxTriggerVariants> {
  options: ComboboxOption[]
  value?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  searchPlaceholder?: string
  emptyMessage?: string
  className?: string
  disabled?: boolean
}

const Combobox = React.forwardRef<HTMLButtonElement, ComboboxProps>(
  (
    {
      options,
      value,
      onValueChange,
      placeholder = "선택하세요",
      searchPlaceholder = "검색...",
      emptyMessage = "결과가 없습니다.",
      className,
      disabled,
      size,
      error,
    },
    ref
  ) => {
    const [open, setOpen] = React.useState(false)
    const [search, setSearch] = React.useState("")

    const filteredOptions = React.useMemo(() => {
      if (!search) return options
      return options.filter((option) =>
        option.label.toLowerCase().includes(search.toLowerCase())
      )
    }, [options, search])

    const selectedLabel = React.useMemo(() => {
      return options.find((option) => option.value === value)?.label
    }, [options, value])

    // Icon size based on component size
    const iconSize = size === "lg" ? "h-5 w-5" : "h-4 w-4"

    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            ref={ref}
            type="button"
            role="combobox"
            aria-expanded={open}
            disabled={disabled}
            className={cn(
              comboboxTriggerVariants({ size, error }),
              !value && "text-[var(--muted-foreground)]",
              className
            )}
          >
            {selectedLabel || placeholder}
            <UnfoldMore className={cn("ml-2 shrink-0 opacity-50", iconSize)} />
          </button>
        </PopoverTrigger>
        <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0">
          <div className="flex items-center border-b border-[var(--border)] px-3">
            <input
              className="flex h-10 w-full bg-transparent py-3 text-sm outline-none placeholder:text-[var(--muted-foreground)] disabled:cursor-not-allowed disabled:opacity-50"
              placeholder={searchPlaceholder}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="max-h-[300px] overflow-y-auto p-1">
            {filteredOptions.length === 0 ? (
              <div className="py-6 text-center text-sm text-[var(--muted-foreground)]">
                {emptyMessage}
              </div>
            ) : (
              filteredOptions.map((option) => (
                <div
                  key={option.value}
                  onClick={() => {
                    if (!option.disabled) {
                      onValueChange?.(option.value)
                      setOpen(false)
                      setSearch("")
                    }
                  }}
                  className={cn(
                    "relative flex cursor-pointer select-none items-center rounded-[var(--radius-sm)] px-2 py-1.5 text-sm outline-none",
                    "hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)]",
                    option.value === value && "bg-[var(--accent)]",
                    option.disabled && "pointer-events-none opacity-50"
                  )}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      option.value === value ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {option.label}
                </div>
              ))
            )}
          </div>
        </PopoverContent>
      </Popover>
    )
  }
)
Combobox.displayName = "Combobox"

export { Combobox, comboboxTriggerVariants }
