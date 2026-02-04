import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

/**
 * Spinner Component based on Modulor Design System (Figma)
 *
 * Sizes (from Figma):
 * - extra (size-extra): 16px - Smallest spinner for inline use
 * - medium (size-medium): 24px - Default size
 * - large (size-large): 40px - Larger prominent spinner
 * - extra-large (size-extra-large): 64px - Full page loading
 */
const spinnerVariants = cva(
  "animate-spin rounded-full border-2 border-current border-t-transparent",
  {
    variants: {
      size: {
        // Figma naming: size-extra (16px)
        extra: "h-4 w-4",
        sm: "h-4 w-4", // alias for backwards compatibility
        // Figma naming: size-medium (24px)
        medium: "h-6 w-6",
        default: "h-6 w-6", // alias for backwards compatibility
        // Figma naming: size-large (40px)
        large: "h-10 w-10",
        lg: "h-10 w-10", // alias for backwards compatibility
        // Figma naming: size-extra-large (64px)
        "extra-large": "h-16 w-16",
        xl: "h-16 w-16", // alias for backwards compatibility
      },
      variant: {
        default: "text-[var(--primary)]",
        secondary: "text-[var(--muted-foreground)]",
        white: "text-white",
      },
    },
    defaultVariants: {
      size: "medium",
      variant: "default",
    },
  }
)

export interface SpinnerProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof spinnerVariants> {}

const Spinner = React.forwardRef<HTMLDivElement, SpinnerProps>(
  ({ className, size, variant, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(spinnerVariants({ size, variant }), className)}
        role="status"
        aria-label="Loading"
        {...props}
      />
    )
  }
)
Spinner.displayName = "Spinner"

export { Spinner, spinnerVariants }
