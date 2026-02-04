import * as React from "react"
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

/**
 * Radio Component based on Modulor Design System (Figma)
 *
 * Sizes: lg (Large), default (Medium), sm (Small)
 *
 * States:
 * - Default (unselected)
 * - Selected
 * - Invalid (red border) - use invalid prop
 * - Disabled
 */

const RadioGroup = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root>
>(({ className, ...props }, ref) => {
  return (
    <RadioGroupPrimitive.Root
      className={cn("grid gap-2", className)}
      {...props}
      ref={ref}
    />
  )
})
RadioGroup.displayName = RadioGroupPrimitive.Root.displayName

const radioItemVariants = cva(
  "aspect-square rounded-full border transition-colors text-[var(--primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      size: {
        lg: "h-6 w-6",
        default: "h-5 w-5",
        sm: "h-4 w-4",
      },
      invalid: {
        true: "border-[var(--destructive)] data-[state=checked]:border-[var(--destructive)]",
        false: "border-[var(--border)] data-[state=checked]:border-[var(--primary)]",
      },
    },
    defaultVariants: {
      size: "default",
      invalid: false,
    },
  }
)

const indicatorSizeMap = {
  lg: "h-3.5 w-3.5",
  default: "h-2.5 w-2.5",
  sm: "h-2 w-2",
}

export interface RadioGroupItemProps
  extends Omit<React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item>, "size">,
    VariantProps<typeof radioItemVariants> {
  invalid?: boolean
}

const RadioGroupItem = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Item>,
  RadioGroupItemProps
>(({ className, size = "default", invalid = false, ...props }, ref) => {
  const indicatorSize = indicatorSizeMap[size || "default"]

  return (
    <RadioGroupPrimitive.Item
      ref={ref}
      className={cn(radioItemVariants({ size, invalid }), className)}
      {...props}
    >
      <RadioGroupPrimitive.Indicator className="flex items-center justify-center">
        <div
          className={cn(
            "rounded-full",
            indicatorSize,
            invalid ? "bg-[var(--destructive)]" : "bg-[var(--primary)]"
          )}
        />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  )
})
RadioGroupItem.displayName = RadioGroupPrimitive.Item.displayName

export { RadioGroup, RadioGroupItem, radioItemVariants }
