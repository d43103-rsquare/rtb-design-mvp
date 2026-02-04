import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import Close from '@mui/icons-material/Close';
import Warning from '@mui/icons-material/Warning';
import CheckCircle from '@mui/icons-material/CheckCircle';
import Info from '@mui/icons-material/Info';
import Error from '@mui/icons-material/Error';

const modalContentVariants = cva(
  'fixed left-[50%] top-[50%] z-50 grid translate-x-[-50%] translate-y-[-50%] gap-4 border border-[var(--border)] bg-[var(--card)] p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 rounded-[var(--radius-lg)]',
  {
    variants: {
      size: {
        sm: 'w-full max-w-sm',
        default: 'w-full max-w-lg',
        lg: 'w-full max-w-2xl',
        xl: 'w-full max-w-4xl',
        full: 'w-[calc(100%-2rem)] h-[calc(100%-2rem)] max-w-none',
      },
    },
    defaultVariants: {
      size: 'default',
    },
  }
);

export type ModalType = 'default' | 'alert' | 'confirm' | 'success' | 'warning' | 'error' | 'info';

export interface ModalProps extends VariantProps<typeof modalContentVariants> {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title?: string;
  description?: string;
  type?: ModalType;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  showCloseButton?: boolean;
  closeOnOverlayClick?: boolean;
  // Confirm modal props
  confirmText?: string;
  cancelText?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
  confirmVariant?: 'default' | 'destructive';
}

const typeIcons: Record<ModalType, React.ElementType | null> = {
  default: null,
  alert: Warning,
  confirm: null,
  success: CheckCircle,
  warning: Warning,
  error: Error,
  info: Info,
};

const typeIconColors: Record<ModalType, string> = {
  default: '',
  alert: 'text-[var(--warning)]',
  confirm: '',
  success: 'text-[var(--success)]',
  warning: 'text-[var(--warning)]',
  error: 'text-[var(--destructive)]',
  info: 'text-[var(--info)]',
};

const Modal = React.forwardRef<HTMLDivElement, ModalProps>(
  (
    {
      open,
      onOpenChange,
      title,
      description,
      type = 'default',
      size,
      children,
      footer,
      showCloseButton = true,
      closeOnOverlayClick = true,
      confirmText = '확인',
      cancelText = '취소',
      onConfirm,
      onCancel,
      confirmVariant = 'default',
    },
    ref
  ) => {
    const Icon = typeIcons[type];
    const iconColor = typeIconColors[type];

    const handleOverlayClick = (e: React.MouseEvent) => {
      if (!closeOnOverlayClick) {
        e.preventDefault();
      }
    };

    const handleCancel = () => {
      onCancel?.();
      onOpenChange?.(false);
    };

    const handleConfirm = () => {
      onConfirm?.();
      onOpenChange?.(false);
    };

    const renderFooter = () => {
      if (footer) return footer;

      if (type === 'confirm') {
        return (
          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={handleCancel}>
              {cancelText}
            </Button>
            <Button variant={confirmVariant} onClick={handleConfirm}>
              {confirmText}
            </Button>
          </DialogFooter>
        );
      }

      if (type === 'alert' || type === 'success' || type === 'warning' || type === 'error' || type === 'info') {
        return (
          <DialogFooter>
            <Button onClick={handleConfirm}>{confirmText}</Button>
          </DialogFooter>
        );
      }

      return null;
    };

    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent
          ref={ref}
          className={cn(modalContentVariants({ size }))}
          onPointerDownOutside={handleOverlayClick}
        >
          {showCloseButton && (
            <DialogClose className="absolute right-4 top-4 rounded-[var(--radius-sm)] opacity-70 ring-offset-[var(--background)] transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-[var(--ring)] focus:ring-offset-2 disabled:pointer-events-none">
              <Close className="h-4 w-4" />
              <span className="sr-only">닫기</span>
            </DialogClose>
          )}

          {(title || description || Icon) && (
            <DialogHeader className={cn(Icon && 'flex flex-row items-start gap-4')}>
              {Icon && (
                <div className={cn('flex-shrink-0', iconColor)}>
                  <Icon className="h-6 w-6" />
                </div>
              )}
              <div className="flex-1">
                {title && <DialogTitle>{title}</DialogTitle>}
                {description && <DialogDescription className="mt-1.5">{description}</DialogDescription>}
              </div>
            </DialogHeader>
          )}

          {children && <div className="text-[var(--foreground)]">{children}</div>}

          {renderFooter()}
        </DialogContent>
      </Dialog>
    );
  }
);
Modal.displayName = 'Modal';

// Alert Modal - 단순 알림
export interface AlertModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title: string;
  message: string;
  confirmText?: string;
  onConfirm?: () => void;
  type?: 'info' | 'success' | 'warning' | 'error';
}

const AlertModal: React.FC<AlertModalProps> = ({
  open,
  onOpenChange,
  title,
  message,
  confirmText = '확인',
  onConfirm,
  type = 'info',
}) => {
  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      description={message}
      type={type}
      confirmText={confirmText}
      onConfirm={onConfirm}
      size="sm"
    />
  );
};
AlertModal.displayName = 'AlertModal';

// Confirm Modal - 확인/취소 선택
export interface ConfirmModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
  destructive?: boolean;
}

const ConfirmModal: React.FC<ConfirmModalProps> = ({
  open,
  onOpenChange,
  title,
  message,
  confirmText = '확인',
  cancelText = '취소',
  onConfirm,
  onCancel,
  destructive = false,
}) => {
  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      description={message}
      type="confirm"
      confirmText={confirmText}
      cancelText={cancelText}
      onConfirm={onConfirm}
      onCancel={onCancel}
      confirmVariant={destructive ? 'destructive' : 'default'}
      size="sm"
    />
  );
};
ConfirmModal.displayName = 'ConfirmModal';

export { Modal, AlertModal, ConfirmModal, modalContentVariants };
