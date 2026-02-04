import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import ErrorOutline from "@mui/icons-material/ErrorOutline"
import CheckCircle from "@mui/icons-material/CheckCircle"
import Info from "@mui/icons-material/Info"
import Warning from "@mui/icons-material/Warning"
import Close from "@mui/icons-material/Close"
import { cn } from "@/lib/utils"

/**
 * Section Message Component based on Modulor Design System (Figma)
 *
 * Variants: default (Neutral), info, success, warning, error (Danger)
 * Sizes: lg (Large), default (Medium), sm (Small)
 */
const sectionMessageVariants = cva(
  "relative flex w-full gap-3 rounded-[var(--radius-md)] border",
  {
    variants: {
      variant: {
        default: "border-[var(--border)] bg-[var(--background)]",
        info: "border-[var(--color-info)]/30 bg-[var(--color-info)]/10 text-[var(--color-info)]",
        success: "border-[var(--color-success)]/30 bg-[var(--color-success)]/10 text-[var(--color-success)]",
        warning: "border-[var(--color-warning)]/30 bg-[var(--color-warning)]/10 text-[var(--color-warning)]",
        error: "border-[var(--destructive)]/30 bg-[var(--destructive)]/10 text-[var(--destructive)]",
      },
      size: {
        lg: "p-5",
        default: "p-4",
        sm: "p-3",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const iconMap = {
  default: Info,
  info: Info,
  success: CheckCircle,
  warning: Warning,
  error: ErrorOutline,
}

export interface SectionMessageProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof sectionMessageVariants> {
  title?: string
  dismissible?: boolean
  onDismiss?: () => void
}

const SectionMessage = React.forwardRef<HTMLDivElement, SectionMessageProps>(
  (
    {
      className,
      variant = "default",
      size,
      title,
      dismissible,
      onDismiss,
      children,
      ...props
    },
    ref
  ) => {
    const Icon = iconMap[variant || "default"]

    return (
      <div
        ref={ref}
        role="alert"
        className={cn(sectionMessageVariants({ variant, size }), className)}
        {...props}
      >
        <Icon className="!h-5 !w-5 shrink-0" />
        <div className="flex-1">
          {title && (
            <h5 className="mb-1 font-medium leading-none tracking-tight">
              {title}
            </h5>
          )}
          <div className="text-sm [&_p]:leading-relaxed">{children}</div>
        </div>
        {dismissible && (
          <button
            type="button"
            onClick={onDismiss}
            className="absolute right-2 top-2 rounded-[var(--radius-sm)] p-1 opacity-70 hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
          >
            <Close className="!h-4 !w-4" />
            <span className="sr-only">Dismiss</span>
          </button>
        )}
      </div>
    )
  }
)
SectionMessage.displayName = "SectionMessage"

export { SectionMessage, sectionMessageVariants }
