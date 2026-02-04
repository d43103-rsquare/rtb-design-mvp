import * as React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import Close from '@mui/icons-material/Close';
import ArrowBack from '@mui/icons-material/ArrowBack';

const SidePanelRoot = DialogPrimitive.Root;
const SidePanelTrigger = DialogPrimitive.Trigger;
const SidePanelPortal = DialogPrimitive.Portal;
const SidePanelClose = DialogPrimitive.Close;

const SidePanelOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      'fixed inset-0 z-50 bg-black/50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
      className
    )}
    {...props}
  />
));
SidePanelOverlay.displayName = 'SidePanelOverlay';

const sidePanelContentVariants = cva(
  'fixed z-50 gap-4 bg-[var(--card)] shadow-lg transition ease-in-out data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:duration-300 data-[state=open]:duration-500',
  {
    variants: {
      side: {
        left: 'inset-y-0 left-0 h-full border-r border-[var(--border)] data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left',
        right: 'inset-y-0 right-0 h-full border-l border-[var(--border)] data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right',
      },
      size: {
        sm: 'w-80',
        default: 'w-96',
        lg: 'w-[480px]',
        xl: 'w-[640px]',
        full: 'w-screen',
      },
    },
    defaultVariants: {
      side: 'right',
      size: 'default',
    },
  }
);

export interface SidePanelContentProps
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>,
    VariantProps<typeof sidePanelContentVariants> {}

const SidePanelContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  SidePanelContentProps
>(({ className, side, size, children, ...props }, ref) => (
  <SidePanelPortal>
    <SidePanelOverlay />
    <DialogPrimitive.Content
      ref={ref}
      className={cn(sidePanelContentVariants({ side, size }), className)}
      {...props}
    >
      {children}
    </DialogPrimitive.Content>
  </SidePanelPortal>
));
SidePanelContent.displayName = 'SidePanelContent';

const SidePanelHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    showCloseButton?: boolean;
    showBackButton?: boolean;
    onBack?: () => void;
  }
>(({ className, children, showCloseButton = true, showBackButton = false, onBack, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      'flex items-center justify-between border-b border-[var(--border)] px-6 py-4',
      className
    )}
    {...props}
  >
    <div className="flex items-center gap-3">
      {showBackButton && (
        <Button variant="ghost" size="icon" onClick={onBack} className="h-8 w-8">
          <ArrowBack className="h-4 w-4" />
        </Button>
      )}
      <div className="flex flex-col">{children}</div>
    </div>
    {showCloseButton && (
      <SidePanelClose asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <Close className="h-4 w-4" />
          <span className="sr-only">닫기</span>
        </Button>
      </SidePanelClose>
    )}
  </div>
));
SidePanelHeader.displayName = 'SidePanelHeader';

const SidePanelTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn('text-lg font-semibold text-[var(--foreground)]', className)}
    {...props}
  />
));
SidePanelTitle.displayName = 'SidePanelTitle';

const SidePanelDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn('text-sm text-[var(--muted-foreground)]', className)}
    {...props}
  />
));
SidePanelDescription.displayName = 'SidePanelDescription';

const SidePanelBody = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('flex-1 overflow-y-auto p-6', className)} {...props} />
  )
);
SidePanelBody.displayName = 'SidePanelBody';

const SidePanelFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'flex items-center justify-end gap-2 border-t border-[var(--border)] px-6 py-4',
        className
      )}
      {...props}
    />
  )
);
SidePanelFooter.displayName = 'SidePanelFooter';

// Composed SidePanel component for common use cases
export interface SidePanelProps extends VariantProps<typeof sidePanelContentVariants> {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title?: string;
  description?: string;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  showCloseButton?: boolean;
  showBackButton?: boolean;
  onBack?: () => void;
}

const SidePanel = React.forwardRef<HTMLDivElement, SidePanelProps>(
  (
    {
      open,
      onOpenChange,
      title,
      description,
      side,
      size,
      children,
      footer,
      showCloseButton = true,
      showBackButton = false,
      onBack,
    },
    ref
  ) => {
    return (
      <SidePanelRoot open={open} onOpenChange={onOpenChange}>
        <SidePanelContent ref={ref} side={side} size={size} className="flex flex-col">
          {(title || description) && (
            <SidePanelHeader
              showCloseButton={showCloseButton}
              showBackButton={showBackButton}
              onBack={onBack}
            >
              {title && <SidePanelTitle>{title}</SidePanelTitle>}
              {description && <SidePanelDescription>{description}</SidePanelDescription>}
            </SidePanelHeader>
          )}
          <SidePanelBody>{children}</SidePanelBody>
          {footer && <SidePanelFooter>{footer}</SidePanelFooter>}
        </SidePanelContent>
      </SidePanelRoot>
    );
  }
);
SidePanel.displayName = 'SidePanel';

export {
  SidePanel,
  SidePanelRoot,
  SidePanelTrigger,
  SidePanelPortal,
  SidePanelOverlay,
  SidePanelContent,
  SidePanelHeader,
  SidePanelTitle,
  SidePanelDescription,
  SidePanelBody,
  SidePanelFooter,
  SidePanelClose,
  sidePanelContentVariants,
};
