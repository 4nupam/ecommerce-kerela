import { useEffect, useId, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/utils/cn';
import { Button } from './Button';

export type ModalSize = 'sm' | 'md' | 'lg' | 'xl';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  size?: ModalSize;
  closeOnBackdropClick?: boolean;
  showCloseButton?: boolean;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}

const sizeStyles: Record<ModalSize, string> = {
  sm: 'max-w-sm',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
  xl: 'max-w-4xl',
};

function isPointOutsideRect(clientX: number, clientY: number, rect: DOMRect): boolean {
  return clientX < rect.left || clientX > rect.right || clientY < rect.top || clientY > rect.bottom;
}

export function Modal({
  isOpen,
  onClose,
  title,
  description,
  size = 'md',
  closeOnBackdropClick = true,
  showCloseButton = true,
  children,
  footer,
  className,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };

    dialog.addEventListener('close', handleClose);
    return () => {
      dialog.removeEventListener('close', handleClose);
    };
  }, [onClose]);

  // Fallback for browsers without native <dialog closedby="any"> support (e.g., Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !closeOnBackdropClick) return;
    if ('closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;

    const handlePointerDown = (event: PointerEvent) => {
      pressedOutside = isPointOutsideRect(
        event.clientX,
        event.clientY,
        dialog.getBoundingClientRect(),
      );
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (
        pressedOutside &&
        isPointOutsideRect(event.clientX, event.clientY, dialog.getBoundingClientRect())
      ) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, [closeOnBackdropClick]);

  return (
    <dialog
      ref={dialogRef}
      closedby={closeOnBackdropClick ? 'any' : 'closerequest'}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      className={cn(
        'border-border bg-surface text-text-primary m-auto w-[calc(100%-2rem)] rounded-xl border p-0 shadow-lg open:flex open:flex-col',
        sizeStyles[size],
        className,
      )}
    >
      <div className="border-border flex items-start justify-between gap-4 border-b px-6 py-4">
        <div className="space-y-1">
          <h1 id={titleId} className="text-text-primary text-lg font-semibold">
            {title}
          </h1>
          {description && (
            <p id={descriptionId} className="text-text-secondary text-sm">
              {description}
            </p>
          )}
        </div>
        {showCloseButton && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close modal"
            className="-mt-1 -mr-2 h-8 w-8"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </Button>
        )}
      </div>

      <div className="max-h-[70vh] overflow-y-auto px-6 py-5">{children}</div>

      {footer && (
        <div className="border-border bg-background/60 flex items-center justify-end gap-2.5 rounded-b-xl border-t px-6 py-4">
          {footer}
        </div>
      )}
    </dialog>
  );
}
