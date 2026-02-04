import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const supportingTextVariants = cva("text-sm", {
  variants: {
    variant: {
      default: "text-[var(--muted-foreground)]",
      error: "text-[var(--destructive)]",
      success: "text-[var(--color-success)]",
      warning: "text-[var(--color-warning)]",
    },
  },
  defaultVariants: {
    variant: "default",
  },
})

export interface SupportingTextProps
  extends React.HTMLAttributes<HTMLParagraphElement>,
    VariantProps<typeof supportingTextVariants> {}

const SupportingText = React.forwardRef<
  HTMLParagraphElement,
  SupportingTextProps
>(({ className, variant, ...props }, ref) => {
  return (
    <p
      ref={ref}
      className={cn(supportingTextVariants({ variant }), className)}
      {...props}
    />
  )
})
SupportingText.displayName = "SupportingText"

export { SupportingText, supportingTextVariants }
