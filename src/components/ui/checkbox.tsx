import * as React from "react"
import * as CheckboxPrimitive from "@radix-ui/react-checkbox"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

/**
 * Checkbox Component based on Modulor Design System (Figma)
 *
 * Sizes: lg (Large), default (Medium), sm (Small)
 *
 * States:
 * - Default (unchecked)
 * - Selected (checked)
 * - Indeterminate
 * - Invalid (red border) - use invalid prop
 * - Disabled
 */

const CheckIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 12 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M10 3L4.5 8.5L2 6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const MinusIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 12 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M2.5 6H9.5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
)

const checkboxVariants = cva(
  "peer shrink-0 rounded-[var(--radius-sm)] border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      size: {
        lg: "h-6 w-6",
        default: "h-5 w-5",
        sm: "h-4 w-4",
      },
      invalid: {
        true: "border-[var(--destructive)] data-[state=checked]:border-[var(--destructive)] data-[state=indeterminate]:border-[var(--destructive)]",
        false: "border-[var(--border)] data-[state=checked]:border-[var(--primary)] data-[state=indeterminate]:border-[var(--primary)]",
      },
    },
    defaultVariants: {
      size: "default",
      invalid: false,
    },
  }
)

const iconSizeMap = {
  lg: "w-4 h-4",
  default: "w-3 h-3",
  sm: "w-2.5 h-2.5",
}

export interface CheckboxProps
  extends Omit<React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>, "size">,
    VariantProps<typeof checkboxVariants> {
  /** Show invalid/error state with red border */
  invalid?: boolean
}

const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  CheckboxProps
>(({ className, size = "default", invalid = false, ...props }, ref) => {
  const iconSize = iconSizeMap[size || "default"]

  return (
    <CheckboxPrimitive.Root
      ref={ref}
      className={cn(
        checkboxVariants({ size, invalid }),
        // Checked/Indeterminate background colors
        invalid
          ? "data-[state=checked]:bg-[var(--destructive)] data-[state=indeterminate]:bg-[var(--destructive)]"
          : "data-[state=checked]:bg-[var(--primary)] data-[state=indeterminate]:bg-[var(--primary)]",
        "data-[state=checked]:text-[var(--primary-foreground)] data-[state=indeterminate]:text-[var(--primary-foreground)]",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator className="flex items-center justify-center text-current">
        {props.checked === "indeterminate" ? (
          <MinusIcon className={iconSize} />
        ) : (
          <CheckIcon className={iconSize} />
        )}
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
})
Checkbox.displayName = CheckboxPrimitive.Root.displayName

export { Checkbox, checkboxVariants }
