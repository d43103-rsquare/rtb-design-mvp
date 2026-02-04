import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

/**
 * FormLabel Component based on Modulor Design System (Figma)
 *
 * Sizes: lg (Large), default (Medium), sm (Small)
 *
 * States:
 * - Default
 * - Required (with asterisk)
 * - Error (red text)
 * - Disabled
 */

const formLabelVariants = cva(
  "font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
  {
    variants: {
      size: {
        lg: "text-base",
        default: "text-sm",
        sm: "text-xs",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
)

export interface FormLabelProps
  extends React.LabelHTMLAttributes<HTMLLabelElement>,
    VariantProps<typeof formLabelVariants> {
  required?: boolean
  error?: boolean
}

const FormLabel = React.forwardRef<HTMLLabelElement, FormLabelProps>(
  ({ className, size, required, error, children, ...props }, ref) => {
    return (
      <label
        ref={ref}
        className={cn(
          formLabelVariants({ size }),
          error && "text-[var(--destructive)]",
          className
        )}
        {...props}
      >
        {children}
        {required && (
          <span className="ml-1 text-[var(--destructive)]" aria-hidden="true">
            *
          </span>
        )}
      </label>
    )
  }
)
FormLabel.displayName = "FormLabel"

export { FormLabel, formLabelVariants }
