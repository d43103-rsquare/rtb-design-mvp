import * as React from "react"
import { cn } from "@/lib/utils"
import { Spinner } from "./spinner"

export interface ProcessOverlayProps
  extends React.HTMLAttributes<HTMLDivElement> {
  isVisible?: boolean
  message?: string
}

const ProcessOverlay = React.forwardRef<HTMLDivElement, ProcessOverlayProps>(
  ({ className, isVisible = false, message, ...props }, ref) => {
    if (!isVisible) return null

    return (
      <div
        ref={ref}
        className={cn(
          "fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/50 backdrop-blur-sm",
          "animate-in fade-in-0",
          className
        )}
        role="status"
        aria-live="polite"
        {...props}
      >
        <div className="flex flex-col items-center gap-4 rounded-[var(--radius-lg)] bg-[var(--background)] p-8 shadow-lg">
          <Spinner size="xl" />
          {message && (
            <p className="text-sm font-medium text-[var(--foreground)]">
              {message}
            </p>
          )}
        </div>
      </div>
    )
  }
)
ProcessOverlay.displayName = "ProcessOverlay"

export { ProcessOverlay }
