import * as React from "react"
import { cn } from "@/lib/utils"

/**
 * Blanket Component based on Modulor Design System (Figma)
 *
 * Used with Modal/Popup to create an overlay background.
 *
 * Specifications (from Figma Guidelines):
 * - Background: Grayscale-900 (#1A1C20) at 70% opacity
 * - Click outside to close (configurable)
 * - Z-index: Above content, below modal
 */
export interface BlanketProps extends React.HTMLAttributes<HTMLDivElement> {
  isOpen?: boolean
  onClose?: () => void
}

const Blanket = React.forwardRef<HTMLDivElement, BlanketProps>(
  ({ className, isOpen = false, onClose, children, ...props }, ref) => {
    if (!isOpen) return null

    return (
      <div
        ref={ref}
        className={cn(
          // Figma: Layer-overlay, Grayscale-900 (#1A1C20) at 70% opacity
          "fixed inset-0 z-50 bg-[var(--color-gray-900)]/70 transition-opacity",
          isOpen ? "animate-in fade-in-0" : "animate-out fade-out-0",
          className
        )}
        onClick={onClose}
        aria-hidden="true"
        {...props}
      >
        {children}
      </div>
    )
  }
)
Blanket.displayName = "Blanket"

export { Blanket }
