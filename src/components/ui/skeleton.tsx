import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

/**
 * Skeleton Component based on Modulor Design System
 *
 * Shapes:
 * - rectangle: Default rectangular shape with rounded corners
 * - circle: Circular shape for avatars
 * - text: Text-like shape with smaller height for simulating text lines
 *
 * Sizes (preset dimensions):
 * - sm: Small preset
 * - default: Default preset
 * - lg: Large preset
 * - full: Full width
 */
const skeletonVariants = cva(
  "animate-pulse bg-[var(--muted)]",
  {
    variants: {
      shape: {
        rectangle: "rounded-[var(--radius-md)]",
        circle: "rounded-full",
        text: "rounded-[var(--radius-sm)]",
      },
      size: {
        sm: "",
        default: "",
        lg: "",
        full: "w-full",
      },
    },
    compoundVariants: [
      // Rectangle presets
      { shape: "rectangle", size: "sm", className: "h-16 w-24" },
      { shape: "rectangle", size: "default", className: "h-24 w-32" },
      { shape: "rectangle", size: "lg", className: "h-32 w-48" },
      // Circle presets
      { shape: "circle", size: "sm", className: "h-8 w-8" },
      { shape: "circle", size: "default", className: "h-10 w-10" },
      { shape: "circle", size: "lg", className: "h-12 w-12" },
      // Text presets (lines)
      { shape: "text", size: "sm", className: "h-3 w-24" },
      { shape: "text", size: "default", className: "h-4 w-full" },
      { shape: "text", size: "lg", className: "h-5 w-full" },
    ],
    defaultVariants: {
      shape: "rectangle",
      size: "default",
    },
  }
)

export interface SkeletonProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof skeletonVariants> {}

function Skeleton({
  className,
  shape,
  size,
  ...props
}: SkeletonProps) {
  return (
    <div
      className={cn(skeletonVariants({ shape, size }), className)}
      {...props}
    />
  )
}

export { Skeleton, skeletonVariants }
