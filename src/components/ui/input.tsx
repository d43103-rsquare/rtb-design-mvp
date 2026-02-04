import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

/**
 * Input Component based on Modulor Design System (Figma)
 *
 * Sizes (from Figma Specifications - aligned with Button 2025-01-20):
 * - lg (Large): 48px height, 16px padding, 24px icon
 * - default (Medium): 38px height, 16px padding, 20px icon
 * - sm (Small): 32px height, 12px padding, 18px icon
 *
 * Variants:
 * - Default input
 * - With left icon
 * - With right icon
 * - With unit/suffix
 * - Error/Invalid state
 * - Read-only state
 * - Disabled state
 */

const inputVariants = cva(
  "flex w-full border bg-transparent transition-colors file:border-0 file:bg-transparent file:font-medium placeholder:text-[var(--muted-foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      size: {
        // Large: 48px height, 16px padding (Figma verified)
        lg: "h-12 px-4 py-3 text-base rounded-[var(--radius-lg)]",
        // Medium (default): 38px height, 16px padding (Figma verified)
        default: "h-[38px] px-4 py-2 text-sm rounded-[var(--radius-md)]",
        // Small: 32px height, 12px padding (Figma verified)
        sm: "h-8 px-3 py-1.5 text-sm rounded-[var(--radius-sm)]",
      },
      variant: {
        default: "border-[var(--input)] focus-visible:ring-[var(--ring)]",
        error: "border-[var(--destructive)] focus-visible:ring-[var(--destructive)]",
      },
    },
    defaultVariants: {
      size: "default",
      variant: "default",
    },
  }
)

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
    VariantProps<typeof inputVariants> {
  /** Show error/invalid state */
  error?: boolean
  /** Icon to display on the left side */
  leftIcon?: React.ReactNode
  /** Icon to display on the right side */
  rightIcon?: React.ReactNode
  /** Unit/suffix text to display (e.g., "원", "kg", "%") */
  unit?: string
  /** Wrapper className for the input container */
  wrapperClassName?: string
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type,
      size,
      variant,
      error,
      leftIcon,
      rightIcon,
      unit,
      wrapperClassName,
      ...props
    },
    ref
  ) => {
    const finalVariant = error ? "error" : variant

    // If no icons or unit, render simple input
    if (!leftIcon && !rightIcon && !unit) {
      return (
        <input
          type={type}
          className={cn(inputVariants({ size, variant: finalVariant }), className)}
          ref={ref}
          {...props}
        />
      )
    }

    // Render input with wrapper for icons/unit (Figma verified 2025-01-20)
    const iconSize = size === "lg" ? "h-6 w-6" : size === "sm" ? "h-[18px] w-[18px]" : "h-5 w-5"
    const leftPadding = size === "lg" ? "pl-12" : size === "sm" ? "pl-10" : "pl-11"
    const rightPadding = size === "lg" ? "pr-12" : size === "sm" ? "pr-10" : "pr-11"

    return (
      <div
        className={cn(
          "relative flex items-center",
          wrapperClassName
        )}
      >
        {leftIcon && (
          <div className={cn(
            "absolute left-3 flex items-center justify-center text-[var(--muted-foreground)] [&>svg]:!h-full [&>svg]:!w-full",
            iconSize
          )}>
            {leftIcon}
          </div>
        )}
        <input
          type={type}
          className={cn(
            inputVariants({ size, variant: finalVariant }),
            leftIcon && leftPadding,
            (rightIcon || unit) && rightPadding,
            className
          )}
          ref={ref}
          {...props}
        />
        {(rightIcon || unit) && (
          <div className={cn(
            "absolute right-3 flex items-center justify-center",
            unit ? `text-[var(--muted-foreground)] ${size === "sm" ? "text-xs" : "text-sm"}` : cn("text-[var(--muted-foreground)] [&>svg]:!h-full [&>svg]:!w-full", iconSize)
          )}>
            {unit || rightIcon}
          </div>
        )}
      </div>
    )
  }
)
Input.displayName = "Input"

export { Input, inputVariants }
