import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import Close from "@mui/icons-material/Close"
import { cn } from "@/lib/utils"

/**
 * Badge Component based on Modulor Design System (Figma)
 *
 * Shapes:
 * - circle: Pill/rounded-full shape
 * - square: Slightly rounded corners
 *
 * Types (via children or props):
 * - Dot: With dot indicator (use dot prop)
 * - Text: Text only (default)
 * - Close: With close button (use onClose prop)
 *
 * Colors: purple, green, gray, red, blue, yellow, teal, white
 *
 * Sizes: lg (Large), default (Medium), sm (Small)
 */
const badgeVariants = cva(
  "inline-flex items-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--ring)] focus:ring-offset-2",
  {
    variants: {
      variant: {
        // Color variants based on Figma Modulor Design System
        purple: "bg-[var(--color-primary-100)] text-[var(--color-primary-800)] dark:bg-[var(--color-primary-900)]/30 dark:text-[var(--color-primary-300)]",
        green: "bg-[var(--color-green-100)] text-[var(--color-green-800)] dark:bg-[var(--color-green-900)]/30 dark:text-[var(--color-green-300)]",
        gray: "bg-[var(--color-gray-100)] text-[var(--color-gray-800)] dark:bg-[var(--color-gray-800)] dark:text-[var(--color-gray-300)]",
        red: "bg-[var(--color-red-100)] text-[var(--color-red-800)] dark:bg-[var(--color-red-900)]/30 dark:text-[var(--color-red-300)]",
        blue: "bg-[var(--color-blue-100)] text-[var(--color-blue-800)] dark:bg-[var(--color-blue-900)]/30 dark:text-[var(--color-blue-300)]",
        yellow: "bg-[var(--color-yellow-100)] text-[var(--color-yellow-800)] dark:bg-[var(--color-yellow-900)]/30 dark:text-[var(--color-yellow-300)]",
        teal: "bg-[var(--color-tertiary-100)] text-[var(--color-tertiary-800)] dark:bg-[var(--color-tertiary-900)]/30 dark:text-[var(--color-tertiary-300)]",
        white: "bg-white text-[var(--color-gray-800)] border border-[var(--color-gray-200)] dark:bg-[var(--color-gray-900)] dark:text-[var(--color-gray-100)] dark:border-[var(--color-gray-700)]",
        // Semantic variants
        default: "bg-[var(--primary)] text-[var(--primary-foreground)]",
        secondary: "bg-[var(--secondary)] text-[var(--secondary-foreground)]",
        destructive: "bg-[var(--destructive)] text-[var(--destructive-foreground)]",
        success: "bg-[var(--color-success)] text-white",
        warning: "bg-[var(--color-warning)] text-[var(--color-gray-900)]",
        info: "bg-[var(--color-info)] text-white",
        outline: "border border-[var(--border)] text-[var(--foreground)] bg-transparent",
      },
      shape: {
        circle: "rounded-full",
        square: "rounded-[var(--radius-sm)]",
      },
      size: {
        // Large: px=12px, py=4px, font=14px (from Figma Dev Mode)
        lg: "px-3 py-1 text-sm gap-1.5",
        // Medium (default): px=12px, py=2px, font=14px (from Figma Dev Mode)
        default: "px-3 py-0.5 text-sm gap-1",
        // Small: px=8px, py=2px, font=12px (from Figma Dev Mode)
        sm: "px-2 py-0.5 text-xs gap-1",
      },
    },
    defaultVariants: {
      variant: "default",
      shape: "circle",
      size: "default",
    },
  }
)

// Dot color mapping based on badge variant (using Modulor Design System)
const dotColorMap: Record<string, string> = {
  purple: "bg-[var(--color-primary-500)]",
  green: "bg-[var(--color-green-500)]",
  gray: "bg-[var(--color-gray-500)]",
  red: "bg-[var(--color-red-500)]",
  blue: "bg-[var(--color-blue-500)]",
  yellow: "bg-[var(--color-yellow-500)]",
  teal: "bg-[var(--color-tertiary-500)]",
  white: "bg-[var(--color-gray-400)]",
  default: "bg-[var(--primary-foreground)]",
  secondary: "bg-[var(--secondary-foreground)]",
  destructive: "bg-[var(--destructive-foreground)]",
  success: "bg-white",
  warning: "bg-[var(--color-gray-900)]",
  info: "bg-white",
  outline: "bg-[var(--foreground)]",
}

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  /** Show dot indicator */
  dot?: boolean
  /** Show close button (alias for providing onClose) */
  closable?: boolean
  /** Close button click handler - if provided, shows close button */
  onClose?: (e: React.MouseEvent) => void
}

function Badge({
  className,
  variant = "default",
  shape,
  size,
  dot,
  closable,
  onClose,
  children,
  ...props
}: BadgeProps) {
  const dotSize = size === "lg" ? "h-2 w-2" : "h-1.5 w-1.5"
  const closeSize = size === "lg" ? "h-4 w-4" : "h-3 w-3"
  const dotColor = dotColorMap[variant || "default"] || dotColorMap.default
  const showClose = closable || onClose

  return (
    <div
      className={cn(badgeVariants({ variant, shape, size }), className)}
      {...props}
    >
      {dot && (
        <span className={cn("rounded-full", dotSize, dotColor)} />
      )}
      {children}
      {showClose && (
        <button
          type="button"
          onClick={onClose}
          className="ml-0.5 -mr-1 rounded-full p-0.5 hover:bg-black/10 dark:hover:bg-white/10 focus:outline-none"
          aria-label="Remove"
        >
          <Close className={closeSize} />
        </button>
      )}
    </div>
  )
}

export { Badge, badgeVariants }
