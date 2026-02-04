import * as React from "react"
import Check from "@mui/icons-material/Check"
import KeyboardArrowDown from "@mui/icons-material/KeyboardArrowDown"
import Search from "@mui/icons-material/Search"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Popover, PopoverContent, PopoverTrigger } from "./popover"

export interface SearchableSelectOption {
  value: string
  label: string
  description?: string
  disabled?: boolean
}

/**
 * SearchableSelect Trigger Variants based on Modulor Design System
 *
 * Sizes:
 * - lg: 48px height (Large)
 * - default: 40px height (Medium)
 * - sm: 32px height (Small)
 */
const searchableSelectTriggerVariants = cva(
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

export interface SearchableSelectProps extends VariantProps<typeof searchableSelectTriggerVariants> {
  options: SearchableSelectOption[]
  value?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  searchPlaceholder?: string
  emptyMessage?: string
  className?: string
  disabled?: boolean
}

const SearchableSelect = React.forwardRef<
  HTMLButtonElement,
  SearchableSelectProps
>(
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
    const inputRef = React.useRef<HTMLInputElement>(null)

    React.useEffect(() => {
      if (open) {
        setTimeout(() => inputRef.current?.focus(), 0)
      } else {
        setSearch("")
      }
    }, [open])

    const filteredOptions = React.useMemo(() => {
      if (!search) return options
      const lowerSearch = search.toLowerCase()
      return options.filter(
        (option) =>
          option.label.toLowerCase().includes(lowerSearch) ||
          option.description?.toLowerCase().includes(lowerSearch)
      )
    }, [options, search])

    const selectedOption = React.useMemo(() => {
      return options.find((option) => option.value === value)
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
              searchableSelectTriggerVariants({ size, error }),
              !value && "text-[var(--muted-foreground)]",
              className
            )}
          >
            <span className="truncate">
              {selectedOption?.label || placeholder}
            </span>
            <KeyboardArrowDown className={cn("ml-2 shrink-0 opacity-50", iconSize)} />
          </button>
        </PopoverTrigger>
        <PopoverContent
          className="w-[var(--radix-popover-trigger-width)] p-0"
          align="start"
        >
          <div className="flex items-center border-b border-[var(--border)] px-3">
            <Search className="mr-2 !h-4 !w-4 shrink-0 opacity-50" />
            <input
              ref={inputRef}
              className="flex h-10 w-full bg-transparent py-3 text-sm outline-none placeholder:text-[var(--muted-foreground)]"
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
                    }
                  }}
                  className={cn(
                    "relative flex cursor-pointer select-none items-center rounded-[var(--radius-sm)] px-2 py-2 text-sm outline-none",
                    "hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)]",
                    option.value === value && "bg-[var(--accent)]",
                    option.disabled && "pointer-events-none opacity-50"
                  )}
                >
                  <div className="flex flex-1 flex-col">
                    <span>{option.label}</span>
                    {option.description && (
                      <span className="text-xs text-[var(--muted-foreground)]">
                        {option.description}
                      </span>
                    )}
                  </div>
                  <Check
                    className={cn(
                      "ml-2 h-4 w-4 shrink-0",
                      option.value === value ? "opacity-100" : "opacity-0"
                    )}
                  />
                </div>
              ))
            )}
          </div>
        </PopoverContent>
      </Popover>
    )
  }
)
SearchableSelect.displayName = "SearchableSelect"

export { SearchableSelect, searchableSelectTriggerVariants }
