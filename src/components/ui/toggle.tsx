import * as React from "react"
import * as SwitchPrimitive from "@radix-ui/react-switch"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

/**
 * Toggle (Switch) Component based on Modulor Design System (Figma)
 *
 * Sizes: default (Medium), sm (Small)
 *
 * States:
 * - Off/On (unchecked/checked)
 * - Hover
 * - Focused
 * - Disabled
 */

const toggleVariants = cva(
  "peer inline-flex shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-[var(--primary)] data-[state=unchecked]:bg-[var(--muted)]",
  {
    variants: {
      size: {
        default: "h-6 w-11",
        sm: "h-5 w-9",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
)

const thumbSizeMap = {
  default: "h-5 w-5 data-[state=checked]:translate-x-5",
  sm: "h-4 w-4 data-[state=checked]:translate-x-4",
}

export interface ToggleProps
  extends Omit<React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root>, "size">,
    VariantProps<typeof toggleVariants> {}

const Toggle = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitive.Root>,
  ToggleProps
>(({ className, size = "default", ...props }, ref) => {
  const thumbSize = thumbSizeMap[size || "default"]

  return (
    <SwitchPrimitive.Root
      className={cn(toggleVariants({ size }), className)}
      {...props}
      ref={ref}
    >
      <SwitchPrimitive.Thumb
        className={cn(
          "pointer-events-none block rounded-full bg-white shadow-lg ring-0 transition-transform data-[state=unchecked]:translate-x-0",
          thumbSize
        )}
      />
    </SwitchPrimitive.Root>
  )
})
Toggle.displayName = SwitchPrimitive.Root.displayName

export { Toggle, toggleVariants }
