import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

/**
 * Textarea Component based on Modulor Design System (Figma)
 *
 * Sizes (aligned with Input/Button 2025-01-20):
 * - lg (Large): radius-lg, 16px padding
 * - default (Medium): radius-md, 16px padding
 *
 * States:
 * - Default
 * - Error/Invalid
 * - Disabled
 * - Read-only
 */

const textareaVariants = cva(
  "flex w-full border bg-transparent transition-colors placeholder:text-[var(--muted-foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-y",
  {
    variants: {
      size: {
        // Large: radius-lg, 16px padding (Figma verified)
        lg: "min-h-[120px] px-4 py-3 text-base rounded-[var(--radius-lg)]",
        // Medium (default): radius-md, 16px padding (Figma verified)
        default: "min-h-[80px] px-4 py-2 text-sm rounded-[var(--radius-md)]",
      },
      variant: {
        default: "border-[var(--input)] focus-visible:ring-[var(--ring)]",
        error: "border-[var(--destructive)] focus-visible:ring-[var(--destructive)]",
        success: "border-[var(--color-success)] focus-visible:ring-[var(--color-success)]",
      },
    },
    defaultVariants: {
      size: "default",
      variant: "default",
    },
  }
)

export interface TextareaProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "size">,
    VariantProps<typeof textareaVariants> {
  /** Show error/invalid state */
  error?: boolean
  /** Show success state */
  success?: boolean
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, size, variant, error, success, ...props }, ref) => {
    const finalVariant = error ? "error" : success ? "success" : variant

    return (
      <textarea
        className={cn(textareaVariants({ size, variant: finalVariant }), className)}
        ref={ref}
        {...props}
      />
    )
  }
)
Textarea.displayName = "Textarea"

export { Textarea, textareaVariants }
