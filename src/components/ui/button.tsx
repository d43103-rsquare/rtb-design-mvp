import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import CircularProgress from "@mui/icons-material/AutorenewRounded"

/**
 * Button Variants based on Modulor Design System (Figma)
 *
 * Sizes (from Figma Button Specifications - 2025-01-20 verified):
 * - lg (Large): 48px height, 16px padding, 24px icon, 8px gap
 * - default (Medium): 38px height, 16px padding, 20px icon, 6px gap
 * - sm (Small): 32px height, 12px padding, 18px icon, 6px gap
 * - xs (XSmall): 24px height, 12px padding, 16px icon, 6px gap
 *
 * With Icon Padding (from Figma):
 * - lg: left 12px, gap 8px, right 16px
 * - default: left 12px, gap 6px, right 16px
 * - sm: left 8px, gap 6px, right 12px
 * - xs: left 8px, gap 6px, right 12px
 *
 * Variants (from Figma Button Variants):
 * - default (Primary/CTA): Main action button
 * - outline: Primary color border, transparent background
 * - secondary: Secondary filled button
 * - secondary-outline: Secondary color border
 * - tertiary: Text only, no background
 * - destructive: Destructive action filled
 * - destructive-outline: Destructive color border
 * - ghost: Subtle hover state only
 * - link: Underlined text link style
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        // Primary/CTA - Main action button
        default:
          "bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)] active:bg-[var(--primary-700,var(--primary-hover))]",
        // Primary Outline
        outline:
          "border border-[var(--primary)] text-[var(--primary)] bg-transparent hover:bg-[var(--primary)]/10 active:bg-[var(--primary)]/20",
        // Secondary filled
        secondary:
          "bg-[var(--secondary)] text-[var(--secondary-foreground)] hover:bg-[var(--secondary-hover)] active:bg-[var(--color-gray-300,var(--secondary-hover))]",
        // Secondary Outline
        "secondary-outline":
          "border border-[var(--border)] text-[var(--foreground)] bg-transparent hover:bg-[var(--accent)] active:bg-[var(--color-gray-200,var(--accent))]",
        // Tertiary - Text only
        tertiary:
          "text-[var(--foreground)] bg-transparent hover:bg-[var(--accent)] active:bg-[var(--color-gray-200,var(--accent))]",
        // Destructive filled
        destructive:
          "bg-[var(--destructive)] text-[var(--destructive-foreground)] hover:bg-[var(--destructive)]/90 active:bg-[var(--destructive)]/80",
        // Destructive Outline
        "destructive-outline":
          "border border-[var(--destructive)] text-[var(--destructive)] bg-transparent hover:bg-[var(--destructive)]/10 active:bg-[var(--destructive)]/20",
        // Ghost - Minimal styling
        ghost:
          "text-[var(--foreground)] hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)] active:bg-[var(--color-gray-200,var(--accent))]",
        // Link style
        link:
          "text-[var(--primary)] underline-offset-4 hover:underline",
      },
      size: {
        // Large: 48px height, 16px padding, 8px gap (Figma verified)
        lg: "h-12 px-4 gap-2 text-base rounded-[var(--radius-lg)]",
        // Medium (default): 38px height, 16px padding, 6px gap (Figma verified)
        default: "h-[38px] px-4 gap-1.5 text-sm rounded-[var(--radius-md)]",
        // Small: 32px height, 12px padding, 6px gap (Figma verified)
        sm: "h-8 px-3 gap-1.5 text-sm rounded-[var(--radius-sm)]",
        // XSmall: 24px height, 12px padding, 6px gap (Figma verified)
        xs: "h-6 px-3 gap-1.5 text-xs rounded-[var(--radius-xs)]",
        // Icon buttons (square) - matching radius per size
        "icon-lg": "h-12 w-12 rounded-[var(--radius-lg)]",
        "icon-md": "h-[38px] w-[38px] rounded-[var(--radius-md)]",
        "icon-sm": "h-8 w-8 rounded-[var(--radius-sm)]",
        "icon-xs": "h-6 w-6 rounded-[var(--radius-xs)]",
        // Legacy icon size (alias for icon-md)
        icon: "h-[38px] w-[38px] rounded-[var(--radius-md)]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  /** Left icon element (from Figma icon-left) */
  leftIcon?: React.ReactNode
  /** Right icon element (from Figma icon-right) */
  rightIcon?: React.ReactNode
  /** Loading state - shows spinner and disables button */
  loading?: boolean
  /** Density mode (from Figma density prop) */
  density?: "default" | "compact"
}

// Icon size mapping based on button size (Figma verified 2025-01-20)
const iconSizeMap: Record<string, string> = {
  lg: "h-6 w-6",           // 24px
  default: "h-5 w-5",      // 20px
  sm: "h-[18px] w-[18px]", // 18px
  xs: "h-4 w-4",           // 16px
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      leftIcon,
      rightIcon,
      loading = false,
      density = "default",
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    // Density adjustments (compact reduces padding)
    const densityClass = density === "compact" ? "px-1" : ""

    // Get icon size based on button size
    const iconSize = iconSizeMap[size || "default"] || "h-4 w-4"

    // If asChild, use Slot and don't render icon wrapper
    if (asChild) {
      return (
        <Slot
          className={cn(buttonVariants({ variant, size, className }), densityClass)}
          ref={ref}
          {...props}
        />
      )
    }

    return (
      <button
        className={cn(buttonVariants({ variant, size, className }), densityClass)}
        ref={ref}
        disabled={disabled || loading}
        {...props}
      >
        {/* Loading spinner (replaces left icon when loading) */}
        {loading ? (
          <CircularProgress className={cn(iconSize, "animate-spin")} />
        ) : (
          leftIcon && <span className={cn("inline-flex items-center justify-center flex-shrink-0", iconSize, "[&>svg]:!h-full [&>svg]:!w-full")}>{leftIcon}</span>
        )}

        {/* Button label */}
        {children}

        {/* Right icon (hidden when loading) */}
        {!loading && rightIcon && (
          <span className={cn("inline-flex items-center justify-center flex-shrink-0", iconSize, "[&>svg]:!h-full [&>svg]:!w-full")}>{rightIcon}</span>
        )}
      </button>
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
